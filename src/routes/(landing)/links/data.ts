// Everything /links lists, in the order it lists it. The page is mostly opened
// from an Instagram or other social bio on a phone, so the order is by how often
// people want each thing, not by how the main site is organized.
//
// The Ecosystem part follows the /ecosystem page design: the same four purposes
// in the same order, the same projects under each, and the same wording, cut
// down for a phone. When /ecosystem is built, move this grouping into one shared
// config that both pages read, so they cannot drift apart.

export type LinkItem = {
	/** A `tabler:*` name, rendered through `$lib/components/Icon.svelte`. */
	icon: string;
	title: string;
	desc: string;
	href: string;
};

/** One project in the Ecosystem list. No `href` means it is not live yet. */
export type Project = {
	title: string;
	desc: string;
	/** What it costs and what it asks of you, as the ecosystem page states it. */
	note?: string;
	href?: string;
	comingSoon?: boolean;
};

export type PurposeGroup = {
	n: number;
	label: string;
	/** The purpose in plain words, the group's heading. */
	title: string;
	/** The problem this purpose answers. */
	line: string;
	projects: Project[];
	/** A closing line under the group, where the ecosystem page has one. */
	footnote?: string;
};

export const ONLINE_COMMUNITY = {
	title: 'EcoHubs Online Community',
	desc: 'Gather, connect and share what you learn with others who want this life. Joining is free. You fill in a short application first, so we can both see whether we want the same things.',
	apply: { label: 'Join the Online Community', href: '/join' },
	more: { label: 'How membership works', href: '/membership' }
};

export const INTRO_VIDEO = {
	id: 'YNQN5PxXPt0',
	title: 'Regenerative Community OS, explained in 7 minutes',
	caption: 'What RCOS is and how EcoHubs works.'
};

const COMMUNITY_CHECK = '/community-resilience-assessment';

/** The ecosystem page's "Where to start" box: one route for each kind of visitor. */
export const WHERE_TO_START = {
	intro: 'All of them are free today, and each one works on its own.',
	routes: [
		{
			who: 'Looking for a community to join',
			label: 'Seeking.Community',
			href: 'https://seeking.community'
		},
		{
			who: 'Starting a new one',
			label: 'CSI, then RCOS',
			href: 'https://csi.ecohubs.community'
		},
		{ who: 'Already living in one', label: 'The free community check', href: COMMUNITY_CHECK }
	]
};

export const purposes: PurposeGroup[] = [
	{
		n: 1,
		label: 'Accessible',
		title: 'Easier to find and join',
		line: 'Most people who want this life don’t know where to look, or where they could start one.',
		projects: [
			{
				title: 'Seeking.Community',
				desc: 'For people who want to join a community that already exists. A person checks every match, and the matches come back within 24 hours.',
				note: 'Free. Answer ten questions and we email you your matches.',
				href: 'https://seeking.community'
			},
			{
				title: 'CSI (Community Suitability Index)',
				desc: 'For founders choosing where to start. A map that rates places on the law, the land, the water and how welcome a new community would be, and says where its data is thin.',
				note: 'Free. No sign-up.',
				href: 'https://csi.ecohubs.community'
			},
			{
				title: 'Learning Hub',
				desc: 'Guides, lessons, comparisons and a glossary on how intentional communities work: governance, money, land, conflict and daily life.',
				note: 'Free. No sign-up.',
				href: '/learn'
			}
		]
	},
	{
		n: 2,
		label: 'Resilient',
		title: 'Built to last',
		line: 'When communities fail, it is usually over money, decisions and conflicts nobody raised early enough.',
		projects: [
			{
				title: 'RCOS Standard',
				desc: 'An open standard for the agreements communities usually leave unsaid: how people join and leave, who decides what, how a conflict gets repaired. Seven core layers, each with templates a community can adapt.',
				note: 'Free. Open source. No sign-up.',
				href: 'https://rcos.ecohubs.community'
			},
			{
				title: 'RCOS, step by step',
				desc: 'A free online workshop series in eight parts. Each session works through one layer of the Standard.',
				note: 'Free. Register per session, or watch the recordings.',
				href: '/events/rcos-step-by-step'
			},
			{
				title: 'RCOS Compass',
				desc: 'Helps a group work through RCOS together, discuss each part and record what it decided.',
				note: 'Free while in pilot. Ask us for access.',
				href: '/contact'
			},
			{
				title: 'VoteCast',
				desc: 'Records what a group decided and how. Six voting methods, from a simple poll to consent, with a record every member can see.',
				note: 'Free. Sign up with an email address.',
				href: 'https://votecast.ecohubs.community'
			}
		]
	},
	{
		n: 3,
		label: 'Replicable',
		title: 'Easier to copy',
		line: 'Each new community starts close to zero and works out again what others already learned.',
		projects: [
			{
				title: 'RSDS',
				desc: 'Regenerative Settlement Design Standard. An open standard for designing the place a community lives in: the site, the layout, the buildings, water, food, energy and the economy that keeps it going.',
				comingSoon: true
			}
		],
		footnote:
			'Every community that uses the Standard sends back what worked, so the next one starts further along. RSDS will do for the place what RCOS does for the agreements.'
	},
	{
		n: 4,
		label: 'Ordinary',
		title: 'Seen working',
		line: 'Few people have seen this way of life up close, so it still sounds like an experiment.',
		projects: [
			{
				title: 'Fruit Haven pilot',
				desc: 'A food forest and ecovillage in the Ecuadorian Amazon, applying RCOS since March 2026. What its members learn goes back into the Standard.',
				href: 'https://fruithaven.land/'
			},
			{
				title: 'Events',
				desc: 'Online workshops and in-person gatherings where people meet and try the tools together.',
				href: '/events'
			},
			{
				title: 'The blog',
				desc: 'What we are working on now, and how some of us came to this life.',
				href: '/blog'
			}
		]
	}
];

