/**
 * Topics a page can preset on /contact with `?topic=<key>`, e.g. the RCOS
 * Compass pilot button links to `/contact?topic=compass`.
 *
 * Only the key travels in the URL and the request; the label always comes
 * from here, on the form and in the endpoint, so a visitor can't put text of
 * their own into the email subject.
 */
export const CONTACT_TOPICS = {
	compass: {
		label: 'RCOS Compass pilot',
		placeholder:
			'Tell us a little about your community: how many people, whether you have land yet, and what you have already written down.'
	},
	steward: {
		label: 'Becoming a Steward',
		placeholder:
			'Which area would you like to take on, and how many hours a week can you give it? If you are already a member, tell us your name in ecohubsOS.'
	}
} as const;

export type ContactTopic = keyof typeof CONTACT_TOPICS;

/** The topic key if `value` names one, otherwise `null`. */
export function contactTopic(value: unknown): ContactTopic | null {
	return typeof value === 'string' && Object.hasOwn(CONTACT_TOPICS, value)
		? (value as ContactTopic)
		: null;
}
