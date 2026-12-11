/**
 * /faq only: group 6, "One tool", selected from the tool pages' own data files
 * (unchanged, minus the questions groups 1 to 5 already answer), all six groups
 * together, and the mapping of the old page's anchors.
 *
 * Kept apart from `data.ts` so the pages that `pickFaq` a shared answer don't
 * download every tool's question list.
 */

import { faq as rcosFaq } from '../rcos/data';
import { faq as csiFaq } from '../csi/data';
import { faq as votecastFaq } from '../votecast/data';
import { faq as seekingFaq } from '../seeking/data';
import { faq as compassFaq } from '../compass/data';
import { ownGroups, slugify, type FaqGroup, type FaqItem, type ToolFaqGroup } from './data';

// ─── Group 6: one tool ────────────────────────────────────────────────────────

/** A tool page's questions minus `drop`. Throws if a dropped question isn't there. */
function fromTool(items: { q: string; a: string }[], drop: string[] = []): FaqItem[] {
	for (const q of drop) {
		if (!items.some((it) => it.q === q)) throw new Error(`faq/tools: no tool question "${q}"`);
	}
	return items.filter((it) => !drop.includes(it.q)).map(({ q, a }) => ({ id: slugify(q), q, a }));
}

export const toolGroups: ToolFaqGroup[] = [
	{
		id: 'tools-rcos',
		label: 'RCOS Standard',
		href: '/rcos',
		linkLabel: 'About the RCOS Standard →',
		// The two names, using all of it, outside EcoHubs and where to read it are
		// answered in "Starting or running one".
		items: fromTool(rcosFaq, [
			'What’s the difference between "the RCOS Standard" and "RCOS"?',
			'Do I have to use the whole thing?',
			'Can I use it for a community that isn’t an ecohub?',
			'Where do I actually read it?'
		])
	},
	{
		id: 'tools-csi',
		label: 'CSI',
		href: '/csi',
		linkLabel: 'About CSI →',
		items: fromTool(csiFaq)
	},
	{
		id: 'tools-votecast',
		label: 'VoteCast',
		href: '/votecast',
		linkLabel: 'About VoteCast →',
		items: fromTool(votecastFaq, ['Do we have to be part of EcoHubs to use it?'])
	},
	{
		id: 'tools-seeking',
		label: 'Seeking.Community',
		href: '/seeking',
		linkLabel: 'About Seeking.Community →',
		items: fromTool(seekingFaq, ['Do you only point me toward EcoHubs communities?'])
	},
	{
		id: 'tools-compass',
		label: 'RCOS Compass',
		href: '/compass',
		linkLabel: 'About RCOS Compass →',
		items: fromTool(compassFaq)
	}
];

// ─── All groups ───────────────────────────────────────────────────────────────

export const groups: FaqGroup[] = [
	...ownGroups,
	{ id: 'tools', label: 'One tool', items: toolGroups.flatMap((g) => g.items) }
];

// The group anchors share the page with the question ids, so they count too.
const byId = new Set<string>([...groups, ...toolGroups].map((g) => g.id));
const questions = new Set<string>();
for (const it of groups.flatMap((g) => g.items)) {
	// Ids are anchors on one page and question names go into one FAQPage schema:
	// both have to be unique, so a clash fails the build rather than the page.
	if (byId.has(it.id)) throw new Error(`faq/tools: duplicate id "${it.id}"`);
	if (questions.has(it.q)) throw new Error(`faq/tools: duplicate question "${it.q}"`);
	byId.add(it.id);
	questions.add(it.q);
}

// ─── Old links ────────────────────────────────────────────────────────────────
// Until December 2026 /faq had five sections and ids of the form
// `<section>-<slug of the question>`. Links to them still exist out in the
// world, so the page maps them onto the new anchors.

/** Old section anchors → the group that now holds most of what they had. */
export const legacySections: Record<string, string> = {
	general: 'basics',
	vision: 'basics',
	rcos: 'communities',
	ecosystem: 'tools',
	membership: 'join'
};

