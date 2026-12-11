// Static content for the RCOS Compass page, the on-site explanation of
// compass.ecohubs.community. Facts come from that site (home page, sign-in,
// pilot terms and sub-processor list, read on 9 December 2026); the layout
// follows `design_files/tool-pages/`, the same template as /seeking, /csi and
// /votecast.
//
// No real community uses Compass yet, so the page names none and the example
// decision on the right of the opening is labeled illustrative.

const BASE = 'https://compass.ecohubs.community';

/** Facts about the live tool. Update these if it changes. */
export const compassStats = {
	url: BASE,
	termsUrl: `${BASE}/terms`,
	/** Every "ask for access" button: the contact form with the topic preset. */
	accessHref: '/contact?topic=compass'
} as const;

/** The three promises repeated in the opening and the closing. */
export const promises = [
	'Free during the pilot',
	'Bring your documents or start blank',
	'Export everything at any time'
] as const;

/* ── Opening: an example decision record ─────────────────────────────
   The shape of a record Compass keeps. The group, the decision and the
   people are invented; the fields are the real ones.
──────────────────────────────────────────────────────────────────── */

export const demoDecision = {
	number: 'Decision 014',
	title: 'Guests can stay up to 30 nights a year',
	answers: 'RCOS · Membership layer',
	round: [
		{ label: 'Consent', count: 12 },
		{ label: 'Abstain', count: 1 },
		{ label: 'Objections', count: 0 }
	],
	present: '13 of 15 members',
	reason:
		'Long stays had started to feel like new members arriving without the membership process.',
	review: 'December 2027'
} as const;

/* ── How it works ────────────────────────────────────────────────── */

export interface Step {
	number: string;
	title: string;
	body: string;
}

/** Five steps. The order and names follow the Compass site. */
export const steps: Step[] = [
	{
		number: '01',
		title: 'Start where you are',
		body: 'Upload what you already have: a constitution, meeting notes, a members’ handbook (PDF, Word, OpenDocument, Markdown or plain text). Compass reads it passage by passage and suggests which RCOS clause each one answers. A member confirms each match, and whatever no passage answers shows up as an open question.'
	},
	{
		number: '02',
		title: 'Work it out together',
		body: 'Your group chooses which open questions to take first. Each discussion is tied to the part of the Standard it answers. When someone writes a proposal, Compass flags vague wording such as "as soon as possible", so it gets fixed before the vote.'
	},
	{
		number: '03',
		title: 'Decide by consent',
		body: 'Each member consents, abstains or objects. An objection needs a reason, and one reasoned objection pauses the proposal until it is rewritten. Consent here means "I can live with it and see no reason it would harm us."'
	},
	{
		number: '04',
		title: 'Keep the record',
		body: 'A proposal that passes becomes a decision with a number, the people who were present, the reason and a review date. When a decision is replaced, the old one stays in the record, marked as replaced.'
	},
	{
		number: '05',
		title: 'Live with it',
		body: 'Every decision sits in one register. Members can ask a plain question, such as "who can invite a guest for a month?", and Compass shows the clauses and decisions that apply, or says that your group hasn’t decided it yet. A readiness view shows how much of each RCOS layer is covered.'
	}
];

/* ── What you take away ──────────────────────────────────────────── */

export interface Takeaway {
	title: string;
	body: string;
}

export const takeaways: Takeaway[] = [
	{
		title: 'The rulebook',
		body: 'Export all your decisions in one go, as PDF, Markdown and JSON.'
	},
	{
		title: 'A public page',
		body: 'Publish a set of decisions on a read-only page, for applicants or neighbors. Publishing is itself a recorded decision.'
	},
	{
		title: 'The full history',
		body: 'Each community gets its own history of every change, and a copy of it if you ever leave.'
	}
];

/* ── The pilot ───────────────────────────────────────────────────── */

export const pilotPoints: string[] = [
	'We set your community up with you, from your documents or from a blank page.',
	'It is free during the pilot. We haven’t set a price for afterwards yet, and we mean it to be one a community can afford.',
	'Things will break. There is no service guarantee, and every screen has a button to report a problem.',
	'Either side can stop at any time. You get an export and a copy of your history first, and a month’s notice unless you ask for less.',
	'Compass has no analytics and no tracking.'
];

/* ── FAQ ─────────────────────────────────────────────────────────── */

export interface FaqEntry {
	q: string;
	a: string;
}

const LINK = 'class="text-ecohubs-primary hover:underline font-medium"';

export const faq: FaqEntry[] = [
	{
		q: 'Do we need to know RCOS before we start?',
		a: `No. Compass shows the Standard one question at a time, next to your own documents. Reading the <a href="/rcos" ${LINK}>overview of the RCOS Standard</a> first helps, and the <a href="/events/rcos-step-by-step" ${LINK}>RCOS step-by-step workshops</a> go through one layer per session.`
	},
	{
		q: 'Does it use AI?',
		a: 'Only if your group switches it on. Then a member can ask for help drafting a proposal on that screen, and that text is sent to an AI provider. Nothing is sent in the background, and with AI off, none of your text leaves Compass.'
	},
	{
		q: 'Do members need an account?',
		a: 'Yes. Each member signs in with an email address, with a password or with a link sent by email.'
	},
	{
		q: 'What happens to our records if we stop?',
		a: 'You get an export of every decision and a copy of your full history before anything is closed, and a month’s notice unless you ask for less.'
	},
	{
		q: 'How does Compass work with VoteCast?',
		a: `For now they are separate tools. A group can discuss a proposal in Compass and make it official in <a href="/votecast" ${LINK}>VoteCast</a>. Some groups run a Common Ground vote in VoteCast first, to see where they already agree before the discussion starts. Linking the two, so each shows the other’s results, is something we’ll build if pilot groups ask for it.`
	},
	{
		q: 'Can a group without land use it?',
		a: 'Yes. Groups that are still forming are one of the cases it was built for. Agreeing how you decide before you buy land is easier than after.'
	}
];
