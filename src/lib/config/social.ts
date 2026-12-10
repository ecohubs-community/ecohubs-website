/**
 * The social profiles EcoHubs links to. One list for the footer, /welcome,
 * /links and the confirmation emails, so they can't drift apart.
 *
 * Icons are the monochrome set in /static/social-icons.
 */
export type SocialLink = { label: string; href: string; icon: string };

export const DISCORD_URL = 'https://discord.gg/Xnh7247Nq3';

/** Shown everywhere, in this order. */
export const SOCIAL_LINKS: SocialLink[] = [
	{ label: 'Discord', href: DISCORD_URL, icon: '/social-icons/discord.svg' },
	{ label: 'YouTube', href: 'https://www.youtube.com/@ecohubs', icon: '/social-icons/youtube.svg' },
	{
		label: 'Instagram',
		href: 'https://www.instagram.com/ecohubs_community/',
		icon: '/social-icons/instagram.svg'
	},
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/company/ecohubs/',
		icon: '/social-icons/linkedin.svg'
	},
	{
		label: 'GitHub',
		href: 'https://github.com/ecohubs-community',
		icon: '/social-icons/github.svg'
	}
];

/**
 * Profiles that still exist but are not linked while we post too little there
 * (December 2026). To bring one back, move it into SOCIAL_LINKS.
 *
 * Mastodon's profile verification does not depend on this list: src/app.html
 * carries <link rel="me"> for it on every page.
 */
export const PAUSED_SOCIAL_LINKS: SocialLink[] = [
	{
		label: 'Mastodon',
		href: 'https://mastodon.social/@ecohubs',
		icon: '/social-icons/mastodon.svg'
	},
	{
		label: 'Farcaster',
		href: 'https://farcaster.xyz/ecohubs',
		icon: '/social-icons/farcaster.svg'
	},
	{ label: 'X', href: 'https://x.com/eco_hubs', icon: '/social-icons/x.svg' }
];
