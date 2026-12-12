/**
 * Takes the share images (og:image) for the tool pages from the tools' own
 * sites: one 1200×630 screenshot of each homepage, saved as a JPEG in
 * static/ and committed. The tool cards on /ecosystem show the same files,
 * which is why the Learning Hub, part of this site, is on the list too.
 *
 *     pnpm share-images              # all of them
 *     pnpm share-images rcos csi     # only these
 *
 * Run it by hand when a tool's homepage changes, look at the results, and
 * commit them. It needs the network, so it is not part of the build.
 *
 * JPEG rather than WebP because not every site that shows link previews reads
 * WebP. 1200×630 is the size Facebook, LinkedIn and X all expect.
 *
 * Cookie banners: the script clicks the banner's "Decline" button, which on
 * these sites closes it without setting anything.
 */

import { chromium, type Page } from 'playwright';
import { statSync } from 'node:fs';

const TOOLS: Record<string, string> = {
	rcos: 'https://rcos.ecohubs.community',
	compass: 'https://compass.ecohubs.community',
	csi: 'https://csi.ecohubs.community',
	votecast: 'https://votecast.ecohubs.community',
	seeking: 'https://seeking.community',
	learn: 'https://ecohubs.community/learn'
};

const WIDTH = 1200;
const HEIGHT = 630;
const QUALITY = 82;

async function declineCookies(page: Page) {
	const decline = page.getByRole('button', { name: /^decline$/i }).first();
	if (await decline.isVisible().catch(() => false)) {
		await decline.click();
		await decline.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
	}
}

const wanted = process.argv.slice(2);
for (const name of wanted) {
	if (!(name in TOOLS)) {
		console.error(`Unknown tool "${name}". Known: ${Object.keys(TOOLS).join(', ')}`);
		process.exit(1);
	}
}
const names = wanted.length ? wanted : Object.keys(TOOLS);

const browser = await chromium.launch();
const context = await browser.newContext({
	viewport: { width: WIDTH, height: HEIGHT },
	colorScheme: 'light',
	// Entrance animations finish at once, so nothing is caught mid-fade.
	reducedMotion: 'reduce'
});

let failed = false;
for (const name of names) {
	const page = await context.newPage();
	const out = `static/og-tool-${name}.jpg`;
	try {
		const response = await page.goto(TOOLS[name], { waitUntil: 'networkidle', timeout: 45_000 });
		// goto doesn't throw on a 4xx or 5xx. Without this, an error page would
		// replace the last good image and the run would report success.
		if (!response?.ok()) throw new Error(`HTTP ${response?.status() ?? 'no response'}`);
		await declineCookies(page);
		await page.evaluate(() => document.fonts.ready);
		await page.waitForTimeout(1500);
		await page.screenshot({ path: out, type: 'jpeg', quality: QUALITY });
		console.log(`${name}: ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
	} catch (error) {
		failed = true;
		console.error(`${name}: ${(error as Error).message.split('\n')[0]}`);
	} finally {
		await page.close();
	}
}

await browser.close();
if (failed) process.exit(1);
