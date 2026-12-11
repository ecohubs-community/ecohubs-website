<script lang="ts">
	import type { Snippet } from 'svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';

	/**
	 * A tool page's questions: the heading and a link to the full FAQ on the
	 * left, the answers on the right. The answers are the ones `/faq` shows too.
	 * Used on `/seeking`, `/csi`, `/votecast` and `/compass`.
	 */
	interface Props {
		kicker?: string;
		/** Headline — a snippet so each page keeps its own italic emphasis. */
		headline: Snippet;
		items: { q: string; a: string }[];
		/** The tool's group on `/faq`, e.g. `/faq#tools-seeking`. */
		allHref: string;
		/** Optional extra links under "See all questions". */
		links?: Snippet;
	}

	let { kicker = 'Questions', headline, items, allHref, links }: Props = $props();
</script>

<section class="border-t border-stone-200 py-24 md:py-28">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
		<div data-scroll-animate class="min-w-0 lg:col-span-4">
			<div class="kicker mb-4 text-emerald-700">{kicker}</div>
			<h2 class="font-serif text-ecohubs-deep text-3xl leading-tight md:text-[40px]">
				{@render headline()}
			</h2>
			<div class="mt-6 flex flex-col items-start gap-4">
				<a
					href={allHref}
					class="text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark border-b pb-1 font-medium"
				>
					See all questions →
				</a>
				{@render links?.()}
			</div>
		</div>

		<div class="min-w-0 lg:col-span-8">
			<FaqAccordion {items} data-scroll-animate />
		</div>
	</div>
</section>
