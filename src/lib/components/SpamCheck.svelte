<script lang="ts" module>
	/** Thrown by `getToken()`; the message is written for the visitor. */
	export class SpamCheckError extends Error {}
</script>

<script lang="ts">
	import { onDestroy } from 'svelte';
	import { Turnstile } from 'svelte-turnstile';
	import { PUBLIC_TURNSTILE_SITE_KEY } from '$env/static/public';

	/**
	 * Cloudflare Turnstile for the signup forms. Place it inside the form, call
	 * `prepare()` when the visitor starts using it, and send the result of
	 * `await getToken()` as `turnstileToken`.
	 *
	 * Nothing loads from Cloudflare before `prepare()`: the footer form is on
	 * every page, and most visitors never touch it. The widget stays invisible
	 * unless Cloudflare wants a click. A token works once, so each `getToken()`
	 * uses it up and the next attempt starts over.
	 */
	interface Props {
		theme?: 'light' | 'dark';
	}

	let { theme = 'light' }: Props = $props();

	const SITE_KEY = PUBLIC_TURNSTILE_SITE_KEY || undefined;
	const TIMEOUT_MS = 15_000;
	const FAILED =
		'The spam check did not load. Please try again, or turn off your ad blocker for this page.';

	let active = $state(false);
	let interactive = $state(false);
	let token: string | null = null;
	let waiting: { resolve: (token: string) => void; reject: (error: Error) => void } | null = null;
	let timer: ReturnType<typeof setTimeout> | undefined;

	export function prepare(): void {
		if (SITE_KEY) active = true;
	}

	/** Resolves to undefined when no site key is configured (local dev, CI). */
	export async function getToken(): Promise<string | undefined> {
		if (!SITE_KEY) return undefined;
		if (token) {
			const ready = token;
			reset();
			return ready;
		}
		active = true;
		return new Promise<string>((resolve, reject) => {
			waiting = { resolve, reject };
			// No limit while the visitor is being asked to click.
			if (!interactive) timer = setTimeout(fail, TIMEOUT_MS);
		});
	}

	function reset() {
		clearTimeout(timer);
		active = false;
		interactive = false;
		token = null;
		waiting = null;
	}

	function onToken(value: string) {
		if (!waiting) {
			token = value;
			return;
		}
		const { resolve } = waiting;
		reset();
		resolve(value);
	}

	function fail() {
		const reject = waiting?.reject;
		reset();
		reject?.(new SpamCheckError(FAILED));
	}

	onDestroy(fail);
</script>

{#if active && SITE_KEY}
	<div class:mt-3={interactive}>
		<Turnstile
			siteKey={SITE_KEY}
			{theme}
			appearance="interaction-only"
			on:turnstile-callback={(e) => onToken(e.detail.token)}
			on:turnstile-expired={() => (token = null)}
			on:turnstile-error={fail}
			on:turnstile-timeout={fail}
			on:before-interactive={() => {
				interactive = true;
				clearTimeout(timer);
			}}
		/>
	</div>
{/if}
