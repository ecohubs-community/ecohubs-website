// Copy and links for /ecosystem. The page sorts every project under the one
// purpose word it mainly serves; EcoHub One and the Network serve all four,
// so they sit in their own band below. Adding a project is one entry here.

import type { Picture } from '@sveltejs/enhanced-img';
import writingTheRules from '$lib/assets/rcos-workshop/writing-the-rules.webp?enhanced';
import askingTheQuestion from '$lib/assets/rcos-workshop/asking-the-question.webp?enhanced';
import fruitHavenTeam from '$lib/assets/fruithaven-team.webp?enhanced';
import luisaGarden from '$lib/assets/luisa-garden.webp?enhanced';
// Cut-paper illustrations, drawn to design_files/illustrations/GUIDE.md.
import ecohubOneArt from '$lib/assets/illustrations/ecohub-one.svg?url';
import networkArt from '$lib/assets/illustrations/ecohubs-network.svg?url';
// The tools' share images, which are screenshots of each tool's homepage.
// `pnpm share-images` retakes them, and these cards follow.
import seekingShot from '../../../../static/og-tool-seeking.jpg?enhanced';
import csiShot from '../../../../static/og-tool-csi.jpg?enhanced';
import rcosShot from '../../../../static/og-tool-rcos.jpg?enhanced';
import compassShot from '../../../../static/og-tool-compass.jpg?enhanced';

export interface ProjectLink {
	label: string;
	href: string;
	/** Opens the tool itself on another site. */
	external?: boolean;
}

export interface ProjectImage {
	/** A bundled asset, or a path under static/. */
	src: Picture | string;
	alt: string;
	/** `top` for screenshots, so the header of the tool shows. `top-left` for
	 *  wide homepage screenshots, so the tile shows the logo and the start of
	 *  the headline rather than the middle of a sentence. */
	position?: 'top' | 'top-left' | 'center';
}

export interface Project {
	name: string;
	/** Small pill after the name, e.g. "Coming soon". */
	badge?: string;
	/** Spelled-out name, shown before the description. */
	fullName?: string;
	description: string;
	/** What it takes to use it. */
	access?: string;
	links: ProjectLink[];
	/** Without one, the row shows an honest "screenshot to come" tile. */
	image?: ProjectImage | null;
}

export interface Purpose {
	id: string;
	number: number;
	word: string;
	headline: string;
	problem: string;
	projects: Project[];
	/** A closing line under the projects. */
	note?: string;
}

export const intro = {
	kicker: 'The ecosystem',
	headline: 'What we build, and what each part is for',
	lead: 'Our purpose is to make regenerative communities accessible, resilient, replicable and ordinary. A community can fall short on any of those four, so each project works on at least one of them.',
	free: 'All of them are free today, and each one works on its own.'
};

export const startPoints: { who: string; label: string; href: string }[] = [
	{ who: 'Looking for a community to join', label: 'Seeking.Community', href: '/seeking' },
	{ who: 'Starting a new one', label: 'CSI, then RCOS', href: '/csi' },
	{
		who: 'Already living in one',
		label: 'The free community check',
		href: '/community-resilience-assessment'
	}
];

