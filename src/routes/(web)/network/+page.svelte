<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import { prefersReducedMotion } from '$lib/utils/animations';
	import { SEO_CONFIG } from '$lib/config/seo';
	import {
		initScrollAnimations,
		initStaggeredScrollAnimations
	} from '$lib/utils/scroll-animations';
	import NetworkDiagram from './NetworkDiagram.svelte';
	import { status, sharedQuestions, rootedConnected, purposes, principles, faq } from './data';

	const site = SEO_CONFIG.siteUrl;
	const breadcrumbs = [
		{ name: 'Home', url: `${site}/` },
		{ name: 'Ecosystem', url: `${site}/ecosystem` },
		{ name: 'The EcoHubs Network', url: `${site}/network` }
	];

	const PRIMARY =
		'bg-ecohubs-dark hover:bg-ecohubs-deep inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium text-white transition-colors';
	const SECONDARY =
		'hover:border-ecohubs-dark inline-flex items-center justify-center rounded-full border border-stone-300 bg-transparent px-7 py-3.5 font-medium text-stone-800 transition-colors';
	const LINK =
		'text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark border-b pb-0.5 font-medium';
	const KICKER = 'font-mono text-xs tracking-[0.16em] uppercase text-emerald-700';
	const H2 = 'font-serif text-3xl leading-tight text-ecohubs-deep md:text-4xl lg:text-[40px]';
	const EM = 'font-story font-normal italic text-emerald-700';

	onMount(() => {
		if (prefersReducedMotion()) return;
		initScrollAnimations('[data-scroll-animate]', { threshold: 0.15 });
		initStaggeredScrollAnimations('[data-scroll-stagger]', {
			threshold: 0.15,
			staggerDelay: 0.08
		});
	});
</script>

<SEO
	title="The EcoHubs Network: communities learning from each other"
	description="The EcoHubs Network connects regenerative communities so they can help each other and share what works. It is just starting, and open to new communities."
	ogImage="/og-default.jpg"
	{breadcrumbs}
/>

<!-- 1. OPENING -->
<section class="mx-auto max-w-7xl px-6 pt-32 pb-24 md:pt-40 lg:px-8">
	<div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
		<div class="lg:col-span-7">
			<nav aria-label="Breadcrumb" class="{KICKER} mb-4">
				<a href="/ecosystem" class="hover:text-ecohubs-dark">Ecosystem</a>
				<span aria-hidden="true">/</span>
				<span aria-current="page">The EcoHubs Network</span>
			</nav>
			<p
				class="bg-ecohubs-ivory mb-6 inline-flex items-center gap-2.5 rounded-full border border-stone-200 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-stone-600 uppercase"
			>
				<span
					class="pulse-dot bg-ecohubs-primary text-ecohubs-primary relative inline-block h-2 w-2 rounded-full"
					aria-hidden="true"
				></span>
				{status.pill}
			</p>
			<h1
				class="text-ecohubs-deep font-serif text-[2.6rem] leading-[1.08] sm:text-5xl lg:text-[60px]"
			>
				Communities that <em class={EM}>learn from each other</em>
			</h1>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed text-stone-800 md:text-[19px]">
				The EcoHubs Network connects regenerative communities that already exist. Each one stays
				independent and runs in its own way. Through the network they help each other, share what
				worked and what broke, and feed it back into open tools, so the next community starts
				further along than the last one did.
			</p>
			<p class="mt-4 max-w-2xl text-[17px] leading-relaxed text-stone-700">{status.line}</p>
			<div class="mt-8 flex flex-col gap-3 sm:flex-row">
				<a href="/contact" class={PRIMARY}>Talk to us about your community</a>
				<a href="/vision" class={SECONDARY}>Read the vision</a>
			</div>
		</div>

		<figure class="mx-auto w-full max-w-[540px] lg:col-span-5">
			<NetworkDiagram />
			<div
				class="mt-2 flex flex-wrap justify-center gap-x-7 gap-y-2.5 font-mono text-[11px] tracking-[0.12em] text-stone-600 uppercase"
			>
				<span class="inline-flex items-center gap-2">
					<span class="bg-ecohubs-dark h-3 w-3 rounded-full" aria-hidden="true"></span>
					Wants to be part of it
				</span>
				<span class="inline-flex items-center gap-2">
					<span
						class="h-3 w-3 rounded-full border border-dashed border-stone-400"
						aria-hidden="true"
					></span>
					Room for more
				</span>
			</div>
		</figure>
	</div>
