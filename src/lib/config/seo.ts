// SEO Configuration for EcoHubs.community
// Centralized configuration for all SEO-related constants

export const SEO_CONFIG = {
	siteName: 'EcoHubs.community',
	siteUrl: 'https://ecohubs.community',
	defaultTitle: 'EcoHubs.community - Building Regenerative Communities',
	defaultDescription:
		"Join EcoHubs.community in co-creating the world's first open-source standard for regenerative communities. Be part of the first 150.",
	defaultOgImage: '/og-default.jpg',
	themeColor: '#4a7c2a',
	locale: 'en_US',
	twitterHandle: '@ecohubs',

	// Organization details for schema.org
	organization: {
		name: 'EcoHubs.community',
		legalName: 'EcoHubs Community',
		foundingDate: '2025',
		founders: [
			{
				name: 'Stefan Lessle',
				jobTitle: 'Founder & Software Engineer',
				url: 'https://ecohubs.community'
			}
		],
		address: {
			addressCountry: 'EC' // Ecuador
		},
		socialProfiles: [
			'https://github.com/ecohubs-community',
			'https://mastodon.social/@ecohubs',
			'https://farcaster.xyz/ecohubs',
			'https://discord.gg/Xnh7247Nq3',
			'https://facebook.com/ecohubscommunity',
			'https://x.com/eco_hubs',
			'https://www.youtube.com/@ecohubs',
			'https://www.linkedin.com/company/ecohubs/'
		]
	},

	// Page-specific metadata
	pages: {
		home: {
			title: 'EcoHubs.community - A Regenerative Future Designed Together',
			description:
				"Join EcoHubs.community in co-creating the world's first open-source standard for regenerative communities. Be part of the first 150.",
			ogImage: '/og-home.jpg'
		},
		vision: {
			title: 'Our vision: regenerative living as an ordinary choice',
			description:
				'Why EcoHubs wants living in a regenerative community to become an ordinary choice, why it is still rare, and what would change that.',
			// og-vision.jpg still shows the old headline; back to it once it is remade.
			ogImage: '/og-default.jpg'
		},
		rcos: {
			title: 'The RCOS Standard - EcoHubs.community',
			description:
				'Explore the open-source standard for building regenerative communities. A living knowledge system designed for replication and adaptation.',
			// A screenshot of the tool's own site, taken by `pnpm share-images`.
			ogImage: '/og-tool-rcos.jpg'
		},
		csi: {
			title: 'Community Suitability Index (CSI) | EcoHubs',
			description:
				'A free, open map rating 3,309 regions for starting a community on the law, the land, the water and the welcome. Every number traces to a public dataset.',
			// A screenshot of the tool's own site, taken by `pnpm share-images`.
			ogImage: '/og-tool-csi.jpg'
		},
		votecast: {
			title: 'VoteCast: six ways for a community to decide | EcoHubs',
			description:
				'Record what your community decided and the rules it was decided under. Six voting methods, from a simple poll to consent. One person, one vote. Free.',
			// A screenshot of the tool's own site, taken by `pnpm share-images`.
			ogImage: '/og-tool-votecast.jpg'
		},
		seeking: {
			title: 'Seeking.Community: find a community that fits | EcoHubs',
			description:
				"You don't have to start a community to live in one. Write where you want to land, and honest matches, each checked by a person, come back within 24 hours.",
			// A screenshot of the tool's own site, taken by `pnpm share-images`.
			ogImage: '/og-tool-seeking.jpg'
		},
		compass: {
			title: 'RCOS Compass: write down how your community decides | EcoHubs',
			description:
				'Work through the RCOS Standard together, decide by consent and keep a record of every decision. Export your rulebook any time. Free during the pilot.',
			// A screenshot of the tool's own site, taken by `pnpm share-images`.
			ogImage: '/og-tool-compass.jpg'
		},
		membership: {
			title: 'Join the EcoHubs Online Community',
			description:
				'A free online community for people starting, looking for or living in a regenerative community. Apply in about 20 minutes; the members decide.',
			// og-membership.jpg shows the old page; back to it once it is remade.
			ogImage: '/og-default.jpg'
		},
		join: {
			title: 'Apply - EcoHubs.community',
			description:
				'Fill out the application form to join EcoHubs.community and be part of the first 150 pioneers building regenerative communities.',
			ogImage: '/og-join.jpg'
		},
		contact: {
			title: 'Contact - EcoHubs.community',
			description:
				'Get in touch with EcoHubs.community. We would love to hear from you about regenerative community building.',
			ogImage: '/og-contact.jpg'
		},
		blog: {
			title: 'Blog - EcoHubs.community',
			description:
				'Insights, updates, and stories about regenerative community building, DAO governance, and sustainable living.',
			ogImage: '/og-blog.jpg'
		},
		privacy: {
			title: 'Privacy Policy - EcoHubs.community',
			description:
				'Our privacy policy explains how we collect, use, and protect your personal data in compliance with Ecuador LOPDP.',
			ogImage: '/og-default.jpg'
		},
		terms: {
			title: 'Terms of Service - EcoHubs.community',
			description: 'Terms and conditions for using EcoHubs.community services and platform.',
			ogImage: '/og-default.jpg'
		},
		faq: {
			title: 'EcoHubs FAQ: the questions people ask us',
			description:
				'Answers to what people ask about EcoHubs: what it is, finding or starting a community, joining the Online Community, and how it is funded.',
			// og-faq.jpg shows the old page; back to it once it is remade.
			ogImage: '/og-default.jpg'
		},
		communityResilienceAssessment: {
			title: 'Community Resilience Assessment — Free 5-Min Quiz | EcoHubs',
			description:
				'A free 5-minute community resilience assessment for intentional communities: ten questions, then a human-written report mapping your gaps.',
			ogImage: '/og-resilience-assessment.jpg'
		}
	}
} as const;

