// /vision: copy from the "Vision" tab of the restructure copy doc (draft 2,
// December 8, 2026). The network text that used to live here is on /network;
// the values are in the manifesto; the loop is summed up in the Replicable card.

import { pickFaq, type FaqItem } from '../faq/data';

export interface PageLink {
	label: string;
	href: string;
	external?: boolean;
}

/** Section 2: what "ordinary" would look like, one row each. */
export const ordinaryMarks: { title: string; body: string }[] = [
	{
		title: 'You can find one',
		body: 'Someone who wants this life can find a community that fits them, near where they want to live, as easily as they find a job or an apartment today.'
	},
	{
		title: 'You know what you are joining',
		body: 'Before you move in, you can read how the community decides, shares money, takes in new members and repairs a conflict.'
	},
	{
		title: 'It lasts',
		body: 'Communities get through their first serious conflict, and through the day their initiators step back.'
	},
	{
		title: 'Starting one is a known path',
		body: 'A group that wants to start a community follows steps others have used, with the questions about land, law and money already worked through.'
	},
	{
		title: 'People around you understand it',
		body: 'Your parents, your colleagues and your bank know what a regenerative community is, and it sounds like a sensible way to live.'
	}
];

/** Section 3, after the first paragraph (which carries the cited estimate in markup). */
export const rareParagraphs: string[] = [
	"The communities that last mostly worked it out alone. What they learned sits in their members' heads, so the next group starts from nothing and meets the same problems.",
	'Finding a community is hard too. Listings are scattered and often out of date, and they say little about how a place is run, so people can spend years visiting before they find one that fits.'
];

/**
 * A project that works on a purpose. No `href` means it has no page yet
 * (RSDS), which renders as a dashed "coming soon" pill.
 */
export interface PurposeProject {
	label: string;
	href?: string;
	external?: boolean;
	soon?: boolean;
}

export interface Purpose {
	number: string;
	word: string;
	body: string;
	projects: PurposeProject[];
}

/** Section 4: the four purpose words, each with the projects that work on it. */
export const purposes: Purpose[] = [
	{
		number: '01',
		word: 'Accessible',
		body: 'People can find a community that fits them and understand what joining involves.',
		projects: [
			{ label: 'Seeking.Community', href: '/seeking' },
			{ label: 'Community Suitability Index', href: '/csi' },
			{ label: 'Learning Hub', href: '/learn' }
		]
	},
	{
		number: '02',
		word: 'Resilient',
		body: 'Communities write down how they decide, share money and repair conflict, before these things break them.',
		projects: [
			{ label: 'RCOS Standard', href: '/rcos' },
			{ label: 'RCOS step-by-step workshop', href: '/events/rcos-step-by-step' },
			{ label: 'RCOS Compass', href: 'https://compass.ecohubs.community', external: true },
			{ label: 'VoteCast', href: '/votecast' }
		]
	},
	{
		number: '03',
		word: 'Replicable',
		body: 'What one community learns becomes a process the next one can follow and improve.',
		projects: [
			{ label: 'EcoHub One', href: '/ecohub-one' },
			{ label: 'EcoHubs Network', href: '/network' },
			{ label: 'RSDS', soon: true }
		]
	},
	{
		number: '04',
		word: 'Ordinary',
		body: 'Working communities are easy to see, so more people watch this life work day to day.',
		projects: [
			{ label: 'Fruit Haven', href: '/rcos#pilot' },
			{ label: 'Events', href: '/events' },
			{ label: 'Blog', href: '/blog' },
			{ label: 'EcoHubs Network', href: '/network' }
		]
	}
];

/** Section 5: what we mean by regenerative living. */
export const principles: { title: string; body: string }[] = [
	{
		title: 'Regenerative',
		body: 'Food, building, energy and water are planned so that the soil, the water and the wildlife around a community end up in better shape.'
	},
	{
		title: 'Shared',
		body: 'Land, tools, kitchens and knowledge are held in common where that makes sense. It wastes less, repairs more and a household having a hard month has others to lean on.'
	},
	{
		title: 'Caring',
		body: 'People support each other, conflicts get repaired, and the people a decision affects are the ones who make it.'
	},
	{
		title: 'Local',
		body: 'A community on a coast, one in the mountains and one in a city look different. Climate, culture and local knowledge decide the details.'
	},
	{
		title: 'Learning',
		body: 'Communities try things, write down what worked and what broke, and share both. The failures teach the next community the most.'
	},
	{
		title: 'Connected',
		body: 'Communities stay in touch and learn from each other, through the RCOS Standard and the EcoHubs Network.'
	}
];

export interface Horizon {
	when: string;
	title: string;
	body: string;
	links: PageLink[];
	/** Marks the step we are on now. */
	current?: boolean;
}

/** Section 6: the three steps toward ordinary. Time-bound copy, so it lives here. */
export const horizons: Horizon[] = [
	{
		when: 'This decade',
		title: 'Working examples',
		body: 'Fruit Haven applies RCOS in the Ecuadorian Amazon. The EcoHub One founding group prepares the first EcoHub and we are creating a replicable process for it.',
		links: [
			{ label: 'See the pilot', href: '/rcos#pilot' },
			{ label: 'EcoHub One', href: '/ecohub-one' }
		],
		current: true
	},
	{
		when: 'The next 15 years',
		title: 'A known path',
		body: 'Many communities, in different climates and cultures, use the same open tools and learn from each other. Starting one is a path others have already walked.',
		links: [{ label: 'The EcoHubs Network', href: '/network' }]
	},
	{
		when: 'A generation',
		title: 'Ordinary',
		body: 'Children who grew up in a regenerative community are adults. For them, and for the people around them, it is one of the normal answers to the question of how to live.',
		links: []
	}
];

/**
 * Section 7. "Is this about leaving society behind?" is the /faq question, so
 * the answer exists once; the other two are asked only here.
 */
export const faq: FaqItem[] = [
	{
		id: 'ordinary-choice',
		q: 'What do you mean by an ordinary choice?',
		a: "That people grow up knowing this way of life exists, and that anyone who wants it can find a community, join it knowing what to expect, and stay. We don't expect everyone to live this way."
	},
	...pickFaq('leaving-society'),
	{
		id: 'success-in-20-years',
		q: 'What does success look like in 20 years?',
		a: 'Many communities in different parts of the world, each run in its own way, and a clear, well-used path for people who want to start one. We would measure it by how many communities last, how many start and how resilient they are.'
	}
];
