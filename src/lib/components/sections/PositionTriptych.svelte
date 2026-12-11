<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * Three interlocking cards that place the current page inside the wider
	 * project — the middle one is dark and flagged "you are here".
	 * `/rcos` uses the joined row; the tool pages (`/seeking`, `/csi`,
	 * `/votecast`, `/compass`) use three separate cards with a "you are here" tab.
	 */
	interface TriptychCard {
		/** e.g. "01 · Vision" */
		kicker: string;
		title: string;
		body: string;
		cta: string;
		href: string;
		external?: boolean;
		/** Renders this card dark and adds the "you are here" flag. */
		here?: boolean;
	}

	interface Props {
		kicker: string;
		/** Headline — a snippet so each page keeps its own `<em>` emphasis and line breaks. */
		headline: Snippet;
		lead: string;
		/** Exactly three cards; the middle one should carry `here: true`. */
		cards: TriptychCard[];
		footnote?: string;
		/** `joined`: one row with the middle card raised. `separate`: three cards with gaps. */
		variant?: 'joined' | 'separate';
	}

	let { kicker, headline, lead, cards, footnote, variant = 'joined' }: Props = $props();

	const separate = $derived(variant === 'separate');
</script>

<section class="py-24 md:py-36 bg-ecohubs-base relative">
	<div class="max-w-7xl mx-auto px-6 lg:px-8">
		<div data-scroll-animate class="max-w-3xl mb-16">
			<div class="kicker text-emerald-700 mb-4">{kicker}</div>
			<h2 class="font-serif text-4xl md:text-5xl text-ecohubs-deep leading-tight">
				{@render headline()}
			</h2>
			<p class="mt-6 text-lg text-stone-700 leading-relaxed">{lead}</p>
		</div>

		{#if separate}
			<div data-scroll-stagger class="grid gap-6 pt-3 lg:grid-cols-3">
				{#each cards as card (card.kicker)}
					<article
						class="relative flex flex-col gap-3 rounded-3xl border px-7 pt-8 pb-7 {card.here
							? 'bg-ecohubs-dark border-ecohubs-dark'
							: 'border-stone-200/80 bg-white'}"
					>
						{#if card.here}
							<span
								class="bg-ecohubs-accent absolute -top-3 left-6 rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-white uppercase"
								>You are here</span
							>
						{/if}
						<div class="kicker {card.here ? 'text-emerald-200' : 'text-emerald-700'}">
							{card.kicker}
						</div>
						<h3
							class="font-serif text-[23px] leading-snug {card.here
								? 'text-ecohubs-base'
								: 'text-ecohubs-deep'}"
						>
							{card.title}
						</h3>
						<p
							class="flex-1 text-base leading-relaxed {card.here
								? 'text-emerald-50/85'
								: 'text-stone-600'}"
						>
							{card.body}
						</p>
						<a
							href={card.href}
							target={card.external ? '_blank' : undefined}
							rel={card.external ? 'noopener noreferrer' : undefined}
							class="no-external-decoration self-start border-b pb-0.5 text-[15px] font-medium {card.here
								? 'border-emerald-200/50 text-emerald-200 hover:border-emerald-200'
								: 'text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark'}"
						>
							{card.cta}
						</a>
					</article>
				{/each}
			</div>
		{:else}
			<div data-scroll-stagger class="grid lg:grid-cols-3 gap-6 lg:gap-0 relative">
				{#each cards as card, i (card.kicker)}
					{@const first = i === 0}
					{@const last = i === cards.length - 1}
					<article
						class="relative rounded-3xl p-8 {card.here
							? 'bg-ecohubs-deep text-ecohubs-ivory border border-emerald-900/40 lg:rounded-none -mt-2 lg:-mt-6 lg:mb-2 shadow-[0_30px_60px_-30px_rgba(11,46,36,0.5)]'
							: 'bg-ecohubs-ivory border border-stone-200/70'} {!card.here && first
							? 'lg:rounded-r-none lg:border-r-0'
							: ''} {!card.here && last ? 'lg:rounded-l-none lg:border-l-0' : ''}"
					>
						<div class="kicker mb-3 {card.here ? 'text-emerald-300/80' : 'text-emerald-700'}">
							{card.kicker}{#if card.here}<span class="text-amber-300/80">
									· you are here</span
								>{/if}
						</div>
						<h3 class="font-serif text-2xl mb-3 {card.here ? 'text-white' : 'text-ecohubs-deep'}">
							{card.title}
						</h3>
						<p
							class="text-[15px] leading-relaxed {card.here
								? 'text-stone-200/85'
								: 'text-stone-700'}"
						>
							{card.body}
						</p>
						<a
							href={card.href}
							target={card.external ? '_blank' : undefined}
							rel={card.external ? 'noopener noreferrer' : undefined}
							class="no-external-decoration mt-5 inline-flex items-center gap-1.5 text-sm font-medium hover:underline {card.here
								? 'text-emerald-300'
								: 'text-ecohubs-dark'}"
						>
							{card.cta}
						</a>
					</article>
				{/each}
			</div>
		{/if}

		{#if footnote}
			<p class="mt-12 text-center text-sm text-stone-500 font-story italic max-w-xl mx-auto">
				{footnote}
			</p>
		{/if}
	</div>
</section>
