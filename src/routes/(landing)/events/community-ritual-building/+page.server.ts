import { eventPhase, parsePhase } from '$lib/config/events';
import { ritualWorkshop } from '$lib/config/ritual-workshop';

// Not prerendered: the page stops inviting people once the workshop is over,
// and a prerendered file would keep the sign-up button until the next deploy.
export function load({ url, setHeaders }) {
	setHeaders({
		'cache-control': 'public, max-age=300, s-maxage=900, stale-while-revalidate=900'
	});

	const preview = parsePhase(url.searchParams.get('phase'));
	return {
		phase: preview ?? eventPhase(ritualWorkshop),
		preview: preview !== null
	};
}