</section>

<!-- 2. WHY A NETWORK -->
<section class="bg-ecohubs-ivory border-t border-stone-200/80">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-12 lg:gap-20 lg:px-8">
		<div class="lg:col-span-4" data-scroll-animate>
			<p class="{KICKER} mb-4">Why a network</p>
			<h2 class={H2}>Most communities <em class={EM}>learn alone</em></h2>
		</div>
		<div class="lg:col-span-8" data-scroll-animate>
			<p class="text-lg leading-relaxed text-stone-800">
				Every community meets the same questions sooner or later:
			</p>
			<ul class="mt-5 flex flex-wrap gap-2.5">
				{#each sharedQuestions as question (question)}
					<li
						class="text-ecohubs-deep rounded-full border border-stone-200 bg-white px-4.5 py-2.5 font-serif text-[17px] leading-snug"
					>
						{question}
					</li>
				{/each}
			</ul>
			<p class="mt-7 text-lg leading-relaxed text-stone-800">
				Most work out the answers on their own, often after something has already broken. What they
				learn stays inside the community, in its members' heads, so the next group starts from
				nothing.
			</p>
			<p class="text-ecohubs-deep mt-6 font-serif text-2xl leading-snug">
				A network puts communities facing the same question in touch with the ones that have already
				answered it.
			</p>
		</div>
	</div>
</section>

<!-- 3. ROOTED AND CONNECTED -->
<section class="bg-ecohubs-deep text-stone-200">
	<div class="mx-auto max-w-7xl px-6 py-24 lg:px-8">
		<div class="text-center" data-scroll-animate>
			<p class="text-ecohubs-light mb-4 font-mono text-xs tracking-[0.16em] uppercase">
				How it holds together
			</p>
			<h2 class="text-ecohubs-base font-serif text-3xl leading-tight md:text-4xl lg:text-[40px]">
				Rooted in a place, <em class="font-story text-ecohubs-light font-normal italic"
					>connected to the others</em
				>
			</h2>
		</div>
		<div class="mt-16 grid gap-12 md:grid-cols-2 md:gap-24" data-scroll-stagger>
			{#each rootedConnected as part (part.label)}
				<div class="flex gap-5">
					<span
						class="font-story text-ecohubs-light text-[34px] leading-none italic"
						aria-hidden="true">{part.n}</span
					>
					<div class="min-w-0">
						<p
							class="text-ecohubs-light/85 mb-3 font-mono text-[11.5px] tracking-[0.16em] uppercase"
						>
							{part.label}
						</p>
						<p class="text-ecohubs-base font-serif text-xl leading-[1.55] md:text-[22px]">
							{part.body}
						</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- 4. WHAT IT WOULD DO -->
<section>
	<div class="mx-auto max-w-7xl px-6 py-24 lg:px-8">
		<div class="max-w-2xl" data-scroll-animate>
			<p class="{KICKER} mb-4">What it would do</p>
			<h2 class={H2}>What the network would do</h2>
		</div>
		<div class="mt-12 grid gap-4 md:grid-cols-2" data-scroll-stagger>
			{#each purposes as purpose, i (purpose.word)}
				<article class="flex items-start gap-6 rounded-3xl border border-stone-200/80 bg-white p-8">
					<span
						class="font-story text-ecohubs-light shrink-0 text-[40px] leading-none italic [-webkit-text-stroke:1px_var(--color-ecohubs-primary)]"
						aria-hidden="true">{i + 1}</span
					>
					<div class="min-w-0">
						<p class="font-mono text-[11px] tracking-[0.16em] text-emerald-700 uppercase">
							{purpose.word}
						</p>
						<h3 class="text-ecohubs-deep mt-2 font-serif text-2xl leading-snug">{purpose.title}</h3>
						<p class="mt-2.5 leading-relaxed text-stone-700">{purpose.body}</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- 5. HOW IT WOULD WORK -->
<section class="bg-ecohubs-ivory border-t border-stone-200/80">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-12 lg:gap-20 lg:px-8">
		<div class="lg:col-span-4" data-scroll-animate>
			<p class="{KICKER} mb-4">How it would work</p>
			<h2 class={H2}>How the network would work</h2>
		</div>
		<ol class="border-ecohubs-dark/20 border-b lg:col-span-8" data-scroll-stagger>
			{#each principles as principle, i (principle.title)}
				<li class="border-ecohubs-dark/20 flex gap-6 border-t py-7">
					<span
						class="w-8 shrink-0 pt-1.5 font-mono text-xs tracking-[0.1em] text-emerald-700"
						aria-hidden="true">{String(i + 1).padStart(2, '0')}</span
					>
					<div class="min-w-0">
						<h3 class="text-ecohubs-deep font-serif text-[22px] leading-snug">{principle.title}</h3>
						<p class="mt-2 text-[17px] leading-relaxed text-stone-700">
							{#if principle.link}
								{@const [before, after] = principle.body.split(principle.link.text)}
								{before}<a href={principle.link.href} class={LINK}>{principle.link.text}</a>{after}
							{:else}
								{principle.body}
							{/if}
						</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- 6. HELP SHAPE IT -->
<section>
	<div class="mx-auto grid max-w-7xl gap-4 px-6 py-24 lg:grid-cols-3 lg:px-8">
		<div
			class="soft-shadow rounded-[28px] border border-stone-200/80 bg-white p-8 md:p-14 lg:col-span-2"
			data-scroll-animate
		>
			<p class="{KICKER} mb-4">Help shape it</p>
			<h2 class={H2}>We want to build it <em class={EM}>with you</em></h2>
			<p class="mt-5 max-w-xl text-lg leading-relaxed text-stone-800">
				If you live in or help run a community, tell us what you would want from a network like
				this, and what you could share with others. The first communities will decide a lot about
				how it works.
			</p>
			<p class="mt-8">
				<a href="/contact" class={PRIMARY}>Talk to us about your community</a>
			</p>
		</div>
		<aside
			class="bg-ecohubs-ivory flex flex-col justify-between gap-6 rounded-[28px] border border-stone-200/80 px-8 py-9"
			data-scroll-animate
		>
			<div>
				<p class="font-mono text-[11px] tracking-[0.16em] text-stone-600 uppercase">
					Seeking.Community
				</p>
				<p class="text-ecohubs-deep mt-3.5 font-serif text-[22px] leading-snug">
					Looking for a community to join? Seeking.Community helps you find one that fits.
				</p>
			</div>
			<p class="text-[15px]">
				<a href="/seeking" class={LINK}>Go to Seeking.Community →</a>
			</p>
		</aside>
	</div>
</section>

<!-- 7. QUESTIONS -->
<section class="border-t border-stone-200/80">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-12 lg:gap-20 lg:px-8">
		<div class="lg:col-span-4" data-scroll-animate>
			<p class="{KICKER} mb-4">Questions</p>
			<h2 class={H2}>Questions people ask</h2>
			<p class="mt-6 text-[15px]">
				<a href="/faq#communities" class={LINK}>See all questions →</a>
			</p>
		</div>
		<div class="lg:col-span-8">
			<FaqAccordion items={faq} data-scroll-animate />
		</div>
	</div>
</section>

<!-- 8. CLOSING -->
<section class="bg-ecohubs-deep text-stone-200">
	<div class="mx-auto max-w-4xl px-6 py-24 text-center md:py-28 lg:px-8">
		<h2
			data-scroll-animate
			class="text-ecohubs-base mx-auto max-w-3xl font-serif text-4xl leading-tight md:text-5xl"
		>
			Help us shape <em class="font-story text-ecohubs-light font-normal italic">the network</em>
		</h2>
		<p data-scroll-animate class="mx-auto mt-4 max-w-xl text-lg leading-relaxed">
			The first communities in the network will shape how it works. If yours wants to be one of
			them, we would like to hear from you.
		</p>
		<div data-scroll-animate class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
			<a
				href="/contact"
				class="bg-ecohubs-ivory text-ecohubs-deep inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium transition-colors hover:bg-white"
			>
				Talk to us
			</a>
			<a
				href="/ecosystem"
				class="text-ecohubs-base hover:border-ecohubs-ivory border-ecohubs-ivory/35 inline-flex items-center justify-center rounded-full border px-7 py-3.5 font-medium transition-colors"
			>
				See the whole ecosystem
			</a>
		</div>
	</div>
</section>
