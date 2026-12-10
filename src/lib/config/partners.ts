/**
 * Organizations EcoHubs works with, shown on the homepage strip and on /about.
 * One list, so adding a partner is one edit. `square` marks a logo that needs
 * the taller box on /about.
 */
export interface Partner {
	name: string;
	href: string;
	logo: string;
	square?: boolean;
}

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
	}
];
