// Static content for the Seeking.Community page — the on-site explanation of
// seeking.community. Lifted out of `+page.svelte` so the markup stays readable.
//
// The ten intake questions mirror `questions.ts` in the seeking.community repo;
// the one-line glosses are ours. The example match card is built from that
// project's own `exampleResultJson`, so the demo shows the real card anatomy.
//
// The layout follows `design_files/tool-pages/`, drawn for this page first.

/** One claim in the "what it is / what it isn't" cards. Matches `StanceCards`' prop shape. */
export interface Stance {
	title: string;
	body: string;
}

const BASE = 'https://seeking.community';

/** Facts about the live service — update these if it changes. */
export const seekingStats = {
	url: BASE,
	/** The intake conversation itself — where every CTA on this page should land. */
	intakeUrl: `${BASE}/intake`,
	questionCount: 'ten',
	turnaround: '24 hours'
} as const;

/** The three promises repeated in the hero and the closing CTA. */
export const promises = [
	'Always free',
	'Every match checked by a person',
	`Matches within ${seekingStats.turnaround}`
] as const;

/* ── Hero: an example match ──────────────────────────────────────────
   The card a seeker actually receives, drawn from seeking.community's own
   worked example. The community is fictional and every surface says the
   card is illustrative — what is real is its shape, and in particular the
   "still to confirm" line, which is the thing a directory never gives you.
──────────────────────────────────────────────────────────────────── */

export const demoMatch = {
	name: 'Verdant Mile',
	score: '8/10',
	type: 'Ecovillage',
	location: 'Alentejo, Portugal',
	why: 'It is the closest thing to the Tuesday you described: gardens before the heat, a shared table, and a buy-in modest enough that it will not drain your savings.',
	/** Confirmed attributes — label on the left, value on the right, as in the real card. */
	known: [
		{ label: 'Decision-making', value: 'Sociocracy · circles' },
		{ label: 'Members', value: '34 adults, 9 children' },
		{ label: 'Size and land', value: '18 ha · olive grove' },
		{ label: 'Joining', value: 'Buy-in, 6-month trial' }
	],
	/** Everything we could not verify, named rather than quietly omitted. */
	unknown: ['Education', 'Healthcare access', 'Current openings']
} as const;

/* ── What actually stops people ──────────────────────────────────── */

export interface Blocker {
	number: string;
	title: string;
	body: string;
}

export const blockers: Blocker[] = [
	{
		number: '01',
		title: 'The directories are half graveyard',
		body: 'Hundreds of listings and no way to tell which communities are still active, still open to new people, or still anything like the page describes. Some entries have not been touched in five years, and nothing on the page tells you which ones.'
	},
	{
		number: '02',
		title: 'You do not yet know what to ask',
		body: 'Almost nobody arrives knowing to ask how decisions get made, what the buy-in really covers, or what happens when two households fall out. Those are the questions that decide whether you stay, and most people learn them the expensive way.'
	},
	{
		number: '03',
		title: 'Checking a place properly costs a year',
		body: 'The only real test is to go and stand there. Three flights and six months later you have seen three communities out of hundreds, and you are no closer to knowing whether the fourth would have been the one.'
	},
	{
		number: '04',
		title: 'And landing badly is worse than staying',
		body: 'Leaving is one hard decision. Arriving somewhere wrong after selling up, moving a family and spending the savings is a much worse one. That fear is reasonable, and it keeps many people where they are.'
	}
];

/* ── What it is / isn't ──────────────────────────────────────────── */

export const whatItIs: Stance[] = [
	{
		title: 'Free, for the person seeking.',
		body: 'No fee, no account to pay for, nothing to upsell at the end.'
	},
	{
		title: 'Matched to what you wrote.',
		body: 'A person reads your answers and checks every match before it reaches you.'
	},
	{
		title: 'Pointed anywhere that fits.',
		body: 'Including the many communities with no connection to EcoHubs at all.'
	},
	{
		title: 'Honest about what it does not know.',
		body: 'Every match names what we could not confirm. A blank stays a blank.'
	}
];

export const whatItIsNot: Stance[] = [
	{
		title: 'A directory.',
		body: 'There is no list to browse. If you want to trawl listings yourself, we will point you to the directories that do it well.'
	},
	{
		title: 'A listings platform.',
		body: 'Nobody pays to appear or to rank higher.'
	},
	{
		title: 'A guarantee.',
		body: 'A good match is a strong lead. You still visit, and you still decide.'
	}
];

/* ── How it works ────────────────────────────────────────────────── */

export interface Step {
	number: string;
	title: string;
	body: string;
}

export const steps: Step[] = [
	{
		number: '01',
		title: 'Tell us where you want to land',
		body: 'In your own words: what you are stepping away from, and the life you are stepping toward. Your answers stay in your browser as you go, so you can stop and come back.'
	},
	{
		number: '02',
		title: 'We search, and a person checks',
		body: 'We compare what you wrote with communities from directories, networks and our own research, looking for ones that are real, open and a fit. A person reads your answers and checks each match before it goes out.'
	},
	{
		number: '03',
		title: 'A few honest matches come back',
		body: `A short set of places, each with a note on why it fits what you wrote and a plain list of what we could not confirm. Usually within ${seekingStats.turnaround}.`
	}
];

/* ── The ten questions ───────────────────────────────────────────── */

export interface Question {
	number: string;
	/** The bracket label the intake itself uses. */
	label: string;
	/** Our one-line summary of what that question actually asks. */
	body: string;
}

