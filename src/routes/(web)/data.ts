// Static content for the homepage, plus `comparisons`, which `/rcos` shows.
// The FAQ lives in `faq/data.ts`; pages that share a question read it from there.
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
