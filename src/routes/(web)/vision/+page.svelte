<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import { prefersReducedMotion } from '$lib/utils/animations';
	import {
		initScrollAnimations,
		initStaggeredScrollAnimations
	} from '$lib/utils/scroll-animations';
	import OrdinaryStreet from './OrdinaryStreet.svelte';
	import { ordinaryMarks, rareParagraphs, purposes, principles, horizons, faq } from './data';

	const breadcrumbs = [
		{ name: 'Home', url: 'https://ecohubs.community/' },
		{ name: 'Vision', url: 'https://ecohubs.community/vision' }
	];

	const PRIMARY =
		'bg-ecohubs-dark hover:bg-ecohubs-deep inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium text-white transition-colors';
	const SECONDARY =
		'hover:border-ecohubs-dark inline-flex items-center justify-center rounded-full border border-stone-300 bg-transparent px-7 py-3.5 font-medium text-stone-800 transition-colors';
	const TERTIARY =
		'text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark border-b pb-0.5 font-medium transition-colors';
	const KICKER = 'font-mono text-xs tracking-[0.16em] text-emerald-700 uppercase';
	const H2 = 'text-ecohubs-deep font-serif text-3xl leading-[1.15] md:text-[40px]';
	const ACCENT = 'font-story text-emerald-700 font-normal italic';

	onMount(() => {
		if (prefersReducedMotion()) return;
		initScrollAnimations('[data-scroll-animate]', { threshold: 0.15 });
		initStaggeredScrollAnimations('[data-scroll-stagger]', {
			threshold: 0.1,
			staggerDelay: 0.06
		});
	});
</script>

<SEO
	title="Our vision: regenerative living as an ordinary choice"
	description="Why EcoHubs wants living in a regenerative community to become an ordinary choice, why it is still rare, and what would change that."
	ogImage="/og-default.jpg"
	{breadcrumbs}
/>

<!-- ═══════════════════════════════════════════════════════════════════
     1. OPENING
