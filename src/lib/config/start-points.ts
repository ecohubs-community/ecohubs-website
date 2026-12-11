/**
 * "Not sure where to start?": one first step for each situation a visitor
 * arrives in. One list, read by `StartHere.svelte` on the homepage,
 * /ecosystem, /vision, /about, /network and /rcos, so a new entry point is
 * one edit.
 *
 * Sorted by where the visitor is now, not by whether they are a person or a
 * community: someone starting a community alone needs CSI, not Seeking.
 */
export interface StartPoint {
	/** The visitor's situation, as they would say it. */
	who: string;
	/** The first step: a project name or an action. */
	label: string;
	href: string;
}

export const startPoints: StartPoint[] = [
	{ who: 'Looking for a community to join', label: 'Seeking.Community', href: '/seeking' },
	{ who: 'Starting a new one', label: 'CSI, then the RCOS Standard', href: '/csi' },
	{
		who: 'Already living in one',
		label: 'The free community check',
		href: '/community-resilience-assessment'
	},
	{ who: 'Wanting to help build EcoHubs', label: 'The Online Community', href: '/membership' },
	{ who: 'Here for an organization or a funder', label: 'Talk to us', href: '/contact' }
];
