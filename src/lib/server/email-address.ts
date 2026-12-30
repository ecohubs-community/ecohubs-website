import { env } from '$env/dynamic/private';

/** Something@something.something, with no spaces. Deliberately permissive. */
const BASIC_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Whether an address is one Listmonk and Mautic will accept.
 *
 * The basic shape alone let through addresses Listmonk rejects, such as
 * `name..x@gmail.com` (two dots in a row). Mautic takes the same submission but
 * drops the address, so one bot signup left an empty contact in Mautic and set
 * off a "Listmonk failed" alert. So on top of the shape we apply the dot rules
 * Listmonk enforces: no leading, trailing or doubled dot in the part before the
 * `@`, and none at the start of the domain or doubled in it.
 *
 * Nothing stricter than that. A tighter pattern (Zod's, for one) also refuses
 * `josé@example.com`, `user@münchen.de` and `a&b@example.com`, which are real
 * addresses Listmonk accepts.
 */
export function isValidEmail(email: string): boolean {
	if (!BASIC_SHAPE.test(email)) return false;
	const at = email.lastIndexOf('@');
	const local = email.slice(0, at);
	const domain = email.slice(at + 1);
	if (local.startsWith('.') || local.endsWith('.')) return false;
	if (domain.startsWith('.')) return false;
	return !email.includes('..');
}

const GMAIL_DOMAINS = new Set(['gmail.com', 'googlemail.com']);

/**
 * The dotted-Gmail pattern signup bots use.
 *
 * Gmail ignores dots, so `j.e.r.i.moritz@gmail.com` reaches the same inbox as
 * `jerimoritz@gmail.com`. Bots use that to pass one address off as many and
 * get past duplicate checks. Their addresses have lots of dots between very
 * short pieces: `n.ic.e.g.u.yh.eati.n.g.ai.r`, `ro.ber.t.s.te.yxcr.ic.ha.rd`.
 * Across the dozen seen up to December 2026, the pieces averaged 1.4 to 2.1
 * characters, with four to ten dots.
 *
 * Counting dots alone would also catch real people with long compound names,
 * such as `juan.carlos.de.la.cruz` (five dots, pieces averaging 3.6), so both
 * conditions must hold. Anything after a `+` is the person's own tag, not part
 * of the pattern, and is ignored.
 */
const MIN_BOT_DOTS = 4;
const MAX_BOT_PIECE_LENGTH = 2.5;

function gmailLocalPart(email: string): string | null {
	const at = email.lastIndexOf('@');
	if (at < 0) return null;
	if (!GMAIL_DOMAINS.has(email.slice(at + 1).toLowerCase())) return null;
	return email.slice(0, at).split('+')[0];
}

/**
 * Whether a signup address is the dotted-Gmail pattern bots use.
 *
 * Callers answer these as if the signup worked and send nothing on to
 * Listmonk or Mautic: an error would only teach the bot to change its pattern.
 */
export function isLikelyBotSignup(email: string): boolean {
	const local = gmailLocalPart(email);
	if (local === null) return false;
	const pieces = local.split('.');
	const dots = pieces.length - 1;
	if (dots < MIN_BOT_DOTS) return false;
	return (local.length - dots) / pieces.length < MAX_BOT_PIECE_LENGTH;
}

/**
 * What to log when a signup is dropped: enough to check a suspected false
 * positive against the rule, without writing the address itself to the logs.
 */
export function botSignupLogContext(email: string): { domain: string; dots: number } {
	const at = email.lastIndexOf('@');
	const local = gmailLocalPart(email) ?? '';
	return { domain: email.slice(at + 1).toLowerCase(), dots: local.split('.').length - 1 };
}

/**
 * Microsoft's private mail domains: Outlook, Hotmail, Live and MSN, including
 * country versions such as `hotmail.co.uk` and `live.se`. Company addresses on
 * Microsoft 365 have their own domains and a separate blocklist, so they are
 * not affected.
 */
const MICROSOFT_DOMAIN =
	/^(?:(?:outlook|hotmail|live)\.(?:com|[a-z]{2}|com?\.[a-z]{2})|(?:msn|windowslive|passport)\.com)$/;

/**
 * Whether we can't deliver email to this address at the moment.
 *
 * Microsoft has our mail server on its blocklist (error S3150), so every
 * confirmation email to these domains bounces and each try may prolong the
 * block. Once the mail log shows `status=sent` for them again, turn this off
 * with `BLOCK_MICROSOFT_SIGNUPS=false`. It is on when the variable is not set.
 */
export function isUndeliverableEmail(email: string): boolean {
	if (env.BLOCK_MICROSOFT_SIGNUPS?.trim().toLowerCase() === 'false') return false;
	return MICROSOFT_DOMAIN.test(email.slice(email.lastIndexOf('@') + 1).toLowerCase());
}

export const UNDELIVERABLE_EMAIL_MESSAGE =
	"We can't deliver email to Outlook, Hotmail, Live or MSN addresses right now. Please use an address from another provider.";