═══════════════════════════════════════════════════════════════════ -->
<section class="pt-36 md:pt-44">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div class="mx-auto max-w-[820px] text-center">
			<p data-hero-step="0" style="--hero-delay: 0s" class="{KICKER} mb-4">The vision</p>
			<h1
				data-hero-step="0.1"
				style="--hero-delay: 0.1s"
				class="text-ecohubs-deep font-serif text-[40px] leading-[1.08] md:text-5xl lg:text-[64px]"
			>
				Regenerative living as <em class={ACCENT}>an ordinary choice</em>
			</h1>
			<p
				data-hero-step="0.2"
				style="--hero-delay: 0.2s"
				class="mx-auto mt-7 max-w-[640px] text-lg leading-relaxed text-stone-800 md:text-[19px]"
			>
				We want living in a regenerative community to be an ordinary choice, as easy to make as
				renting an apartment in town. Today it is rare. Finding one can take years, starting one is
				a gamble, and most attempts don't last. This page is about what would have to change, and
				what we are doing about it.
			</p>
			<div
				data-hero-step="0.3"
				style="--hero-delay: 0.3s"
				class="mt-9 flex flex-col justify-center gap-3 sm:flex-row"
			>
				<a href="/ecosystem" class={PRIMARY}>See what we're building</a>
				<a href="/about/manifesto" class={SECONDARY}>Read the manifesto</a>
			</div>
		</div>

		<div data-hero-step="0.45" style="--hero-delay: 0.45s" class="mt-16 md:mt-[72px]">
			<OrdinaryStreet />
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     2. WHAT ORDINARY WOULD LOOK LIKE
═══════════════════════════════════════════════════════════════════ -->
<section>
	<div
		class="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-20 lg:px-8"
	>
		<div data-scroll-animate>
			<p class="{KICKER} mb-4">What it would look like</p>
			<h2 class={H2}>What <em class={ACCENT}>ordinary</em> would look like</h2>
			<p class="mt-5 text-lg leading-relaxed text-stone-800 md:text-[19px]">
				Ordinary doesn't mean everyone lives this way. It means anyone who wants to can.
			</p>
		</div>

		<ul data-scroll-stagger class="min-w-0 border-b border-stone-200">
			{#each ordinaryMarks as mark (mark.title)}
				<li class="flex gap-5 border-t border-stone-200 py-[26px]">
					<span
						aria-hidden="true"
						class="border-ecohubs-primary mt-1.5 h-[18px] w-[18px] shrink-0 rounded-full border-[1.5px]"
					></span>
					<div class="min-w-0">
						<h3 class="text-ecohubs-deep font-serif text-[22px] leading-snug">{mark.title}</h3>
						<p class="mt-2 text-[17px] leading-[1.65] text-stone-700">{mark.body}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     3. WHY IT IS STILL RARE
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-ivory border-y border-stone-200">
	<div class="mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-8">
		<div data-scroll-animate>
			<p class="{KICKER} mb-4">Why not yet</p>
			<h2 class={H2}>Why it is still rare</h2>
		</div>

		<div
			class="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,420px)_minmax(0,640px)] lg:gap-20"
		>
			<!-- The paragraph beside it carries the same estimate and its source,
			     so the figure is visual only. -->
			<figure
				data-scroll-animate
				aria-hidden="true"
				class="m-0 rounded-3xl border border-stone-200 bg-white px-8 py-9"
			>
				<p class="font-story text-ecohubs-dark text-[64px] leading-none italic md:text-[92px]">
					80–90%
				</p>
				<figcaption class="mt-[18px] text-base leading-relaxed text-stone-700">
					of attempts to start an intentional community fail.
					<span
						class="mt-3.5 block font-mono text-[11px] leading-relaxed tracking-[0.12em] text-stone-600 uppercase"
					>
						Diana Leafe Christian, author of <em>Creating a Life Together</em>
					</span>
				</figcaption>
			</figure>

			<div data-scroll-animate class="space-y-5 text-lg leading-[1.75] text-stone-800">
				<p>
					Today almost none of that is true. Diana Leafe Christian, author of <em
						>Creating a Life Together</em
					>, estimates that 80 to 90% of attempts to start an intentional community fail. When they
					fail, it is usually over money, decisions and conflicts that nobody raised early enough.
				</p>
				{#each rareParagraphs as paragraph, i (i)}
					<p>{paragraph}</p>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     4. WHAT WOULD CHANGE IT
═══════════════════════════════════════════════════════════════════ -->
<section>
	<div class="mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-8">
		<div data-scroll-animate class="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
			<div class="max-w-[640px] min-w-0">
				<p class="{KICKER} mb-4">Our purpose</p>
				<h2 class={H2}>Four things that would make it <em class={ACCENT}>ordinary</em></h2>
				<p class="mt-5 text-lg leading-relaxed text-stone-800">
					Our purpose is to make regenerative communities accessible, resilient, replicable and
					ordinary. Each of our projects works on one of the four, and EcoHub One as well as EcoHubs
					Network work on all of them.
				</p>
			</div>
			<a href="/ecosystem" class={TERTIARY}>See the whole ecosystem →</a>
		</div>

		<div data-scroll-stagger class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each purposes as purpose (purpose.word)}
				<article class="flex min-w-0 flex-col rounded-3xl border border-stone-200 bg-white p-7">
					<p class="font-mono text-xs tracking-[0.14em] text-stone-600">{purpose.number}</p>
					<h3 class="font-story text-ecohubs-dark mt-2.5 text-[34px] leading-tight italic">
						{purpose.word}
					</h3>
					<p class="mt-3.5 flex-1 text-base leading-[1.65] text-stone-800">{purpose.body}</p>
					<p
						class="mt-6 mb-2.5 font-mono text-[10.5px] tracking-[0.16em] text-emerald-700 uppercase"
					>
						What works on it
					</p>
					<ul class="flex flex-wrap gap-1.5">
						{#each purpose.projects as project (project.label)}
							<li>
								{#if project.soon}
									<span
										class="inline-block rounded-full border border-dashed border-stone-400 px-3 py-1 text-[13px] text-stone-600"
										>{project.label} · coming soon</span
									>
								{:else if project.external}
									<a
										href={project.href}
										target="_blank"
										rel="noopener noreferrer"
										class="no-external-decoration hover:border-ecohubs-primary/50 inline-block rounded-full border border-stone-300 px-3 py-1 text-[13px] text-stone-800 transition-colors"
										>{project.label} ↗</a
									>
								{:else}
									<a
										href={project.href}
										class="hover:border-ecohubs-primary/50 inline-block rounded-full border border-stone-300 px-3 py-1 text-[13px] text-stone-800 transition-colors"
										>{project.label}</a
									>
								{/if}
							</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     5. WHAT WE MEAN BY REGENERATIVE LIVING
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-ivory border-t border-stone-200">
	<div class="mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-8">
		<div data-scroll-animate class="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
			<div class="max-w-[640px] min-w-0">
				<p class="{KICKER} mb-4">What we mean</p>
				<h2 class={H2}>What we mean by regenerative living</h2>
			</div>
			<a href="/about/manifesto" class={TERTIARY}>The full statement is in the manifesto →</a>
		</div>

		<div data-scroll-stagger class="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
			{#each principles as principle (principle.title)}
				<div class="border-ecohubs-dark/20 min-w-0 border-t pt-7">
					<h3 class="font-story text-ecohubs-dark text-[26px] leading-tight italic">
						{principle.title}
					</h3>
					<p class="mt-2.5 text-base leading-[1.65] text-stone-700">{principle.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     6. HOW LONG IT TAKES
     A timeline: the rule runs behind the three dots, the first one filled.
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-deep text-stone-200">
	<div class="mx-auto max-w-7xl px-6 pt-20 pb-24 md:pt-24 md:pb-[104px] lg:px-8">
		<div data-scroll-animate>
			<p class="font-mono text-ecohubs-light mb-4 text-xs tracking-[0.16em] uppercase">
				How long it takes
			</p>
			<h2 class="text-ecohubs-base font-serif text-3xl leading-[1.15] md:text-[40px]">
				A change that takes <em class="font-story text-ecohubs-light font-normal italic"
					>a generation</em
				>
			</h2>
		</div>

		<div class="relative mt-14 md:mt-16">
			<span
				aria-hidden="true"
				class="from-ecohubs-light/70 to-ecohubs-light/15 absolute top-[7.5px] right-0 left-2 hidden h-px bg-gradient-to-r md:block"
			></span>
			<ol data-scroll-stagger class="relative grid gap-12 md:grid-cols-3 md:gap-10">
				{#each horizons as horizon (horizon.title)}
					<li class="min-w-0">
						<div class="flex h-4 items-center gap-3">
							{#if horizon.current}
								<span
									aria-hidden="true"
									class="bg-ecohubs-light ring-ecohubs-light/20 block h-4 w-4 rounded-full ring-[6px]"
								></span>
								<span
									class="font-mono text-ecohubs-light bg-ecohubs-deep px-2.5 text-[10.5px] tracking-[0.16em] uppercase"
									>We are here</span
								>
							{:else}
								<span
									aria-hidden="true"
									class="border-ecohubs-light/60 bg-ecohubs-deep block h-4 w-4 rounded-full border-[1.5px]"
								></span>
							{/if}
						</div>
						<p class="mt-7 font-mono text-[11.5px] tracking-[0.16em] text-stone-300 uppercase">
							{horizon.when}
						</p>
						<h3 class="font-story text-ecohubs-base mt-2 text-[32px] leading-tight italic">
							{horizon.title}
						</h3>
						<p class="mt-3.5 max-w-[340px] text-base leading-[1.7] text-stone-300">
							{horizon.body}
						</p>
						{#if horizon.links.length}
							<p class="mt-[18px] flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
								{#each horizon.links as link (link.href)}
									<a
										href={link.href}
										class="text-ecohubs-light border-ecohubs-light/40 hover:border-ecohubs-light border-b pb-0.5 font-medium transition-colors"
										>{link.label} →</a
									>
								{/each}
							</p>
						{/if}
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     7. QUESTIONS PEOPLE ASK
═══════════════════════════════════════════════════════════════════ -->
<section>
	<div
		class="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:py-24 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-20 lg:px-8"
	>
		<div data-scroll-animate>
			<p class="{KICKER} mb-4">Questions</p>
			<h2 class={H2}>Questions people ask</h2>
			<p class="mt-6 text-[15px]">
				<a href="/faq#basics" class={TERTIARY}>See all questions →</a>
			</p>
		</div>
		<FaqAccordion items={faq} data-scroll-animate class="min-w-0" />
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     8. CLOSING
     Inline rather than ClosingCta: this one has no kicker, and the design
     keeps the headline at section size.
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-deep text-stone-200">
	<div data-scroll-animate class="mx-auto max-w-7xl px-6 pt-20 pb-24 text-center md:pt-24 lg:px-8">
		<h2
			class="text-ecohubs-base mx-auto max-w-[760px] font-serif text-[32px] leading-[1.15] md:text-[44px]"
		>
			Help make it <em class="font-story text-ecohubs-light font-normal italic">ordinary</em>
		</h2>
		<p class="mx-auto mt-4 max-w-[560px] text-lg leading-relaxed">
			The EcoHubs Online Community is where the people working on this share what they learn and
			help shape what comes next.
		</p>
		<div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
			<a
				href="/membership"
				class="bg-ecohubs-ivory text-ecohubs-deep inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium transition-colors hover:bg-white"
				>Join the Online Community</a
			>
			<a
				href="/ecosystem"
				class="border-ecohubs-ivory/35 text-ecohubs-base hover:border-ecohubs-ivory inline-flex items-center justify-center rounded-full border px-7 py-3.5 font-medium transition-colors"
				>See what we're building</a
			>
		</div>
	</div>
</section>
