/**
 * /ecohub-one: EcoHub One and its waitlist on one page.
 *
 * Dates and figures that will change (the move-in target, the hoped-for size
 * of the first group) live in `timing` so they are edited in one place.
 */

import { partners as sharedPartners } from '$lib/config/partners';

export const timing = {
	moveIn: 'We are aiming for the end of 2027, and the date may still move.',
	firstGroup:
		'We hope the first group will be about 20 people, small enough for everyone to know each other well.'
};

/** "On the waitlist you get", the hero aside. */
export const waitlistGets = [
	'Updates by email as EcoHub One takes shape',
	'First access when selection for the founding group opens',
	'A say in the RCOS Standard while it is still being written'
];

export interface Need {
	n: string;
	title: string;
	body: string;
	link?: { href: string; label: string; external?: boolean };
}

/** "Four things EcoHub One needs". */
export const needs: Need[] = [
	{
		n: '01',
		title: 'Agreements',
		body: "Written rules for decisions, roles, money and repairing conflict, so a disagreement doesn't break the community.",
		link: { href: '/rcos', label: 'Explore the RCOS Standard' }
	},
	{
		n: '02',
		title: 'The right place',
		body: 'The Community Suitability Index compares possible sites on 29+ data sources, from water and climate to soil and the community nearby. Sites are shortlisted on three continents.',
		link: { href: 'https://csi.ecohubs.community', label: 'Open the map', external: true }
	},
	{
		n: '03',
		title: 'A business that pays its way',
		body: 'EcoHub One runs a regenerative business, so it pays for itself rather than depending on grants and goodwill.'
	},
	{
		n: '04',
		title: 'Other communities',
		body: 'EcoHub One joins the EcoHubs Network, where communities help each other and share what they learn. One idea we are working on: a healthy community could later help fund the next one.',
		// /network ships in Release 3; until then the network is described on /vision.
		link: { href: '/vision', label: 'The EcoHubs Network' }
	}
];

/** "How it goes". */
export const steps = [
	{ title: 'Join the waitlist', body: 'Free. One email, and nothing owed.', here: true },
	{
		title: 'Get to know each other',
		body: 'Calls and conversations, and reading the RCOS Standard together. Both sides take their time.'
	},
	{
		title: 'Selection',
		body: 'Careful on purpose, for the health of the community and for your own fit.'
	},
	{
		title: 'Preparation',
		body: 'Six to twelve months of learning together: business, self-governance, permaculture, energy, water, ecological building, zero waste, legal questions and how people work together.'
	},
	{
		title: 'Move in',
		body: `Build, move in and start living in the community you helped plan. ${timing.moveIn}`
	}
];

/** "Who is behind it". Portraits are matched by name in +page.svelte. */
export const people = [
	{ name: 'Stefan Lessle', role: 'EcoHubs initiator', detail: 'Web developer' },
	{
		name: 'Luisa Meneghetti',
		role: 'EcoHubs Steward',
		detail: 'Consultant and advisor'
	},
	{
		name: 'Calebe de Roure',
		role: 'EcoHubs contributor',
		detail: 'Regenerative economist'
	},
	{
		name: 'Javier Yanez',
		role: 'Natural builder',
		detail: 'Open-source dome systems'
	}
];

/** The partners this page names, from the shared list so URLs stay in one place. */
export const partners = sharedPartners.filter((p) =>
	['Heart of Ecovillages', 'Regenera'].includes(p.name)
);

const LINK =
	'text-ecohubs-dark border-b border-ecohubs-dark/40 hover:border-ecohubs-dark pb-0.5 font-medium';

/** "Questions people ask". Also meant to feed /faq, like the other pages' FAQs. */
export const faq = [
	{
		q: 'Is joining a commitment?',
		a: 'No. The waitlist is free and you can leave at any time. Joining never obliges you to move, pay or decide anything.'
	},
	{
		q: 'Will it cost money later?',
		a: 'Joining the waitlist costs nothing. If you later go ahead and move in, you will contribute to the land and the buildings, which the community then owns and looks after together. How that works and what it costs is part of what the founding group works out, and you will know before you decide anything.'
	},
	{
		q: 'Do I need to be an expert, or move now?',
		a: 'No to both. The process is gradual and the preparation is part of it. Curiosity, care and a willingness to learn with others matter more than the skills you have today. Many people on the list are simply following along for now.'
	},
	{
		q: 'Can I help without moving in?',
		a: `Yes. Most of the people working on EcoHubs aren't moving in. They advise, design, test the RCOS Standard or help in other ways. The EcoHubs Online Community is the place to start. <a href="/membership" class="${LINK}">Join the Online Community →</a>`
	},
	{
		q: 'Do I have to live in a dome?',
		a: `No. Javier's domes are one option. We are looking at other low-impact ways of building, so people can choose what fits their climate, needs and budget. If you know a builder or a system we should look at, please tell us. <a href="/contact" class="${LINK}">Tell us →</a>`
	}
];