export const purposes: Purpose[] = [
	{
		id: 'accessible',
		number: 1,
		word: 'Accessible',
		headline: 'Easier to find and join',
		problem:
			"Most people who want this life don't know where to look, or where they could start one.",
		projects: [
			{
				name: 'Seeking.Community',
				description:
					'For people who want to join a community that already exists. You answer ten questions about where you want to land, a person checks every match, and the matches come back within 24 hours.',
				access: 'Free. Answer ten questions and we email you your matches.',
				links: [
					{ label: 'About Seeking', href: '/seeking' },
					{ label: 'Open Seeking.Community', href: 'https://seeking.community', external: true }
				],
				image: {
					src: seekingShot,
					alt: 'The Seeking.Community homepage, with a photo of friends running across a desert at sunset',
					position: 'top-left'
				}
			},
			{
				name: 'CSI (Community Suitability Index)',
				description:
					'For founders choosing where to start. A map that rates places on the law, the land, the water and how welcome a new community would be, and says where its data is thin.',
				access: 'Free. No sign-up.',
				links: [
					{ label: 'About CSI', href: '/csi' },
					{ label: 'Open CSI', href: 'https://csi.ecohubs.community', external: true }
				],
				image: {
					src: csiShot,
					alt: 'The CSI homepage, with a search field above a map of scored regions',
					position: 'top-left'
				}
			},
			{
				name: 'Learning Hub',
				description:
					'Guides, lessons, comparisons and a glossary on how intentional communities work: governance, money, land, conflict and daily life.',
				access: 'Free. No sign-up.',
				links: [{ label: 'Open the Learning Hub', href: '/learn' }]
			}
		]
	},
	{
		id: 'resilient',
		number: 2,
		word: 'Resilient',
		headline: 'Built to last',
		problem:
			'When communities fail, it is usually over money, decisions and conflicts nobody raised early enough.',
		projects: [
			{
				name: 'RCOS Standard',
				description:
					'An open standard for the agreements communities usually leave unsaid: how people join and leave, who decides what, how a conflict gets repaired. Seven core layers, each with templates a community can adapt.',
				access: 'Free. Open-Source. No sign-up.',
				links: [
					{ label: 'About RCOS', href: '/rcos' },
					{ label: 'Read the Standard', href: 'https://rcos.ecohubs.community', external: true },
					{
						label: 'See it in use: our own specs',
						href: 'https://specs.ecohubs.community',
						external: true
					}
				],
				image: {
					src: rcosShot,
					alt: 'The RCOS Standard homepage, with an illustrated intro video of a group talking in a circle',
					position: 'top-left'
				}
			},
			{
				name: 'RCOS, step by step',
				description:
					'A free online workshop series in eight parts. Each session works through one layer of the Standard.',
				access: 'Free. Register per session. Watch the recordings.',
				links: [{ label: 'See the sessions', href: '/events/rcos-step-by-step' }],
				image: {
					src: writingTheRules,
					alt: 'Illustration of a group sitting around a printed plan, talking it through',
					position: 'center'
				}
			},
			{
				name: 'RCOS Compass',
				description:
					'Helps a group work through RCOS together, discuss each part and record what it decided.',
				access: 'Free while in pilot. Ask for access.',
				links: [
					{ label: 'About RCOS Compass', href: '/compass' },
					{ label: 'Ask for pilot access', href: '/contact?topic=compass' }
				],
				image: {
					src: compassShot,
					alt: 'The RCOS Compass homepage, headed "Find your way to agreements everyone can live with"',
					position: 'top-left'
				}
			},
			{
				name: 'VoteCast',
				description:
					'Records what a group decided and how. Six voting methods, from a simple poll to consent, with a record every member can see.',
				access: 'Free. Sign up with an email address.',
				links: [
					{ label: 'About VoteCast', href: '/votecast' },
					{ label: 'Open VoteCast', href: 'https://votecast.ecohubs.community', external: true }
				],
				image: {
					src: '/votecast/screen-proposal.png',
					alt: 'A consent vote in VoteCast, with the choices agree, stand aside and object',
					position: 'top'
				}
			}
		]
	},
	{
		id: 'replicable',
		number: 3,
		word: 'Replicable',
		headline: 'Easier to copy',
		problem:
			'Each new community starts close to zero and works out again what others already learned.',
		projects: [
			{
				name: 'RSDS',
				badge: 'Coming soon',
				fullName: 'Regenerative Settlement Design Standard',
				description:
					'An open standard for designing the place a community lives in: the site, the layout, the buildings, water, food, energy and the economy that keeps it going. It says what a settlement has to achieve and leaves the method to local climate, soil and law.',
				// No link until it launches, and no tile either.
				links: [],
				image: null
			}
		],
		note: 'Every community that uses the Standard sends back what worked, so the next one starts further along. RSDS will do for the place what RCOS does for the agreements.'
	},
	{
		id: 'ordinary',
		number: 4,
		word: 'Ordinary',
		headline: 'Seen working',
		problem:
			'Few people have seen this way of life up close, so it still sounds like an experiment.',
		projects: [
			{
				name: 'Fruit Haven pilot',
				description:
					'A food forest and ecovillage in the Ecuadorian Amazon, applying RCOS since March 2026. What its members learn goes back into the Standard.',
				links: [{ label: 'See the pilot', href: '/rcos#pilot' }],
				image: {
					src: fruitHavenTeam,
					alt: 'The Fruit Haven team on their building site, arms raised',
					position: 'center'
				}
			},
			{
				name: 'Events',
				description:
					'Online workshops and in-person gatherings where people meet and try the tools together.',
				links: [{ label: "See what's coming", href: '/events' }],
				image: {
					src: askingTheQuestion,
					alt: 'Illustration of a workshop group sitting in a circle outdoors',
					position: 'center'
				}
			},
			{
				name: 'Stories and the blog',
				description: 'How our members came to this life, and what we are working on now.',
				links: [
					{ label: 'Read the stories', href: '/about#stories' },
					{ label: 'Read the blog', href: '/blog' }
				],
				image: {
					src: luisaGarden,
					alt: 'Luisa tending a raised garden bed',
					position: 'center'
				}
			}
		]
	}
];

