/**
 * /faq: the questions in groups 1 to 5, and the one place their answers live.
 *
 * Pages that show the same question (/membership, /vision, /network,
 * /ecohub-one) read it from here with `pickFaq('id', …)`, so the two can't
 * drift apart. Questions only one page has stay in that page's own `data.ts`.
 *
 * Group 6, "One tool", and the mapping of old anchors live in `tools.ts`, which
 * only /faq imports: it pulls in every tool page's question list, and a page
 * that shows two answers shouldn't download all of them.
 */

export interface FaqItem {
	id: string;
	q: string;
	/** Answer markup. Trusted HTML, rendered with `{@html}`. */
	a: string;
}

export interface FaqGroup {
	id: string;
	label: string;
	items: FaqItem[];
}

/** One tool's questions inside group 6, with the link to that tool's page. */
export interface ToolFaqGroup extends FaqGroup {
	href: string;
	linkLabel: string;
}

// ─── Answer links ─────────────────────────────────────────────────────────────
// A "Link: Label → /path" line in the copy becomes its own line under the answer.

const MORE =
	'text-ecohubs-dark border-b border-ecohubs-dark/40 hover:border-ecohubs-dark pb-0.5 font-medium';

/** Marks the link line, so the FAQPage schema can leave it out of the answer text. */
export const MORE_CLASS = 'faq-more';

function more(label: string, href: string): string {
	const external = /^https?:/.test(href);
	const attrs = external
		? ` target="_blank" rel="noopener noreferrer" class="no-external-decoration ${MORE}"`
		: ` class="${MORE}"`;
	return ` <span class="${MORE_CLASS} mt-3 block text-[15px]"><a href="${href}"${attrs}>${label}</a></span>`;
}

function item(id: string, q: string, a: string, link?: [label: string, href: string]): FaqItem {
	return { id, q, a: link ? a + more(...link) : a };
}

// ─── Groups 1 to 5 ────────────────────────────────────────────────────────────

const basics: FaqItem[] = [
	item(
		'what-is-ecohubs',
		'What is EcoHubs?',
		'EcoHubs works to make regenerative communities accessible, resilient, replicable and ordinary. We build free tools and an open standard for people who want to find, start or run a community. We are starting a community of our own, EcoHub One. And members meet in the EcoHubs Online Community. Stefan started EcoHubs in January 2026, and a small group of Stewards runs it today.',
		['See every project →', '/ecosystem']
	),
	item(
		'regenerative',
		'What does "regenerative" mean here?',
		'A community that gives back more than it takes, to its land, its people and the places around it. Over the years its soil gets richer, its members trust each other more, and it copes better with hard times.'
	),
	item(
		'real-project',
		'Is EcoHubs a real project?',
		"Yes. The RCOS Standard v0.1 is published. Fruit Haven, a food forest and ecovillage in the Ecuadorian Amazon, has applied it since March 2026. A free eight-session workshop teaches it, and the tools are free to use today. EcoHub One doesn't exist yet: its waitlist is open and the founding group is forming.",
		['What is running now →', '/about']
	),
	item(
		'past-communities',
		'How is this different from the intentional communities of the past?',
		'Many past communities depended on one charismatic leader and on agreements nobody wrote down. Communities that use the RCOS Standard write down how they decide, how people join and leave, and how they repair conflict, in an open standard anyone can read. Past projects often failed where these were missing.'
	),
	item(
		'leaving-society',
		'Is this about leaving society behind?',
		'Communities stay part of the towns and regions around them. Their members trade, work, go to school and vote there. What changes is how much of daily life is shared and decided close to home.'
	),
	item(
		'religion-politics',
		'Is EcoHubs tied to a religion or a politics?',
		'No. Neither EcoHubs nor the RCOS Standard prescribes a religion, a politics or a set of beliefs. If a community does share some, the Standard asks it to write them down, so people know what they are joining.'
	)
];

const live: FaqItem[] = [
	item(
		'move-to-take-part',
		'Do I have to move somewhere to take part?',
		'No. The Online Community meets online, and most people who work on EcoHubs live where they always have. If you do want to live in a community, the next questions are for you.'
	),
	item(
		'find-community',
		'How do I find a community to join?',
		'Seeking.Community matches you with communities that already exist. You answer ten questions about where you want to land, a person checks every match, and the matches come back within 24 hours. It is free, and most of the communities it suggests have no connection to EcoHubs.',
		['Open Seeking.Community ↗', 'https://seeking.community']
	),
	item(
		'join-ecohub-one',
		'How can I join EcoHub One?',
		'Join the waitlist. It is free, and you can leave at any time. After that comes a slow process: getting to know each other, a careful selection, then six to twelve months of preparation before anyone moves in. We are aiming for the end of 2027, and the date may still move.',
		['About EcoHub One →', '/ecohub-one']
	),
	item(
		'ecohub-one-cost',
		'Will EcoHub One cost money?',
		'Joining the waitlist costs nothing. If you later go ahead and move in, you will contribute to the land and the buildings, which the community then owns and looks after together. How that works and what it costs is part of what the founding group works out, and you will know before you decide anything.'
	),
	item(
		'ecohub-one-living',
		'How would people at EcoHub One earn a living?',
		'EcoHub One will run a regenerative business, so the community pays for itself rather than depending on grants and goodwill. Which business it runs is part of what the founding group works out during preparation.'
	)
];

