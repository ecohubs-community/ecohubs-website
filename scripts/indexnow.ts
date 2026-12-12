/**
 * Tells IndexNow (Bing, Yandex, Seznam, Naver, Yep) which pages changed, from
 * your own machine, after a deploy.
 *
 *     pnpm indexnow --since 2026-12-10 --dry-run   # list what would be sent
 *     pnpm indexnow --since 2026-12-10             # every page changed since then
 *     pnpm indexnow /vision /join-the-waitlist      # these pages only
 *
 * --since reads the live sitemap and picks every page whose lastmod is on or
 * after that date, which is why bumping lastmod truthfully matters. Paths or
 * URLs given as arguments are added, so a deleted or redirected page can go
 * in the same request: IndexNow wants those too, to drop them.
 *
 * No secret is involved. The IndexNow key is public by design: the protocol
 * proves you own the site by serving the key at https://ecohubs.community/
 * <key>.txt, so the script reads it from static/ and checks the live copy
 * matches before sending. INDEXNOW_WEBHOOK_TOKEN, the one secret, guards
 * /api/indexnow and is not needed here.
 *
 * Don't use it to send the whole site: that is what the sitemap is for, and
 * the protocol asks for changed pages only. Run it once per change.
 */

import { readdirSync, readFileSync } from 'node:fs';

const SITE = 'https://ecohubs.community';
const HOST = 'ecohubs.community';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS = 10_000;

/** Meaning of each IndexNow response code, from indexnow.org/documentation. */
const RESPONSES: Record<number, string> = {
	200: 'accepted',
	202: 'accepted; the key will be checked later',
	400: 'bad request',
	403: 'key not valid: the key file on the site does not match',
	422: 'some URLs are not on this host, or the key does not match',
	429: 'too many requests: wait and try again later'
};

function readKey(): string {
	const files = readdirSync('static').filter((f) => /^[a-f0-9]{8,128}\.txt$/i.test(f));
	const keys = files.filter((f) => readFileSync(`static/${f}`, 'utf8').trim() === f.slice(0, -4));
	if (keys.length !== 1) {
		throw new Error(`expected one IndexNow key file in static/, found ${keys.length}`);
	}
	return keys[0].slice(0, -4);
}

function toUrl(arg: string): string {
	const url = new URL(arg, SITE);
	if (url.host !== HOST) throw new Error(`${arg} is not on ${HOST}`);
	return url.href.replace(/\/$/, '') || SITE;
}

async function changedSince(since: string): Promise<string[]> {
	// The shape check alone lets 2026-02-30 through, so the date must also survive
	// a round trip through Date unchanged.
	const valid =
		/^\d{4}-\d{2}-\d{2}$/.test(since) &&
		new Date(`${since}T00:00:00Z`).toISOString().slice(0, 10) === since;
	if (!valid) throw new Error(`--since takes a real date as YYYY-MM-DD, not "${since}"`);
	const res = await fetch(`${SITE}/sitemap.xml`);
	if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
	const xml = await res.text();
	const urls: string[] = [];
	for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
		const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
		const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
		// lastmod may carry a time; comparing the first ten characters compares dates.
		if (loc && lastmod && lastmod.slice(0, 10) >= since) urls.push(loc);
	}
	return urls;
}

async function main() {
	const args = process.argv.slice(2);
	const dryRun = args.includes('--dry-run');
	const sinceAt = args.indexOf('--since');
	const since = sinceAt >= 0 ? args[sinceAt + 1] : undefined;
	if (sinceAt >= 0 && (!since || since.startsWith('--'))) {
		throw new Error('--since needs a date: --since YYYY-MM-DD');
	}
	const paths = args.filter((a, i) => !a.startsWith('--') && !(sinceAt >= 0 && i === sinceAt + 1));

	const urls = [...new Set([...(since ? await changedSince(since) : []), ...paths.map(toUrl)])];
	if (urls.length === 0) {
		console.log('Nothing to send. Give --since YYYY-MM-DD, or paths such as /vision.');
		process.exit(1);
	}
	if (urls.length > MAX_URLS)
		throw new Error(`${urls.length} URLs; IndexNow takes ${MAX_URLS} per request`);

	const key = readKey();
	const keyLocation = `${SITE}/${key}.txt`;
	const live = await fetch(keyLocation).then((r) => (r.ok ? r.text() : ''));
	if (live.trim() !== key) {
		throw new Error(`${keyLocation} does not serve the key in static/; deploy it first`);
	}

	console.log(
		`${urls.length} URL${urls.length === 1 ? '' : 's'}${since ? ` (changed since ${since})` : ''}:`
	);
	for (const url of urls) console.log(`  ${url}`);
	if (dryRun) {
		console.log('\nDry run: nothing sent.');
		return;
	}

	const res = await fetch(ENDPOINT, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
		body: JSON.stringify({ host: HOST, key, keyLocation, urlList: urls })
	});
	const meaning = RESPONSES[res.status] ?? 'unexpected response';
	console.log(`\nIndexNow: ${res.status}, ${meaning}.`);
	if (!res.ok) {
		const body = (await res.text()).trim();
		if (body) console.log(body.slice(0, 500));
		process.exit(1);
	}
}

main().catch((error: Error) => {
	console.error(`indexnow: ${error.message}`);
	process.exit(1);
});
