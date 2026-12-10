// /membership: the EcoHubs Online Community page. Copy comes from the
// "Membership" tab of the restructure copy doc (draft 2, decided 8 December 2026).

import CalebeAvatar from '$lib/assets/waitlist/calebe.webp?enhanced';
import JavierAvatar from '$lib/assets/waitlist/javier-profile.webp?enhanced';
import LuisaAvatar from '$lib/assets/waitlist/luisa.webp?enhanced';
import { pickFaq, type FaqItem } from '../faq/data';

/** Which line drawing marks a "gives" row. Drawn in `GiveMark.svelte`. */
export type GiveMarkName = 'call' | 'bubble' | 'ballot' | 'ledger';

/** What membership gives. Each row has its own line drawing as its list mark. */
export const gives: { mark: GiveMarkName; title: string; body: string }[] = [
	{
		mark: 'call',
		title: 'A weekly call',
		body: 'Every Sunday at 15:00 UTC, members meet on a video call. Bring a question, your ideas or come and listen.'
	},
	{
		mark: 'bubble',
		title: 'A place to ask',
		body: "A Discord server where members answer each other's questions between calls."
	},
	{
		mark: 'ballot',
		title: 'A say',
		body: 'Members vote on proposals and on who joins next, in ecohubsOS. You can also comment on the RCOS Standard while it is being written.'
	},
	{
		mark: 'ledger',
		title: 'A record of what you give',
		body: 'XP and ECO record your contributions in ecohubsOS. Nobody can buy, sell or trade them.'
	}
];

/** What membership asks. */
export const asks = [
	{ title: 'An application', body: 'About 20 minutes, once.' },
	{
		title: 'The agreements',
		body: "Keep to the community's agreements. They are written down, and every member can read them."
	},
	{ title: 'Showing up', body: 'Come to the calls and take part where you can.' }
];

/** How joining works. `label` is the mono caption beside the step number. */
export const steps = [
	{
		n: 1,
		label: 'About 20 minutes',
		title: 'You apply',
		body: 'The form takes about 20 minutes and has five short parts. It asks about your background, what you care about, how you would like to take part, and a question of your own.'
	},
	{
		n: 2,
		label: 'Three days',
		title: 'The members decide',
		body: 'For three days, every member can read your application in ecohubsOS, ask you questions and vote. Nobody has a veto.'
	},
	{
		n: 3,
		label: 'By email',
		title: 'You hear back',
		body: "We email you a yes, a no or a follow-up question. We answer everyone. If it's a yes, you log in to ecohubsOS and go through a short onboarding. After that, the Sunday call is the easiest way to meet people."
	}
];

/**
 * The areas members can help with. This replaces the old eleven "rooms" until
 * they are reworked into Organization roles.
 */
export const areas = [
	'Hosting calls and workshops',
	'Writing: blog posts, member stories, the newsletter',
	'Shaping the RCOS Standard with comments, research and examples',
	'Designing and building the tools',
	'Connecting people, communities and partner organizations',
	'Trying RCOS in a community you belong to'
];

/** Member quotes, in their own words. All three are members; Luisa is also a Steward. */
export const voices = [
	{
		quote:
			'I resonate with the need to live differently. I believe we need to try different systems. Many will fail but eventually we will find an alternative. I resonate with learning from one another, testing out alternatives in practice, only then we will have a lived experience.',
		name: 'Calebe',
		line: 'Brazil · Regenerative Economist',
		avatar: CalebeAvatar
	},
	{
		quote:
			'EcoHubs resonates with me because it centers community and nature—collective decisions, regenerative practices, and a living system that evolves through contribution.',
		name: 'Javier',
		line: 'Peru · Natural builder',
		avatar: JavierAvatar
	},
	{
		quote:
			'I believe that regenerative, community-based living is not only the wisest choice for human beings to live from now onward, but it is also the one that’s originally designed to suit us best.',
		name: 'Luisa',
		line: 'Italy · Steward · Consultant & Trusted Advisor',
		avatar: LuisaAvatar
	}
];

/**
 * The six questions on this page. Three are the same question as on /faq and
 * come from its data file, so the answer exists once; one more reuses a /faq
 * answer under this page's own wording, and two are only asked here.
 */
const [fee, crypto, leave, noExpertise] = pickFaq('fee', 'crypto', 'leave', 'no-expertise');

export const faq: FaqItem[] = [
	fee,
	{
		id: 'move-somewhere',
		q: 'Do I have to move somewhere?',
		a: 'No. Everything happens online. If you want to live in a community, see <a href="/ecohub-one" class="text-ecohubs-dark border-b border-ecohubs-dark/40 hover:border-ecohubs-dark pb-0.5 font-medium">EcoHub One</a> or <a href="/seeking" class="text-ecohubs-dark border-b border-ecohubs-dark/40 hover:border-ecohubs-dark pb-0.5 font-medium">Seeking.Community</a>.'
	},
	// Worded for this page; the answer is /faq's, so it lives once.
	{ id: 'technical', q: 'Do I need to be technical?', a: noExpertise.a },
	{
		id: 'hear-back',
		q: 'How long until I hear back?',
		a: 'About three days after you apply.'
	},
	crypto,
	leave
];
