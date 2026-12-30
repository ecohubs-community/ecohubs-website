// Community Ritual Building: a single online workshop, run in place of the
// weekly Sunday meeting. Read by its landing page, its entry
// on /events and the teaser in the homepage hero.
//
// `videoId` is the recording on YouTube. While it is set, the landing page and
// /events link to the recording once the workshop is over.

import type { EventDates } from './events';

const dates: EventDates = {
	startsAt: new Date('2026-12-27T15:00:00Z'),
	endsAt: new Date('2026-12-27T16:30:00Z')
};

export const ritualWorkshop = {
	...dates,
	name: 'Community Ritual Building',
	subtitle: 'A toolbox',
	path: '/events/community-ritual-building',
	lumaUrl: 'https://luma.com/54ywicaf',
	dates: '27 Dec 2026',
	shortDay: 'Sunday, 27 December',
	day: 'Sunday, 27 December 2026',
	time: '15:00 UTC',
	timeZones: '10:00 in Ecuador, 16:00 in Germany',
	length: '90 minutes',
	place: 'Online',
	price: 'Free',
	/** YouTube id of the recording (the part after `v=`). */
	videoId: 'gn5vHKoAlc4' as string | undefined,
	recordingLength: '49 minutes'
} as const;
