// /network: the EcoHubs Network page. Copy comes from the "Network" tab of the
// restructure copy doc (draft 2, decided 8 December 2026). The network text
// used to live on /vision.

import { pickFaq } from '../faq/data';

/**
 * Where the network stands today. Time-bound: rotate these when something
 * happens. The tab names countries, not communities, until each one agrees
 * to be named.
 */
export const status = {
	pill: 'Just starting · open to new communities',
	line: 'The network is just starting. Three communities, in Ecuador, Mexico and Brazil, are shaping the network with us, and we want to build the rest with the communities that will use it.'
};

/** "Why a network": the questions every community meets sooner or later. */
export const sharedQuestions = [
	'How to decide',
	'How to share money',
	'Who to let in',
	'How to repair a conflict',
	'What happens when the people who started it step back'
];

/** "How it holds together": the two halves that used to sit on /vision. */
export const rootedConnected = [
	{
		n: 'i.',
		label: 'Rooted',
		body: 'Each community is shaped by its land, its people and their beliefs: the soil, the climate, the language at its table and the seasons it lives by. It decides for itself how it runs.'
	},
	{
		n: 'ii.',
		label: 'Connected',
		body: 'Each community stays in touch with the others through a shared commons: the RCOS Standard, open tools and the people who use them. What one community learns reaches the rest.'
	}
];

/** "What the network would do": the four purpose words, as on /vision and /ecosystem. */
export const purposes = [
	{
		word: 'Accessible',
		title: 'Easier to find',
		body: 'A small register lists the communities in the network. The ones that want visitors or new members can be contacted through it.'
	},
	{
		word: 'Resilient',
		title: 'Help when it gets hard',
		body: 'A community facing a hard decision or a conflict can talk to others who have been through the same thing.'
	},
	{
		word: 'Replicable',
		title: 'Lessons that travel',
		body: "What works and what breaks goes back into the RCOS Standard and the Learning Hub, so the next group doesn't start from nothing."
	},
	{
		word: 'Ordinary',
		title: 'Seen working',
		body: 'Visits, exchanges and stories from member communities show more people that this way of life works day to day.'
	}
];

export interface Principle {
	title: string;
	body: string;
	/** Optional in-text link: `text` must appear in `body` exactly once. */
	link?: { text: string; href: string };
}

/** "How the network would work". */
export const principles: Principle[] = [
	{
		title: 'Each community decides for itself',
		body: 'Joining the network hands no decisions to EcoHubs. Each community keeps its own land, money and governance.'
	},
	{
		title: 'The standard is open',
		body: "The RCOS Standard is free to use and to change. A community keeps what fits its land, culture and people, and changes what doesn't."
	},
	{
		title: 'Who can join',
		body: 'Any community that follows regenerative practices and is starting to apply the RCOS Standard: ecovillages, cohousing groups, farms and city communities alike. Before a community joins, we talk with the people who run it. We are still writing down exactly what counts as regenerative.'
	},
	{
		title: 'What makes an ecohub',
		body: 'A community in the network can call itself an ecohub once it has the RCOS Standard in place and follows regenerative practices. EcoHub One is the first one we are starting ourselves.',
		link: { text: 'EcoHub One', href: '/ecohub-one' }
	}
];

// The page splits the body around the link text, so a second or missing
// occurrence would drop or mislink part of the sentence: fail the build instead.
for (const p of principles) {
	if (p.link && p.body.split(p.link.text).length !== 2) {
		throw new Error(`network/data: "${p.link.text}" must appear exactly once in "${p.title}"`);
	}
}

/**
 * Questions people ask. The one the FAQ tab shares ("Same as the Network tab")
 * is read from /faq's data so the answer exists once; the rest only this page has.
 * Answers are trusted HTML.
 */
export const faq = [
	...pickFaq('past-communities'),
	{
		q: 'What is an ecohub?',
		a: 'A community in the EcoHubs Network that has the RCOS Standard in place and follows regenerative practices. <a href="/ecohub-one">EcoHub One</a> is the first one we are starting ourselves.'
	},
	{
		q: 'Does a community have to use the RCOS Standard to join?',
		a: "It has to be starting to apply it. It doesn't need to have it all in place before it joins, and other communities in the network will be able to help it along."
	},
	{
		q: 'Does it cost anything to join?',
		a: 'No. Joining is free.'
	}
];
