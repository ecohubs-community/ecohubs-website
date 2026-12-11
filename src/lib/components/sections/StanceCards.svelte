<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * The light "what it is / what it isn't" section of a tool page: two cards
	 * of one-line claims, ticks on the left, crosses on the right.
	 * Used on `/seeking`, `/csi`, `/votecast` and `/compass`. `/rcos` keeps the
	 * dark `StanceColumns`.
	 */
	interface Stance {
		title: string;
		body: string;
	}

	interface Props {
		kicker: string;
		/** Headline — a snippet so each page keeps its own italic emphasis. */
		headline: Snippet;
		lead?: string;
		isItems: Stance[];
		isLabel?: string;
		isNotItems: Stance[];
		isNotLabel?: string;
	}

	let {
		kicker,
		headline,
		lead,
		isItems,
		isLabel = 'What it is',
		isNotItems,
		isNotLabel = 'What it isn’t'
	}: Props = $props();
</script>

{#snippet column(items: Stance[], label: string, is: boolean)}
	<div
		data-scroll-animate
		class="min-w-0 rounded-3xl border border-stone-200/80 px-7 pt-7 pb-3 md:px-8 {is
			? 'bg-white'
			: 'bg-ecohubs-base'}"
	>
		<div class="kicker mb-2 {is ? 'text-emerald-700' : 'text-stone-500'}">{label}</div>
		<ul>
			{#each items as item (item.title)}
				<li class="flex gap-3.5 border-t border-stone-200 py-[18px]">
					<span
						aria-hidden="true"
						class="font-story shrink-0 text-xl leading-snug italic {is
							? 'text-ecohubs-primary'
							: 'text-stone-400'}">{is ? '✓' : '×'}</span
					>
					<div>
						<p class="font-serif text-ecohubs-deep text-[19px] leading-snug">{item.title}</p>
						<p class="mt-1 text-base leading-relaxed text-stone-600">{item.body}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
{/snippet}

<section class="bg-ecohubs-ivory border-y border-stone-200 py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate class="max-w-3xl">
			<div class="kicker mb-4 text-emerald-700">{kicker}</div>
			<h2 class="font-serif text-ecohubs-deep text-4xl leading-tight md:text-[44px]">
				{@render headline()}
			</h2>
			{#if lead}
				<p class="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">{lead}</p>
			{/if}
		</div>

		<div class="mt-11 grid gap-6 md:grid-cols-2">
			{@render column(isItems, isLabel, true)}
			{@render column(isNotItems, isNotLabel, false)}
		</div>
	</div>
</section>