const communities: FaqItem[] = [
	item(
		'what-is-rcos',
		'What is the RCOS Standard?',
		'An open standard for the agreements communities usually leave unsaid: how people join and leave, who decides what, how a conflict gets repaired. It has seven core layers, each with templates a community can adapt. Version 0.1 is published, and anyone can read it, use it and change it.',
		['Read the Standard ↗', 'https://rcos.ecohubs.community']
	),
	item(
		'use-all-of-it',
		'Do we have to use all of it?',
		'No. Most communities start with the one or two layers where something is already going wrong, and add others over time.'
	),
	item(
		'outside-ecohubs',
		"Can a community that isn't part of EcoHubs use the tools?",
		'Yes. The RCOS Standard, CSI and VoteCast work for any group: an ecovillage, a cooperative, a co-living house, a neighborhood association. None of them asks you to become part of EcoHubs.'
	),
	item(
		'start-a-community',
		'We want to start a community. Where do we begin?',
		'Choose the place with CSI, which rates regions on the law, the land, the water and how welcome a new community would be. Then write your agreements with the RCOS Standard; the free workshop goes through it one layer at a time. Once you start deciding things together, VoteCast keeps a record of what you decided and how.',
		['See every project →', '/ecosystem']
	),
	item(
		'already-in-community',
		'We already live in a community. Where do we start?',
		'With the free community check. A few quick questions show how much of what holds your community together is written down. If you want, a person from our team then reviews your answers, names your biggest gaps and suggests the parts of RCOS that would close them.',
		['Start the quiz →', '/community-resilience-assessment']
	),
	item(
		'join-network',
		'Can our community join the EcoHubs Network?',
		'Yes, if it follows regenerative practices and is starting to apply the RCOS Standard. The network is just starting, and joining is free. Before a community joins, we talk with the people who run it.',
		['About the network →', '/network']
	)
];

const join: FaqItem[] = [
	item(
		'online-community',
		'What is the EcoHubs Online Community?',
		"People from different fields who want regenerative communities to become an ordinary way to live. Members meet on a video call every Sunday, answer each other's questions on Discord between calls, and vote on proposals and on who joins next.",
		['How membership works →', '/membership']
	),
	item(
		'fee',
		'Is there a fee?',
		'No. Joining the Online Community is free, and there is no paid tier.'
	),
	item(
		'how-joining-works',
		'How does joining work?',
		'You fill in a short application, which takes about 20 minutes. For three days, every member can read it, ask you questions and vote on whether you join, and nobody has a veto. Then we email you a yes, a no or a follow-up question. We answer everyone.'
	),
	item(
		'no-expertise',
		"I don't know much about permaculture or governance. Can I still take part?",
		'Yes. Members include permaculturists, parents, facilitators, designers, educators and builders. If you can join a video call and use Discord, you can take part.'
	),
	item(
		'help-without-moving',
		'Can I help without moving in?',
		"Yes. Most of the people working on EcoHubs aren't moving in. They advise, design, test the RCOS Standard or help in other ways. The EcoHubs Online Community is the place to start.",
		// The link comes from the EcoHub One tab, which this answer is "the same as".
		['Join the Online Community →', '/membership']
	),
	item('leave', 'Can I leave?', 'Yes, at any time, and you can come back later.')
];

const trust: FaqItem[] = [
	item(
		'who-runs',
		'Who runs EcoHubs?',
		'A small group of Stewards, the EcoHubs Organization, runs it day to day. Members vote on proposals and on who joins. How decisions are made is written down in our own RCOS specs, which anyone can read.',
		['Read our specs ↗', 'https://specs.ecohubs.community']
	),
	item(
		'funding',
		'How is EcoHubs funded?',
		'Today private funding covers hosting and core costs, and members give their time and skills. We apply for grants when we have the time, and we work with partners. There are no investors expecting a return. If you want to donate, there is no donation page yet, so write to us and we will work out the details.',
		['Get in touch →', '/contact']
	),
	item(
		'tools-free',
		'Will the tools stay free?',
		'They are free to use today, like the RCOS Standard. Some are still in a pilot or beta phase. If any of them move to paid plans later, we will price them so the people and communities they are for can still afford them.'
	),
	item(
		'crypto',
		'Is this a crypto project?',
		'No. Nothing in EcoHubs runs on a blockchain. XP and ECO are records of contribution inside ecohubsOS, and nobody can sell or trade them.'
	)
];

// ─── Groups 1 to 5 ────────────────────────────────────────────────────────────

export const ownGroups: FaqGroup[] = [
	{ id: 'basics', label: 'New to EcoHubs', items: basics },
	{ id: 'live', label: 'Living in a community', items: live },
	{ id: 'communities', label: 'Starting or running one', items: communities },
	{ id: 'join', label: 'Joining and helping', items: join },
	{ id: 'trust', label: 'Money and trust', items: trust }
];

const byId = new Map(ownGroups.flatMap((g) => g.items.map((it) => [it.id, it] as const)));

/** The questions by id, in the order given. Throws on an unknown id, so a typo fails the build. */
export function pickFaq(...ids: string[]): FaqItem[] {
	return ids.map((id) => {
		const found = byId.get(id);
		if (!found) throw new Error(`pickFaq: no FAQ question with id "${id}"`);
		return found;
	});
}

/**
 * The id a tool question gets. Same rule (and 60-character cut) the old /faq
 * used after its section prefix, so `/faq#ecosystem-<slug>` links can be mapped.
 */
export function slugify(s: string): string {
	return s
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '')
		.slice(0, 60);
}
