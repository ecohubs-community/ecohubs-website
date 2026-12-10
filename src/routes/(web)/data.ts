// Static content for the homepage, plus lists other pages read from here:
// `/faq` aggregates `faqItems` and `ecosystemFaq`, `/rcos` shows `comparisons`.
// Lifted out of `+page.svelte` so the page's <script> stays focused on
// state and reactive logic instead of long literal arrays.

import type { Picture } from '@sveltejs/enhanced-img';
import stefanFace from '$lib/assets/stefan.webp?enhanced';
import luisaFace from '$lib/assets/luisa.webp?enhanced';
import borisFace from '$lib/assets/boris.webp?enhanced';
import danFace from '$lib/assets/dan.webp?enhanced';
import { rcosWorkshop } from '$lib/config/rcos-workshop';

// ─── HOMEPAGE ─────────────────────────────────────────────────────────────────

/** A run of copy with links in it: plain strings and linked phrases, in order. */
export type Segment = string | { text: string; href: string };

/** Where the member stories live now that they have left the homepage. */
export const STORIES_HREF = '/about#stories';

/**
 * Stefan's line beside the hero photo. `short` is the phone version from the
 * design, where the full quote would push the photo too far down.
 */
export const heroQuote = {
	full: "I learned so much about different ways of living: permaculture, alternative education, meaningful work, new ways of making decisions. Alternatives that actually work. And I kept asking: why don't we use them?",
	short:
		"I learned so much about different ways of living. Alternatives that actually work. And I kept asking: why don't we use them?",
	name: 'Stefan, who started EcoHubs',
	place: 'Ecuador',
	image: stefanFace
};

/** Real members whose stories are on the site. No stand-ins. */
export const memberFaces: { name: string; image: Picture; position?: string }[] = [
	{ name: 'Stefan', image: stefanFace, position: 'object-[50%_45%]' },
	{ name: 'Luisa', image: luisaFace, position: 'object-[50%_30%]' },
	{ name: 'Boris', image: borisFace, position: 'object-[35%_15%]' },
	{ name: 'Dan', image: danFace, position: 'object-[45%_25%]' }
];

export interface PurposeCard {
	n: number;
	word: string;
	title: string;
	body: Segment[];
	/** Ordinary is the destination, so its label takes the warm accent. */
	accent?: boolean;
}

// The four cards differ in length on purpose. Replicable has no tool of its
// own until RSDS launches, and says so rather than padding.
export const purposeCards: PurposeCard[] = [
	{
		n: 1,
		word: 'Accessible',
		title: 'Easier to find and join',
		body: [
			{ text: 'Seeking.Community', href: '/seeking' },
			' matches you with existing communities from ten questions about what you are looking for. ',
			{ text: 'CSI', href: '/csi' },
			' rates a place as somewhere to start one. The ',
			{ text: 'Learning Hub', href: '/learn' },
			' answers what people ask before they commit.'
		]
	},
	{
		n: 2,
		word: 'Resilient',
		title: 'Built to last',
		body: [
			'The ',
			{ text: 'RCOS Standard', href: '/rcos' },
			' writes down what communities usually leave unsaid: how people join and leave, who decides what, how a conflict gets repaired. A ',
			{ text: 'free online workshop', href: rcosWorkshop.path },
			' works through it one layer at a time. ',
			// No page of its own yet; /ecosystem introduces it.
			{ text: 'RCOS Compass', href: '/ecosystem' },
			' helps a group discuss and decide with it, and ',
			{ text: 'VoteCast', href: '/votecast' },
			' runs the vote.'
		]
	},
	{
		n: 3,
		word: 'Replicable',
		title: 'Easier to copy',
		body: [
			'Every community that uses the Standard sends back what worked, so the next one starts further along.'
		]
	},
	{
		n: 4,
		word: 'Ordinary',
		title: 'Seen working',
		accent: true,
		body: [
			{ text: 'Fruit Haven', href: '/rcos#pilot' },
			', a food forest and ecovillage in the Ecuadorian Amazon, has been applying RCOS since March 2026. Its members, our ',
			{ text: 'events', href: '/events' },
			' and the ',
			{ text: 'blog', href: '/blog' },
			' show what this life looks like day to day.'
		]
	}
];

export { partners } from '$lib/config/partners';

// ─── COMPARISONS ──────────────────────────────────────────────────────────────

