export async function load({ setHeaders }) {
	// Vercel's edge keeps the page for an hour. Browsers must not cache it
	// themselves: Vercel strips `s-maxage` before the response leaves the edge,
	// so a browser `max-age` would add its own window on top, and a deploy
	// can't purge it.
	setHeaders({
		'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=600'
	});

	// The Community Mycelium teaser counts down from this. The page is cached
	// for hours, so the component starts from the render time (to hydrate the
	// same markup) and moves to the reader's clock on mount.
	return { renderedAt: Date.now() };
}