// Navigation structure for breadcrumbs
export const SITE_NAVIGATION = {
	home: { name: 'Home', path: '/' },
	vision: { name: 'Vision', path: '/vision', parent: 'home' },
	ecosystem: { name: 'Ecosystem', path: '/ecosystem', parent: 'home' },
	rcos: { name: 'RCOS Standard', path: '/rcos', parent: 'ecosystem' },
	csi: { name: 'CSI', path: '/csi', parent: 'ecosystem' },
	votecast: { name: 'VoteCast', path: '/votecast', parent: 'ecosystem' },
	seeking: { name: 'Seeking.Community', path: '/seeking', parent: 'ecosystem' },
	compass: { name: 'RCOS Compass', path: '/compass', parent: 'ecosystem' },
	membership: { name: 'Membership', path: '/membership', parent: 'home' },
	join: { name: 'Apply', path: '/join', parent: 'membership' },
	contact: { name: 'Contact', path: '/contact', parent: 'home' },
	blog: { name: 'Blog', path: '/blog', parent: 'home' },
	faq: { name: 'FAQ', path: '/faq', parent: 'home' },
	privacy: { name: 'Privacy', path: '/privacy', parent: 'home' },
	terms: { name: 'Terms', path: '/terms', parent: 'home' }
} as const;

// Helper function to generate breadcrumbs for a page
export function generateBreadcrumbs(
	pageKey: keyof typeof SITE_NAVIGATION
): Array<{ name: string; url: string }> {
	const breadcrumbs: Array<{ name: string; url: string }> = [];
	let currentKey: keyof typeof SITE_NAVIGATION | undefined = pageKey;

	while (currentKey) {
		const node: (typeof SITE_NAVIGATION)[keyof typeof SITE_NAVIGATION] =
			SITE_NAVIGATION[currentKey];
		breadcrumbs.unshift({
			name: node.name,
			url: `${SEO_CONFIG.siteUrl}${node.path}`
		});
		currentKey = 'parent' in node ? (node.parent as keyof typeof SITE_NAVIGATION) : undefined;
	}

	return breadcrumbs;
}

// Type exports for use in components
export type PageKey = keyof typeof SEO_CONFIG.pages;
export type NavKey = keyof typeof SITE_NAVIGATION;
