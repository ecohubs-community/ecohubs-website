import { z } from 'zod';

const emailSchema = z.string().email();

/**
 * Whether an address is one Listmonk and Mautic will accept.
 *
 * The endpoints used to check only for "something@something.something", which
 * let through addresses Listmonk rejects, such as `name..x@gmail.com` (two dots
 * in a row). Mautic takes the same submission but drops the address, so one
 * bot signup left an empty contact in Mautic and set off a "Listmonk failed"
 * alert. Zod's rule is the one /join already uses, and it refuses those.
 */
export function isValidEmail(email: string): boolean {
	return emailSchema.safeParse(email).success;
}

const GMAIL_DOMAINS = new Set(['gmail.com', 'googlemail.com']);

/**
 * Most dots a Gmail address can have before we treat the signup as a bot.
 *
 * Gmail ignores dots, so `j.e.r.i.moritz@gmail.com` reaches the same inbox as
 * `jerimoritz@gmail.com`. Signup bots use that to pass one address off as many
 * and get past duplicate checks; they show up here as addresses like
 * `n.ic.e.g.u.yh.eati.n.g.ai.r@gmail.com`. In December 2026 every confirmed
 * Gmail subscriber in Listmonk had at most two dots, and the bot ones had
 * eight to ten.
 */
const MAX_GMAIL_DOTS = 3;

/**
 * Whether a signup address is the dotted-Gmail pattern bots use.
 *
 * Callers answer these as if the signup worked and send nothing on to
 * Listmonk or Mautic: an error would only teach the bot to change its pattern.
 */
export function isLikelyBotSignup(email: string): boolean {
	const at = email.lastIndexOf('@');
	if (at < 0) return false;
	if (!GMAIL_DOMAINS.has(email.slice(at + 1).toLowerCase())) return false;
	const dots = email.slice(0, at).split('.').length - 1;
	return dots > MAX_GMAIL_DOTS;
}
