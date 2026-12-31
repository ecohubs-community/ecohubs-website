/**
 * Organizations EcoHubs works with, shown on the homepage strip and on /about.
 * One list, so adding a partner is one edit. `square` marks a logo that needs
 * the taller box on /about. `wordmark` marks a logo that already spells out the
 * name, so the name isn't printed next to it a second time.
 */
export interface Partner {
	name: string;
	href: string;
	logo: string;
	square?: boolean;
	wordmark?: boolean;
}

/** The section heading, the same on both pages. */
export const partnersHeading = 'Part of our network';

export const partners: Partner[] = [
	{
		name: 'Heart of Ecovillages',
		href: 'https://www.heartofecovillages.org/',
		logo: '/partners/heart-of-ecovillages.webp'
	},
	{
		name: 'Regenera',
		href: 'https://regenera.community/',
		logo: '/partners/regenera.webp',
		square: true
	},
	{
		name: 'The Gathering',
		href: 'https://the-gathering.earth/',
		logo: '/partners/the-gathering.svg',
		square: true
	},
	{
		name: 'Village Portal',
		href: 'https://villageportal.co/',
		logo: '/partners/village-portal.svg',
		wordmark: true
	}
];