export const questions: Question[] = [
	{
		number: '01',
		label: 'The land',
		body: 'Where in the world you could see yourself landing, what that place needs to feel like, and how far you are willing to move.'
	},
	{
		number: '02',
		label: 'An ordinary day',
		body: 'A Tuesday a year from now: the morning, the afternoon, the evening, and what is different from your life today.'
	},
	{
		number: '03',
		label: 'Real connection',
		body: 'What real connection looks like to you, and the last time you were with a group that felt like home.'
	},
	{
		number: '04',
		label: 'Together and alone',
		body: 'How much time you need alone, how much shared time feels right, and where it tips into too much.'
	},
	{
		number: '05',
		label: 'Hands and head',
		body: 'The work you want to do day to day, what you are good at and want to keep, and what you would happily put down for good.'
	},
	{
		number: '06',
		label: 'Money, plainly',
		body: 'What you can bring (savings, a buy-in, income from outside) and what is not on the table.'
	},
	{
		number: '07',
		label: 'Decisions and disagreement',
		body: 'How you hope a real decision gets made, and what a healthy conflict looks like when people clash.'
	},
	{
		number: '08',
		label: 'Non-negotiables',
		body: 'Food, substances, sleep, animals, faith. What is fixed, and where you could flex for a strong fit.'
	},
	{
		number: '09',
		label: 'Who and when',
		body: 'Who is coming with you (partners, children, animals, friends) and how soon you want to be there.'
	},
	{
		number: '10',
		label: 'The honest part',
		body: 'What worries you most about community living, where you think you would struggle, and the line you would not cross.'
	}
];

/* ── What comes back ─────────────────────────────────────────────── */

export interface Anatomy {
	kicker: string;
	title: string;
	body: string;
}

export const anatomy: Anatomy[] = [
	{
		kicker: 'The top of the card',
		title: 'The place, plainly.',
		body: 'What the community is, what kind of place it is, where it is, and a link straight to them. No profile page in between.'
	},
	{
		kicker: 'The badge',
		title: 'A fit score, out of ten.',
		body: 'One number, there to put the shortlist in order. The sentence underneath tells you more.'
	},
	{
		kicker: 'The middle',
		title: 'Why this one, for you.',
		body: 'A sentence written against your own answers. Done well it quotes your life back to you: the Tuesday you described, the work you said you would put down.'
	},
	{
		kicker: 'The bottom',
		title: 'Still to confirm.',
		body: 'Everything we could not verify, listed by name, so you know what to ask on the first call.'
	}
];

/** What no amount of searching can settle for you. */
export const cannotKnow: string[] = [
	'Whether you will like the people. The only test for that is going.',
	'Whether a photograph or a page is current, unless we were able to check it.',
	'Whether a community that is open today will still have room when you arrive.',
	'Whether you will still want this in year three.'
];

/* ── FAQ ─────────────────────────────────────────────────────────── */

export interface FaqEntry {
	q: string;
	a: string;
}

export const faq: FaqEntry[] = [
	{
		q: 'Is it really free?',
		a: 'Yes, always, for the person seeking. There is no fee, no account to pay for and nothing to upsell at the end. EcoHubs pays for it because helping people land well in a community is what the project is for.'
	},
	{
		q: 'Who actually reads what I send?',
		a: `Software, including an AI model, compares your answers with the communities in our database. Then a person reads everything you wrote and checks every match before it reaches you, and runs the search again when a match doesn’t look right. Matches are picked for what you wrote, and no community can pay to rank higher. You normally hear back within ${seekingStats.turnaround}.`
	},
	{
		q: 'Do you only point me toward EcoHubs communities?',
		a: 'No. We point you to the places that fit you best, whether or not they have anything to do with EcoHubs. If the best fit is a fifty-year-old community on the other side of the world that has never heard of us, that is the one you should hear about.'
	},
	{
		q: 'What if you are not sure about a place?',
		a: 'Then we say so. Every match lists what we could <em>not</em> confirm next to what we could: whether a detail is current, whether they still have room, whether something on their page is five years old. You are deciding whether to change your life, and you should know which parts are a guess.'
	},
	{
		q: 'How long does the intake take, and what is it like?',
		a: `${seekingStats.questionCount.charAt(0).toUpperCase() + seekingStats.questionCount.slice(1)} questions, answered in prose rather than checkboxes: the land, an ordinary day, money, conflict, what is non-negotiable, and what worries you. Most people take twenty minutes or so. Your answers are kept in your browser as you write, so you can stop halfway and come back.`
	},
	{
		q: 'I do not really know what I want yet. Should I still write?',
		a: 'Yes. Most people start with a feeling and few clear answers. The questions are written to help you find the words, and "I do not know yet" is a good answer to several of them.'
	},
	{
		q: 'Is this only for ecovillages?',
		a: 'No. Ecovillages are one shape among many: cooperative housing, land projects, co-living, spiritual communities, farms with a shared table. What the matches have in common is that people live there together on purpose, and that the place is real and open.'
	},
	{
		q: 'How does this fit with the rest of EcoHubs?',
		a: 'It is the one part built for people who want to join rather than build. <a href="/csi" class="text-ecohubs-primary hover:underline font-medium">CSI</a> maps where a new community could begin, the <a href="/rcos" class="text-ecohubs-primary hover:underline font-medium">RCOS Standard</a> describes what holds one together, and <a href="/votecast" class="text-ecohubs-primary hover:underline font-medium">VoteCast</a> runs its decisions. Seeking.Community is for people who don’t want to start anything and want to find somewhere that already works.'
	}
];