/** Old questions that have a direct successor in groups 1 to 5. */
const legacyQuestions: [section: string, q: string, id: string][] = [
	['general', 'What is EcoHubs?', 'what-is-ecohubs'],
	['general', 'What is the RCOS Standard?', 'what-is-rcos'],
	['general', 'Is EcoHubs a real project, or just a vision?', 'real-project'],
	[
		'general',
		'How is this different from existing ecovillages or intentional communities?',
		'past-communities'
	],
	[
		'general',
		'Is the goal to replace existing society, or to build an alternative within it?',
		'leaving-society'
	],
	['general', 'How do people earn a living in an EcoHubs community?', 'ecohub-one-living'],
	['general', 'How is EcoHubs funded?', 'funding'],
	['general', 'Can I donate to EcoHubs?', 'funding'],
	['general', 'Do I have to move somewhere to join?', 'move-to-take-part'],
	['general', 'How do I get involved in the first physical EcoHub?', 'join-ecohub-one'],
	['general', 'What does "regenerative" mean here?', 'regenerative'],
	['general', 'Is this a crypto project? What is ECO?', 'crypto'],
	[
		'general',
		"I don't have skills in permaculture or governance. Am I still welcome?",
		'no-expertise'
	],
	['vision', 'What are your stances on politics, religion, ideology?', 'religion-politics'],
	['vision', 'How is this different from intentional communities of the past?', 'past-communities'],
	['membership', 'Is there a fee?', 'fee'],
	['membership', 'Do I have to move somewhere to join?', 'move-to-take-part'],
	[
		'membership',
		'How long does the application take, and what happens after?',
		'how-joining-works'
	],
	['membership', 'Is this a crypto project? Why ECO tokens?', 'crypto'],
	['membership', 'Who controls this today, and how decentralized is it really?', 'who-runs'],
	['membership', 'Can I leave at any time?', 'leave'],
	['ecosystem', 'What is Seeking.Community?', 'find-community'],
	['ecosystem', 'Do I need to use all of these tools?', 'use-all-of-it'],
	['ecosystem', 'Are the ecosystem tools open-source and free?', 'tools-free'],
	['ecosystem', 'Can I help without moving in?', 'help-without-moving'],
	['ecosystem', 'Will it cost money later?', 'ecohub-one-cost'],
	['rcos', 'Do I have to use the whole thing?', 'use-all-of-it'],
	['rcos', 'Can I use it for a community that isn’t an EcoHub?', 'outside-ecohubs'],
	['rcos', 'Where do I actually read it?', 'what-is-rcos'],
	['ecosystem', 'Do we have to be part of EcoHubs to use it?', 'outside-ecohubs'],
	['ecosystem', 'Do you only point me toward EcoHubs communities?', 'find-community'],
	['ecosystem', 'What is the EcoHubs ecosystem?', 'what-is-ecohubs'],
	['ecosystem', 'What is CSI (the Community Suitability Index)?', 'tools-csi'],
	['ecosystem', 'What is VoteCast?', 'tools-votecast'],
	['ecosystem', 'What is the Community Resilience Assessment?', 'already-in-community'],
	['ecosystem', 'Is joining a commitment?', 'join-ecohub-one'],
	['ecosystem', 'Do I need to be an expert, or move now?', 'no-expertise'],
	['general', 'What does joining cost, and what do I get?', 'fee'],
	['membership', 'Do I have to be technical, or understand Web3?', 'no-expertise']
];

const legacyIds = new Map(legacyQuestions.map(([s, q, id]) => [`${s}-${slugify(q)}`, id]));

/**
 * Where an old `/faq#…` anchor points now, or `null` if it isn't an old one.
 * Old question ids go to their successor, or to the same tool question (tool
 * ids are the old slug without the section prefix), or else to the old
 * section's new group.
 */
export function resolveLegacyAnchor(hash: string): string | null {
	if (Object.hasOwn(legacySections, hash)) return legacySections[hash];
	const mapped = legacyIds.get(hash);
	if (mapped) return mapped;
	const dash = hash.indexOf('-');
	if (dash < 0) return null;
	const section = hash.slice(0, dash);
	if (!Object.hasOwn(legacySections, section)) return null;
	const rest = hash.slice(dash + 1);
	return byId.has(rest) ? rest : legacySections[section];
}
