import { getAllPosts } from '$lib/server/blog';

/** How many posts the "Happening now" list shows. */
const POST_COUNT = 3;

/**
 * Ghost is a nice-to-have here, not a dependency: if it is slow or down, the
 * page renders without the blog list rather than waiting on it.
 */
const GHOST_TIMEOUT_MS = 3000;

// Formatted on the server so the browser hydrates the same string.
const POST_DATE = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC'
});

interface HomePost {
	slug: string;
	title: string;
	date: string;
	image?: string;
	readingTime?: number;
}

async function latestPosts(count: number): Promise<HomePost[]> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const timeout = new Promise<null>((resolve) => {
		timer = setTimeout(() => resolve(null), GHOST_TIMEOUT_MS);
	});
	try {
		const posts = await Promise.race([getAllPosts(), timeout]);
		if (!posts) return [];
		return posts.slice(0, count).map((post) => ({
			slug: post.slug,
			title: post.title,
			// One bad date blanks that line, not the whole list.
			date: Number.isNaN(Date.parse(post.date)) ? '' : POST_DATE.format(new Date(post.date)),
			image: post.image,
			readingTime: post.readingTime
		}));
	} catch (error) {
		console.error('Homepage: could not load the latest posts', error);
		return [];
	} finally {
		clearTimeout(timer);
	}
}

export async function load({ setHeaders }) {
	// Vercel's edge keeps the page for an hour. Browsers must not cache it
	// themselves: Vercel strips `s-maxage` before the response leaves the edge,
	// so a browser `max-age` would add its own window on top, and a deploy
	// can't purge it.
	setHeaders({
		'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=600'
	});

	// The next-event line and card follow the workshop's dates. The page is
	// cached for an hour, so they start from the render time (to hydrate the
	// same markup) and move to the reader's clock on mount.
	return { renderedAt: Date.now(), posts: await latestPosts(POST_COUNT) };
}
