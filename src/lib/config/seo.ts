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

	// Titles and descriptions for the pages that read theirs from here. Every
	// other page sets them in its own <SEO>, so an entry here would only drift.
	pages: {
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
		communityResilienceAssessment: {
			title: 'Community Resilience Assessment: free 10-question quiz | EcoHubs',
			description:
				"Ten questions on whether your community's key agreements are written down, then a report a person writes from your own documents. Free, about five minutes.",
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
export type NavKey = keyof typeof SITE_NAVIGATION;