export interface WholeProject {
	name: string;
	/** Matches the line style in the diagram above the cards. */
	line: 'solid' | 'dashed';
	description: string;
	caption: string;
	/** An SVG drawn to the illustration guide. Without one, an honest placeholder. */
	illustration?: { src: string; alt: string };
	links: ProjectLink[];
}

export const allFour: { headline: string; projects: WholeProject[] } = {
	headline: 'Two projects work on all four',
	projects: [
		{
			name: 'EcoHub One',
			line: 'solid',
			description:
				'A community we are starting with people who want to found one together. It is also the first run of a founding process we want to repeat, and each run shows us what to change so the next group of founders starts further along. Before anything is built, the founding group prepares in governance, building, business and purpose. Joining the waitlist is free and commits you to nothing.',
			caption: "Illustration. EcoHub One doesn't exist yet.",
			illustration: {
				src: ecohubOneArt,
				alt: 'Illustration of a terraced hill with houses, garden beds and trees on its levels'
			},
			links: [{ label: 'About EcoHub One', href: '/ecohub-one' }]
		},
		{
			name: 'EcoHubs Network',
			line: 'dashed',
			description:
				'A network of communities that already exist, helping each other and feeding what they learn back into the tools. It is part of our vision. Get in touch if your community wants to help shape it.',
			caption: "Illustration. The network doesn't exist yet.",
			illustration: {
				src: networkArt,
				alt: 'Illustration of three small communities on their hills, joined by dashed paths, with two empty places marked out for more'
			},
			links: [
				{ label: 'About the network', href: '/network' },
				{ label: 'Talk to us', href: '/contact' }
			]
		}
	]
};

export const communityCheck = {
	kicker: 'Free, for existing communities',
	headline: 'Already part of a community?',
	body: 'A few quick questions show how much of what holds your community together is written down. If you want, a person from our team then reviews your answers for free, names your biggest gaps and suggests the parts of RCOS that would close them.',
	cta: { label: 'Start the quiz', href: '/community-resilience-assessment' }
};

export const closing = [
	{
		title: 'For organizations',
		body: "If your organization works on any of this, we'd like to hear from you. Partners help us test the tools, fund pilots and share what they learn. We also welcome grants and donations, which keep the tools free for the communities that use them.",
		cta: { label: 'Get in touch', href: '/contact' },
		primary: false
	},
	{
		title: 'For people',
		body: 'Gather, connect and share what you learn with others who want this life. Joining the Online Community is free. You fill in a short application first, so we can both see whether we want the same things.',
		cta: { label: 'Join the Online Community', href: '/membership' },
		primary: true
	}
];
