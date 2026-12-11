<script lang="ts">
	import type { Snippet } from 'svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';

	/**
	 * The opening of a tool page: breadcrumbs, kicker, headline, one paragraph
	 * saying what the tool is, who it is for and what it costs, the buttons and
	 * a row of promises. The tool's own example sits on the right.
	 * Used on `/seeking`, `/csi`, `/votecast` and `/compass`
	 * (design: `design_files/tool-pages/`).
	 */
	interface Props {
		breadcrumbs: { name: string; url: string }[];
		kicker: string;
		/** The h1 — a snippet so each page keeps its own italic emphasis. */
		headline: Snippet;
		/** First paragraph: what it is, who it is for, what it costs. */
		intro: Snippet;
		/** Optional second, quieter paragraph. */
		detail?: Snippet;
		/** The buttons row. */
		actions: Snippet;
		/** Short promises under the buttons, each with a dot. */
		promises?: readonly string[];
		/** The right column: the tool's own example, labeled illustrative. */
		aside: Snippet;
	}

	let {
		breadcrumbs,
		kicker,
		headline,
		intro,
		detail,
		actions,
		promises = [],
		aside
	}: Props = $props();
</script>

<section class="relative overflow-hidden border-b border-stone-200 pt-32 pb-20 md:pt-40 md:pb-24">
	<div
		class="from-ecohubs-ivory via-ecohubs-base to-ecohubs-base absolute inset-0 -z-10 bg-gradient-to-b"
	></div>

	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
			<div class="min-w-0 lg:col-span-7">
				<div data-scroll-animate class="mb-6">
					<Breadcrumbs items={breadcrumbs} />
				</div>

				<div data-scroll-animate class="kicker mb-4 text-emerald-700">{kicker}</div>

				<h1
					data-scroll-animate
					class="font-serif text-ecohubs-deep text-[40px] leading-[1.08] tracking-tight md:text-5xl lg:text-[62px]"
				>
					{@render headline()}
				</h1>

				<p data-scroll-animate class="mt-7 max-w-xl text-[19px] leading-relaxed text-stone-800">
					{@render intro()}
				</p>

				{#if detail}
					<p data-scroll-animate class="mt-4 max-w-xl text-[17px] leading-relaxed text-stone-600">
						{@render detail()}
					</p>
				{/if}

				<div data-scroll-animate class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
					{@render actions()}
				</div>

				{#if promises.length}
					<ul
						data-scroll-animate
						class="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-stone-600"
					>
						{#each promises as promise (promise)}
							<li class="flex items-center gap-2">
								<span aria-hidden="true" class="bg-ecohubs-primary h-1.5 w-1.5 rounded-full"></span>
								{promise}
							</li>
						{/each}
					</ul>
				{/if}
			</div>

			<div data-scroll-animate class="min-w-0 lg:col-span-5">
				{@render aside()}
			</div>
		</div>
	</div>
</section>
