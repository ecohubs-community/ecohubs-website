// /organization: the EcoHubs Organization page. Copy comes from the
// "Organization" tab of the restructure copy doc (draft 2, decided 8 December 2026).

import StefanPhoto from '$lib/assets/rcos-workshop/stefan-headshot.webp?enhanced';
import LuisaPhoto from '$lib/assets/luisa.webp?enhanced';
import { DISCORD_URL } from '$lib/config/social';

// One source for the ecohubsOS address, shared with the nav's Member login.
export { MEMBER_LOGIN_URL as ECOHUBS_OS_URL } from '$lib/components/nav-data';
export { DISCORD_URL };

/**
 * The Stewards today. A new Steward is one more entry here.
 * `place` and `role` are shown in a mono caption, uppercased by CSS.
 */
export const stewards = [
	{
		name: 'Stefan',
		place: 'Ecuador',
		role: 'Initiator and Steward',
		photo: StefanPhoto,
		alt: 'Stefan, smiling, outdoors',
		position: 'center 30%'
	},
	{
		name: 'Luisa',
		place: 'Italy',
		role: 'Steward',
		photo: LuisaPhoto,
		alt: 'Luisa, smiling, in front of a tree',
		position: 'center 25%'
	}
];

/**
 * What stewarding asks. "Regular time" keeps the draft wording ("an amount you
 * agree with the other Stewards") until the expected contribution is defined.
 */
export const asks = [
	{
		icon: 'tabler:clock',
		title: 'Regular time',
		body: 'Time for your area every week, in an amount you agree with the other Stewards before you start.'
	},
	{
		icon: 'tabler:message',
		title: 'Staying in reach',
		body: 'Answer the other Stewards in good time, so the work keeps moving.'
	},
	{
		icon: 'tabler:calendar-event',
		title: 'The weekly call',
		body: "Join the Stewards' weekly call, where the work is planned."
	}
];

export const gives = [
	{
		icon: 'tabler:plant-2',
		title: 'An area of your own',
		body: 'You look after one part of the work and decide with the other Stewards how it gets done.'
	},
	{
		icon: 'tabler:layout-columns',
		title: 'A say in the plan',
		body: 'You plan the work with the other Stewards, on the weekly call and on the task board.'
	},
	{
		icon: 'tabler:file-text',
		title: 'A record of your work',
		body: 'XP and ECO record what you do in ecohubsOS, as they do for every member.'
	}
];

/** The areas the Stewards look after today. */
export const areas = [
	'Hosting calls and workshops',
	'Writing: blog posts, member stories, the newsletter',
	'Social media',
	'Shaping the RCOS Standard',
	'Designing and building the tools',
	'Funding applications',
	'Partnerships, networking and events',
	'Trying RCOS in a community you belong to'
];

/**
 * How to become a Steward. Step 2's body is written in the page markup,
 * because it links the contact form and Discord.
 */
export const steps = [
	{
		n: 1,
		label: 'The way in',
		title: 'Join the Online Community',
		body: "Every Steward is a member first, because the application is where we check that we want the same things. If you aren't a member yet, start there."
	},
	{
		n: 2,
		label: 'A message',
		title: 'Talk to a Steward',
		body: null
	},
	{
		n: 3,
		label: 'A call',
		title: 'The Stewards decide',
		body: "The Stewards talk it over and let you know. We look at whether the area needs someone now and whether your time fits what it takes. If it's a yes, you get a call to go through the work, and we set up your access to the task board and the tools."
	}
];
