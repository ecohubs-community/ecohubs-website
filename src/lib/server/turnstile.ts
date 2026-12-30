/**
 * Server half of the spam check on the signup forms (newsletter, waitlist,
 * resilience assessment). `SpamCheck.svelte` gets the token in the browser.
 */
import { env } from '$env/dynamic/private';
import { notifyDiscordError } from '$lib/server/discord';

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const TIMEOUT_MS = 5000;
/** Cloudflare's documented maximum. */
const MAX_TOKEN_LENGTH = 2048;

/** Codes that mean our setup or Cloudflare is at fault, not the visitor. */
const OUR_FAULT = new Set(['missing-input-secret', 'invalid-input-secret', 'internal-error']);

/** Also what a visitor without JavaScript sees, since they cannot have a token. */
export const SPAM_CHECK_MESSAGE =
	'The spam check did not go through. Please reload the page and try again, with JavaScript turned on.';

/**
 * Whether a submission carries a valid Turnstile token.
 *
 * Without `TURNSTILE_SECRET_KEY` (local dev, CI) every submission passes. If
 * Cloudflare cannot be reached the answer is no, and we get an alert, because
 * from then on real people are being turned away too.
 */
export async function passesSpamCheck(token: unknown, clientIp: string): Promise<boolean> {
	const secret = env.TURNSTILE_SECRET_KEY;
	if (!secret) return true;
	if (typeof token !== 'string' || !token || token.length > MAX_TOKEN_LENGTH) return false;

	try {
		const response = await fetch(VERIFY_URL, {
			method: 'POST',
			body: new URLSearchParams({ secret, response: token, remoteip: clientIp }),
			signal: AbortSignal.timeout(TIMEOUT_MS)
		});
		const result = (await response.json()) as { success?: boolean; 'error-codes'?: string[] };
		if (result.success === true) return true;

		const codes = result['error-codes'] ?? [];
		if (codes.some((code) => OUR_FAULT.has(code))) await alertBroken(codes.join(', '));
		return false;
	} catch (error) {
		console.error('Turnstile verification error:', error);
		await alertBroken(error);
		return false;
	}
}

function alertBroken(error: unknown): Promise<void> {
	return notifyDiscordError({
		source: 'Spam check (Turnstile)',
		summary: 'Turnstile could not verify a signup, so real signups are being refused.',
		error
	});
}