/** The ecosystem page's "Two projects work on all four". */
export const ON_ALL_FOUR: Project[] = [
	{
		title: 'EcoHub One',
		desc: 'A community we are starting with people who want to found one together, and the first run of a founding process we want to repeat. Joining the waitlist is free and commits you to nothing.',
		href: '/join-the-waitlist'
	},
	{
		title: 'EcoHubs Network',
		desc: 'A network of communities that already exist, helping each other and feeding what they learn back into the tools. It doesn’t exist yet. It is part of our vision.',
		href: '/vision'
	}
];

/** The ecosystem page's callout for people already in a community. */
export const FREE_CHECK = {
	kicker: 'Free, for existing communities',
	title: 'Already part of a community?',
	desc: 'A few quick questions show how much of what holds your community together is written down. If you want, a person from our team then reviews your answers for free, names your biggest gaps and suggests the parts of RCOS that would close them.',
	cta: 'Start the quiz',
	href: COMMUNITY_CHECK
};

export const MANIFESTO = {
	label: 'Read the manifesto (PDF)',
	href: 'https://ecohubs.community/EcoHubs_Manifesto.pdf'
};

export const CONTACT: LinkItem = {
	icon: 'tabler:mail',
	title: 'Contact us',
	desc: 'Questions, partnerships and press.',
	href: '/contact'
};

/* The podcast is made entirely with AI, scripts and voices both. It stays on
   the page, labeled as such, and sits below the blog and newsletter rather
   than above work people wrote. */
export const PODCAST = {
	name: 'The Regenerative Future Podcast',
	label: 'Made with AI',
	desc: 'Episodes about regenerative community living. The scripts and the voices are generated with AI.',
	url: 'https://rss.com/podcasts/the-regenerative-future-podcast',
	feed: 'https://media.rss.com/the-regenerative-future-podcast/feed.xml',
	channels: [
		{
			label: 'Apple Podcasts',
			icon: 'tabler:brand-apple-podcast',
			href: 'https://podcasts.apple.com/podcast/id1884349817'
		},
		{
			label: 'Spotify',
			icon: 'tabler:brand-spotify',
			href: 'https://open.spotify.com/show/4pAswyGtil1mLSrhN38bps'
		},
		{
			label: 'Amazon Music',
			icon: 'tabler:brand-amazon',
			href: 'https://music.amazon.com/podcasts/210f533e-0b5d-495b-933d-3663bc6e5cb7'
		},
		{
			label: 'Podcast Index',
			icon: 'tabler:rss',
			href: 'https://podcastindex.org/podcast/7756027'
		}
	]
};

/* Brand glyphs reuse the monochrome set in /static/social-icons, the same
   files the site Footer renders. */
export const socials = [
	{
		href: 'https://www.instagram.com/ecohubs_community/',
		label: 'Instagram',
		icon: '/social-icons/instagram.svg'
	},
	{ href: 'https://www.youtube.com/@ecohubs', label: 'YouTube', icon: '/social-icons/youtube.svg' },
	{ href: 'https://discord.gg/Xnh7247Nq3', label: 'Discord', icon: '/social-icons/discord.svg' },
	{
		href: 'https://www.linkedin.com/company/ecohubs/',
		label: 'LinkedIn',
		icon: '/social-icons/linkedin.svg'
	},
	{ href: 'https://x.com/eco_hubs', label: 'X', icon: '/social-icons/x.svg' },
	{
		href: 'https://mastodon.social/@ecohubs',
		label: 'Mastodon',
		icon: '/social-icons/mastodon.svg'
	},
	{
		href: 'https://farcaster.xyz/ecohubs',
		label: 'Farcaster',
		icon: '/social-icons/farcaster.svg'
	},
	{
		href: 'https://github.com/ecohubs-community',
		label: 'GitHub',
		icon: '/social-icons/github.svg'
	}
];

/* Sundays 10:00 to 11:30 in America/Guayaquil, which is UTC-5 all year
   (no daylight saving), so 15:00 to 16:30 UTC. */
export const WEEKLY_CALL = {
	title: 'Weekly EcoHubs call',
	desc: 'Open to anyone.',
	discord: 'https://discord.com/invite/etpg2Ry9JK?event=1503398042479493150',
	location: 'Discord, EcoHubs Community server',
	startHourUTC: 15,
	durationMin: 90
};
