<script lang="ts">
	import { startPoints } from '$lib/config/start-points';

	/**
	 * "Not sure where to start?": one first step per situation, from
	 * `config/start-points.ts`.
	 *
	 * - `section` (default): a whole section with its own heading, placed above
	 *   the closing section of the long pages (/vision, /about, /network, /rcos).
	 * - `cards`: the cards alone, for a page that already has the heading
	 *   (the homepage's "Start where it fits you").
	 * - `list`: compact rows, for the panel in the /ecosystem hero.
	 *
	 * No scroll-animation attributes on purpose: the FOUC guard would hide them
	 * on any page that does not run the animations.
	 */
	interface Props {
		variant?: 'section' | 'cards' | 'list';
	}

	let { variant = 'section' }: Props = $props();

	const TERTIARY =
		'text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark border-b pb-0.5 font-medium transition-colors';
</script>

{#snippet cards()}
	<ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
		{#each startPoints as start (start.href)}
			<li class="flex">
				<a
					href={start.href}
					class="group hover:border-ecohubs-primary/50 flex w-full flex-col gap-2 rounded-2xl border border-stone-200/80 bg-white px-5 py-4 transition-colors"
				>
					<span class="text-[15px] leading-snug text-stone-600">{start.who}</span>
					<span
						class="text-ecohubs-deep mt-auto font-serif text-xl leading-snug [overflow-wrap:anywhere]"
					>
						{start.label}
						<span
							aria-hidden="true"
							class="text-ecohubs-primary inline-block transition-transform group-hover:translate-x-0.5"
							>→</span
						>
					</span>
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

{#if variant === 'list'}
	<ul>
		{#each startPoints as start (start.href)}
			<li
				class="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-stone-200 py-2.5 text-[15px]"
			>
				<span class="text-stone-700">{start.who}</span>
				<a href={start.href} class={TERTIARY}>{start.label} →</a>
			</li>
		{/each}
	</ul>
{:else if variant === 'cards'}
	{@render cards()}
{:else}
	<section class="border-t border-stone-200 py-16 md:py-20">
		<div class="mx-auto max-w-7xl px-6 lg:px-8">
			<h2 class="text-ecohubs-deep font-serif text-3xl leading-tight md:text-4xl">
				Not sure where to start?
			</h2>
			<p class="mt-3 mb-8 max-w-2xl text-[17px] leading-relaxed text-stone-700">
				Pick the line closest to where you are now.
			</p>
			{@render cards()}
		</div>
	</section>
{/if}
