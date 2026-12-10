/**
 * Link lists for the Navbar and Footer, kept apart from the markup so the
 * menus and columns can be read (and changed) in one place.
 *
 * Every internal href here is crawled when the site is prerendered, so a link
 * to a route that does not exist yet fails the build. /network and /compass
 * are Release 3: EcoHubs Network points at /vision and RCOS Compass at its
 * own subdomain until then.
 */

export type NavLink = {
	label: string;
	href: string;
	/** One line under the title in the dropdowns and the phone menu. */
	description?: string;
	external?: boolean;
};

export type NavMenu = {
	/** Used for element ids. */
	key: string;
	label: string;
	items: NavLink[];
	/** Path prefixes that make this item the current section. */
	activePaths: string[];
};

export type NavEntry =
	| ({ kind: 'link' } & NavLink & { activePaths: string[] })
	| ({ kind: 'menu' } & NavMenu);

export const MEMBER_LOGIN_URL = 'https://os.ecohubs.community';
export const JOIN_HREF = '/membership';

export const NAV: NavEntry[] = [
	{
		kind: 'link',
		label: 'Ecosystem',
		href: '/ecosystem',
		// The Ecosystem page, every tool page, the Learning Hub and EcoHub One.
		activePaths: [
			'/ecosystem',
			'/rcos',
			'/csi',
			'/votecast',
			'/seeking',
			'/compass',
			'/learn',
			'/ecohub-one'
		]
	},
	{ kind: 'link', label: 'Vision', href: '/vision', activePaths: ['/vision'] },
	{
		kind: 'menu',
		key: 'community',
		label: 'Community',
		activePaths: ['/membership', '/organization', '/events', '/join'],
		items: [
			{
				label: 'Online Community',
				href: '/membership',
				description: 'Meet people who want this life'
			},
			{
				label: 'EcoHubs Organization',
				href: '/organization',
				description: 'The people who run EcoHubs'
			},
			{ label: 'Events', href: '/events', description: 'Workshops and gatherings' }
		]
	},
	{
		kind: 'menu',
		key: 'about',
		label: 'About',
		activePaths: ['/about', '/blog', '/contact'],
		items: [
			{ label: 'About EcoHubs', href: '/about', description: 'The story and the people' },
			{ label: 'Blog', href: '/blog', description: 'What we are thinking and doing' },
			{
				label: 'Manifesto',
				href: '/about/manifesto',
				description: 'The vision in full, to read or download'
			},
			{ label: 'Contact', href: '/contact', description: 'Write to us' }
		]
	}
];

/** True when `pathname` is `prefix` or sits below it (`/about` matches `/about/manifesto`). */
export function isUnder(pathname: string, prefix: string): boolean {
	return pathname === prefix || pathname.startsWith(prefix + '/');
}

export type FooterColumn = { title: string; links: NavLink[] };

export const FOOTER_COLUMNS: FooterColumn[] = [
	{
		title: 'Ecosystem',
		links: [
			{ label: 'Every project', href: '/ecosystem' },
			{ label: 'RCOS Standard', href: '/rcos' },
			{ label: 'RCOS Compass', href: 'https://compass.ecohubs.community', external: true },
			{ label: 'CSI', href: '/csi' },
			{ label: 'VoteCast', href: '/votecast' },
			{ label: 'Seeking.Community', href: '/seeking' },
			{ label: 'Learning Hub', href: '/learn' },
			{ label: 'EcoHub One', href: '/ecohub-one' },
			// /network arrives in Release 3.
			{ label: 'EcoHubs Network', href: '/vision' }
		]
	},
	{
		title: 'Take part',
		links: [
			{ label: 'Online Community', href: '/membership' },
			{ label: 'EcoHubs Organization', href: '/organization' },
			{ label: 'Events', href: '/events' },
			{ label: 'Free community check', href: '/community-resilience-assessment' }
		]
	},
	{
		title: 'About',
		links: [
			{ label: 'About EcoHubs', href: '/about' },
			{ label: 'Vision', href: '/vision' },
			{ label: 'Manifesto', href: '/about/manifesto' },
			{ label: 'Blog', href: '/blog' },
			{ label: 'RSS feed', href: '/feed.xml' }
		]
	},
	{
		title: 'Help',
		// "Cookie settings" is a button, appended in Footer.svelte.
		links: [
			{ label: 'FAQ', href: '/faq' },
			{ label: 'Contact', href: '/contact' },
			{ label: 'Privacy', href: '/privacy' },
			{ label: 'Terms', href: '/terms' }
		]
	}
];
