<script lang="ts">
	/**
	 * Root layout — wraps both the (web) and (landing) route groups.
	 *
	 * It boots Vercel Web Analytics once for the whole site, and keeps scroll
	 * reveals visible if the reader turns reduced motion off mid-visit.
	 * `injectAnalytics` is SSR/prerender-safe (it no-ops on the server and wires
	 * up SPA navigation tracking on the client), so it lives here rather than in
	 * each group layout. In dev it points at the development collector so local
	 * traffic never lands in production stats.
	 */
	import { onMount } from 'svelte';
	import { dev } from '$app/environment';
	import { injectAnalytics } from '@vercel/analytics/sveltekit';
	import { revealWhenReducedMotionTurnsOff } from '$lib/utils/scroll-animations';

	injectAnalytics({ mode: dev ? 'development' : 'production' });

	// One listener for every page: see the function's comment.
	onMount(revealWhenReducedMotionTurnsOff);

	let { children } = $props();
</script>

{@render children()}