export const comparisons = [
	{
		most: "Built around one founder's vision and aesthetic.",
		eco: 'Built around a pattern language the community itself shapes and forks.'
	},
	{
		most: 'Avoid talking about money, power, or conflict until they explode.',
		eco: 'Makes the invisible explicit — before it breaks. Conflict patterns are written down on day one.'
	},
	{
		most: 'Either fully off-grid retreat, or fully digital with no roots.',
		eco: 'Local hubs, woven into a global network. Roots and reach, not one or the other.'
	},
	{
		most: 'Sell a fixed model. Take it or leave it.',
		eco: "Open-source. Every pattern is reviewable, replaceable, forkable by the people who'll live it."
	},
	{
		most: 'Charisma-based authority. The founder is the rulebook.',
		eco: 'No gurus. Authority is structural, distributed, and written down — so anyone can hold it.'
	},
	{
		most: 'Idealistic about labor. Pretend everyone contributes equally.',
		eco: "Honest accounting. XP and ECO make contribution visible — so care and craft don't go unseen."
	}
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export const faqItems = [
	// Foundational / factual (migrated from the previous homepage)
	{
		q: 'What is EcoHubs?',
		a: 'EcoHubs is a growing network of people building an open-source standard for regenerative communities — built around belonging, ecology, and shared decision-making. Today the network meets online. The RCOS Standard is already being piloted with the <a href="https://fruithaven.land/" target="_blank" rel="noopener noreferrer" class="text-ecohubs-primary hover:underline font-medium">Fruit Haven</a> community in Ecuador, and the first EcoHub is now being formed.'
	},
	{
		q: 'What is the RCOS Standard?',
		a: 'RCOS — Regenerative Community Operating System — is the open standard at the heart of EcoHubs. It writes down the things communities usually leave unsaid: how decisions get made, how people join and leave, how resources are managed, how conflict is repaired.'
	},
	{
		q: 'Is EcoHubs a real project, or just a vision?',
		a: 'Real. The standard is being developed, the community is active, and RCOS is already being piloted with the <a href="https://fruithaven.land/" target="_blank" rel="noopener noreferrer" class="text-ecohubs-primary hover:underline font-medium">Fruit Haven</a> community in Ecuador. The project runs in three phases (community formation → standard development → pilot hubs). The first two are well underway, and the first EcoHub is taking shape.'
	},
	{
		q: 'How is this different from existing ecovillages or intentional communities?',
		a: 'Three things. First, the standard is open-source. Most communities run on undocumented systems; we write ours down so it can be replicated and improved. Second, it integrates ecology, governance, economy and culture as one design, not separate departments. Third, there is a digital coordination layer (shared tools like the RCOS Standard, the Community Suitability Index (CSI), and VoteCast) so dozens of communities can learn from each other instead of each starting from zero.'
	},
	{
		q: 'Is the goal to replace existing society, or to build an alternative within it?',
		a: "An alternative within it. We're building small, working examples of a different way to live and connecting them, so anyone who wants in has a real path."
	},
	{
		q: 'How do people earn a living in an EcoHubs community?',
		a: "Most members keep their existing income — remote work, services, freelance — and gradually shift toward local production and contribution-based work as the community matures. There's no purity test. The model is hybrid by design: external income today, more circular and local over time."
	},
	{
		q: 'Is this only for idealistic people, or is it practical and grounded?',
		a: 'Both, in that order. The vision is ambitious, but the methods are tested: permaculture, water and energy systems, structured governance, conflict-repair patterns. Most past communities had the vision and failed for lack of structure, which is the gap the standard is built to fill.'
	},
	{
		q: 'How is EcoHubs funded?',
		a: 'Through a hybrid model: grants from foundations and impact ecosystems, private funding (currently covering hosting and core costs), member contributions of time and skill, partnerships, and, over time, small revenue streams from onboarding support, tools, and education. There are no extractive investors and no tokens for sale.'
	},
	{
		q: 'Can I donate to EcoHubs?',
		a: `Yes. Donations help fund the open-source platform, RCOS standard development, pilot hubs, and day-to-day operations. There is no donation page yet, so <a href="/contact" class="text-ecohubs-primary hover:underline font-medium">get in touch</a> and we will work out the details with you. If money isn't an option, time and skills are just as welcome, and the community runs on both.`
	},

	// Voice / posture
	{
		q: 'Do I have to move somewhere to join?',
		a: 'No. Most members take part online, from wherever they live now. The community meets, contributes, and co-creates the RCOS Standard together from anywhere. Physical hubs come next, when communities are ready. The RCOS Standard is already being piloted with the <a href="https://fruithaven.land/" target="_blank" rel="noopener noreferrer" class="text-ecohubs-primary hover:underline font-medium">Fruit Haven</a> community in Ecuador, and the first EcoHub is now being formed.'
	},
	{
		q: 'How do I get involved in the first physical EcoHub?',
		a: 'Start with the waitlist, which is open now. The first hub, EcoHub One, is being formed, and joining the waitlist is free and non-binding; you are saying "keep me posted," nothing more. <a href="/ecohub-one" class="text-ecohubs-primary hover:underline font-medium">Join the waitlist →</a>'
	},
	{
		q: 'What does "regenerative" mean here?',
		a: 'That a community gives back more than it takes: to the land, to its people, and to the wider world. Regeneration is about building soil, trust, skill, and resilience over time. Sustainability usually means "do less damage"; regeneration means a way of life that leaves things healthier than it found them.'
	},
	{
		q: 'Is this a crypto project? What is ECO?',
		a: 'No. ECO is not a cryptocurrency or a tradable coin, and there is nothing to buy, sell, or speculate on. It is an internal unit, a shared ledger for the labor and care people put in, and we use it to make contribution visible, measurable and transparent. It is never traded, never promoted as an investment, and never the reason to join.'
	},
	{
		q: "I don't have skills in permaculture or governance. Am I still welcome?",
		a: 'Very. Every community needs cooks, listeners, writers, organizers, carers, translators, builders, teachers. What you want to show up for matters more than what you already know.'
	},
	{
		q: 'What does joining cost, and what do I get?',
		a: "Application is free and based on alignment, not payment. Members get access to the community platform, the full RCOS Standard, the voice to shape it, and, when you're ready, a path into the physical pilot hubs."
	},
	{
		q: 'I want to get involved — where do I start?',
		a: 'It depends on where you are. If you are drawn to the first physical hub, or just want to follow along, <a href="/ecohub-one" class="text-ecohubs-primary hover:underline font-medium">join the waitlist</a>; it is free and non-binding. If you are ready to contribute to the community and help shape the RCOS Standard, <a href="/membership" class="text-ecohubs-primary hover:underline font-medium">apply for membership</a>. If you are already part of an existing community, start with the free <a href="/community-resilience-assessment" class="text-ecohubs-primary hover:underline font-medium">Community Resilience Assessment</a>. And if you are still just reading, that is a perfectly good place to be, too.'
	}
];

// ─── ECOSYSTEM / TOOLS FAQ ────────────────────────────────────────────────────
// The shared apps in the EcoHubs ecosystem, mirrored from the Navbar's Ecosystem
// menu. Kept as its own FAQ section so the tools are grouped, not scattered.

export const ecosystemFaq = [
	{
		q: `What is the EcoHubs ecosystem?`,
		a: `Five tools, each serving the wider EcoHubs purpose of making regenerative communities more accessible, resilient, replicable, and normal. The <a href="https://rcos.ecohubs.community" target="_blank" rel="noopener noreferrer" class="text-ecohubs-primary hover:underline font-medium">RCOS Standard</a> is an open standard for the human structures inside a community: how decisions get made, how people join and leave, how conflict is repaired. <a href="https://seeking.community" target="_blank" rel="noopener noreferrer" class="text-ecohubs-primary hover:underline font-medium">Seeking.Community</a> helps people find aligned communities that already exist. The <a href="https://csi.ecohubs.community" target="_blank" rel="noopener noreferrer" class="text-ecohubs-primary hover:underline font-medium">Community Suitability Index (CSI)</a> helps founders find where a new one has room to begin. <a href="https://votecast.ecohubs.community" target="_blank" rel="noopener noreferrer" class="text-ecohubs-primary hover:underline font-medium">VoteCast</a> handles transparent, consent-based decisions. And the <a href="/community-resilience-assessment" class="text-ecohubs-primary hover:underline font-medium">Community Resilience Assessment</a> is a free self-check for any intentional community. They don’t depend on one another, and you will find them all on the <a href="/ecosystem" class="text-ecohubs-primary hover:underline font-medium">Ecosystem page</a>.`
	},
	{
		q: `What is CSI (the Community Suitability Index)?`,
		a: `CSI is a working map of where a regenerative, sovereign community has room to begin, read against the law, the land, the water and the welcome of each place. It is honest about what we don’t yet know. Explore it at <a href="https://csi.ecohubs.community" target="_blank" rel="noopener noreferrer" class="text-ecohubs-primary hover:underline font-medium">csi.ecohubs.community</a>.`
	},
	{
		q: `What is VoteCast?`,
		a: `VoteCast is our decision-making platform for transparent, consent-based governance, with proposals, deliberation and votes that everyone can see and trust. It puts the governance patterns in RCOS into practice. Try it at <a href="https://votecast.ecohubs.community" target="_blank" rel="noopener noreferrer" class="text-ecohubs-primary hover:underline font-medium">votecast.ecohubs.community</a>.`
	},
	{
		q: `What is Seeking.Community?`,
		a: `Seeking.Community is a soft landing for people stepping off the track. Tell it what you’re leaving and what you’re seeking, and a real person hand-picks a few genuinely active, aligned communities, honest notes and all, within 24 hours. It is free, needs no account, and lives at <a href="https://seeking.community" target="_blank" rel="noopener noreferrer" class="text-ecohubs-primary hover:underline font-medium">seeking.community</a>.`
	},
	{
		q: `What is the Community Resilience Assessment?`,
		a: `A free, five-minute self-check for any intentional community, new or long-established, and the natural place to start if you already have one. Ten questions map how clearly your key agreements are written down: how decisions get made, how people join and leave, how money, land and roles are shared, how conflict is repaired. There is no score and no pass/fail. You get a picture of what is explicit and what is still unsaid, followed by a human-written gap report. <a href="/community-resilience-assessment" class="text-ecohubs-primary hover:underline font-medium">Take the assessment →</a>`
	},
	{
		q: `Do I need to use all of these tools?`,
		a: `No. Each tool stands on its own: you can read RCOS, take the resilience assessment, or use Seeking.Community without touching the rest. They share a common language, so they work well together.`
	},
	{
		q: `Are the ecosystem tools open-source and free?`,
		a: `The RCOS Standard is open-source by design, and the public tools above are free to use. The goal is shared infrastructure that any community can adopt, fork, and improve.`
	}
];
