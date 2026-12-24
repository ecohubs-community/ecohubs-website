// Copy for /events/community-ritual-building. Date, time and sign-up link live
// in $lib/config/ritual-workshop, because /events reads them too.

import { ritualWorkshop as workshop } from '$lib/config/ritual-workshop';

/** The five steps, in the order the workshop takes them. */
export const steps: { title: string; body: string }[] = [
	{ title: 'Intention', body: 'What should people feel, and why does your community need it?' },
	{ title: 'Story', body: 'The story that gives the ritual its meaning.' },
	{ title: 'People', body: 'Who takes part, and who holds the space.' },
	{ title: 'Event and symbol', body: 'What happens, and the object or gesture people remember.' },
	{ title: 'Practice', body: 'When you do it, and how often it comes back.' }
];

export const forWho: string[] = [
	'You live in a community, or you are starting one.',
	'You are part of any group that meets, such as a garden, a team or a circle of friends.',
	'You want a ritual for yourself. That works too, although we focus on communities.'
];

export const practical: { label: string; body: string }[] = [
	{ label: 'When', body: `${workshop.day}, ${workshop.time}. That is ${workshop.timeZones}.` },
	{ label: 'Length', body: `${workshop.length}, with time to build your ritual during the call.` },
	{ label: 'Where', body: 'Online. You register on Luma.' },
	{ label: 'Cost', body: 'Free.' },
	{ label: 'Group size', body: 'We plan for a small group of about 15 people.' },
	{ label: 'Bring', body: 'Something to write with. Sharing your ritual at the end is optional.' }
];
