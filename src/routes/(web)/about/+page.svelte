<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import StartHere from '$lib/components/sections/StartHere.svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import {
		initScrollAnimations,
		initStaggeredScrollAnimations
	} from '$lib/utils/scroll-animations';
	import { prefersReducedMotion } from '$lib/utils/animations';
	import StoryTabs from './StoryTabs.svelte';
	import {
		atAGlance,
		stories,
		workUnderway,
		partners,
		partnersHeading,
		techCards,
		roadmap
	} from './data';

	const breadcrumbs = [
		{ name: 'Home', url: 'https://ecohubs.community/' },
		{ name: 'About', url: 'https://ecohubs.community/about' }
	];

	onMount(() => {
		if (prefersReducedMotion()) return;
		initScrollAnimations('[data-scroll-animate]', { threshold: 0.15 });
		initStaggeredScrollAnimations('[data-scroll-stagger]', {
			threshold: 0.15,
			staggerDelay: 0.08
		});
	});

	const PRIMARY =
		'inline-block rounded-full bg-ecohubs-dark px-7 py-3.5 font-medium text-white transition-colors hover:bg-ecohubs-deep';
	const SECONDARY =
		'inline-block rounded-full border border-stone-300 bg-transparent px-7 py-3.5 font-medium text-stone-800 transition-colors hover:border-ecohubs-dark';
	const TERTIARY =
		'no-external-decoration border-b border-ecohubs-dark/40 pb-0.5 font-medium text-ecohubs-dark transition-colors hover:border-ecohubs-dark';
</script>

<SEO
	title="About EcoHubs"
	description="Who started EcoHubs, who runs it, and what is already running: the RCOS Standard, a pilot in Ecuador, a workshop, free tools and EcoHub One."
	ogImage="/og-default.jpg"
	{breadcrumbs}
/>

<!-- ═══════════════════════════════════════════════════════════════════
     1. OPENING
═══════════════════════════════════════════════════════════════════ -->
<section class="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-24">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div class="mb-8">
			<Breadcrumbs items={breadcrumbs} />
		</div>
		<div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-7">
				<div class="kicker mb-4 text-emerald-700">About EcoHubs</div>
				<h1 class="font-serif text-[40px] leading-[1.08] text-ecohubs-deep md:text-[58px]">
					Who we are and <em class="font-story text-emerald-700 italic">what is already running</em>
				</h1>
				<p class="mt-7 max-w-2xl text-lg leading-relaxed text-stone-800 md:text-[19px]">
					Stefan started EcoHubs in January 2026. Today a small group of Stewards runs it, and the
					members of the EcoHubs Online Community help shape it from different parts of the world.
					This page tells you how it began, what is running now, who we work with and what comes
					next.
				</p>
				<div class="mt-8 flex flex-wrap gap-3">
					<a href="/about/manifesto" class={PRIMARY}>Read the manifesto</a>
					<a href="/organization" class={SECONDARY}>Meet the Stewards</a>
				</div>
			</div>

			<div class="lg:col-span-5">
				<div
					class="max-w-md rounded-3xl border border-stone-200/80 bg-ecohubs-ivory px-7 pt-7 pb-3 lg:ml-auto"
				>
					<div class="font-mono mb-2.5 text-[11px] tracking-[0.16em] text-emerald-700 uppercase">
						At a glance
					</div>
					<dl>
						{#each atAGlance as row (row.label)}
							<div class="flex flex-wrap gap-x-5 gap-y-1 border-t border-stone-200 py-4">
								<dt
									class="font-mono w-[110px] shrink-0 pt-1 text-[11px] tracking-[0.16em] text-stone-600 uppercase"
								>
									{row.label}
								</dt>
								<dd class="min-w-0 flex-1 font-serif text-xl leading-snug text-ecohubs-deep">
									{row.value}
								</dd>
							</div>
						{/each}
					</dl>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     2. THE STORIES
═══════════════════════════════════════════════════════════════════ -->
<section
	id="stories"
	class="relative border-t border-stone-200 bg-ecohubs-ivory pt-24 pb-28 md:pt-28 md:pb-32"
>
	<div class="grain pointer-events-none absolute inset-0"></div>
	<div class="relative mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate="fade-up" class="max-w-2xl">
			<div class="kicker mb-4 text-emerald-700">The stories</div>
			<h2 class="font-serif text-3xl leading-tight text-ecohubs-deep md:text-[40px]">
				How <em class="font-story text-emerald-700 italic">we found our way here</em>
			</h2>
			<p class="mt-5 text-lg leading-relaxed text-stone-700">
				EcoHubs began with Stefan's search for a different way to live. The rest of us came along
				other paths, and some of us have written them down in our own words.
			</p>
		</div>

		<StoryTabs {stories} />
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     3. WORK UNDERWAY
═══════════════════════════════════════════════════════════════════ -->
<section id="work-underway" class="border-t border-stone-200 bg-ecohubs-base py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate="fade-up" class="max-w-2xl">
			<h2 class="font-serif text-3xl leading-tight text-ecohubs-deep md:text-[40px]">
				What we are doing now
			</h2>
			<p class="mt-5 text-lg leading-relaxed text-stone-700">
				Each of these is running today. Each line links to where you can see it for yourself.
			</p>
		</div>

		<div data-scroll-stagger class="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
			{#each workUnderway as item (item.tag)}
				<article
					class="flex flex-col rounded-3xl border border-stone-200/80 bg-white p-7 transition-colors hover:border-ecohubs-primary/50"
				>
					<div
						class="font-mono flex items-center gap-2.5 text-[11px] tracking-[0.16em] text-emerald-700 uppercase"
					>
						<span aria-hidden="true" class="h-2 w-2 rounded-full bg-ecohubs-primary"></span>
						{item.tag}
					</div>
					<p class="mt-4 flex-1 text-base leading-relaxed text-stone-800">{item.body}</p>
					<p class="mt-6 text-[15px]">
						<a
							href={item.href}
							class={TERTIARY}
							target={item.external ? '_blank' : undefined}
							rel={item.external ? 'noopener noreferrer' : undefined}
						>
							{item.cta} →
						</a>
					</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     4. WHO WE WORK WITH
═══════════════════════════════════════════════════════════════════ -->
<section id="partners" class="border-t border-stone-200 bg-ecohubs-ivory py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate="fade-up" class="max-w-2xl">
			<h2 class="font-serif text-3xl leading-tight text-ecohubs-deep md:text-[40px]">
				{partnersHeading}
			</h2>
			<p class="mt-5 text-lg leading-relaxed text-stone-700">
				Each of them works toward the same kind of future in its own way, and we share what we
				learn.
			</p>
		</div>

		<div data-scroll-stagger class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each partners as partner (partner.name)}
				<a
					href={partner.href}
					target="_blank"
					rel="noopener noreferrer"
					class="no-external-decoration flex flex-col items-center justify-center gap-4 rounded-3xl border border-stone-200/80 bg-white px-6 pt-7 pb-5 transition-colors hover:border-ecohubs-primary/50"
				>
					<span class="flex h-24 items-center justify-center">
						<img
							src={partner.logo}
							alt={partner.wordmark ? partner.name : ''}
							loading="lazy"
							class="{partner.square ? 'h-20' : 'h-16'} w-auto max-w-full object-contain"
						/>
					</span>
					{#if !partner.wordmark}
						<span class="font-mono text-[11px] tracking-[0.14em] text-stone-600 uppercase">
							{partner.name}
						</span>
					{/if}
				</a>
			{/each}
			<a
				href="/contact"
				class="flex flex-col items-center justify-center gap-2 rounded-3xl border-[1.5px] border-dashed sm:col-span-full border-stone-400 px-6 py-7 text-center transition-colors hover:border-ecohubs-dark"
			>
				<span class="font-serif text-[22px] text-ecohubs-deep">Work with us →</span>
				<span class="text-[15px] text-stone-700">Tell us about your community or network.</span>
			</a>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     5. ON TECHNOLOGY
═══════════════════════════════════════════════════════════════════ -->
<section id="technology" class="bg-ecohubs-deep py-24 text-stone-200 md:py-28">
	<div class="mx-auto grid max-w-7xl gap-12 px-6 lg:px-8 xl:grid-cols-12 xl:gap-16">
		<div data-scroll-animate="fade-up" class="max-w-2xl xl:col-span-4">
			<h2 class="font-serif text-3xl leading-tight text-ecohubs-base md:text-[40px]">
				Why a regenerative project uses AI
			</h2>
			<p class="mt-5 text-[17px] leading-relaxed text-stone-300">
				People ask us how a project about regenerative living can use AI and digital platforms. It's
				a fair question. We think lasting change comes in steps, built with the tools already at
				hand. So we use today's technology to build toward a future that needs far less of it, and
				ideally none.
			</p>
			<p class="mt-7 text-[15px]">
				<a
					href="/contact"
					class="border-b border-ecohubs-light/40 pb-0.5 font-medium text-ecohubs-light transition-colors hover:border-ecohubs-light"
				>
					Disagree with us? Tell us →
				</a>
			</p>
		</div>

		<div data-scroll-stagger class="grid gap-4 sm:grid-cols-2 xl:col-span-8">
			{#each techCards as card, i (card.title)}
				<article class="rounded-[20px] border border-ecohubs-ivory/15 bg-ecohubs-ivory/5 p-6">
					<div class="font-mono text-xs tracking-[0.14em] text-ecohubs-light">
						{String(i + 1).padStart(2, '0')}
					</div>
					<h3 class="mt-3 font-serif text-[23px] leading-snug text-ecohubs-base">{card.title}</h3>
					<p class="mt-2.5 text-base leading-relaxed text-stone-300">{card.body}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     6. ROADMAP
═══════════════════════════════════════════════════════════════════ -->
<section id="roadmap" class="bg-ecohubs-base py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate="fade-up">
			<div class="kicker mb-4 text-emerald-700">Roadmap</div>
			<h2 class="font-serif text-3xl leading-tight text-ecohubs-deep md:text-[40px]">
				What comes next
			</h2>
		</div>

		<div class="relative mt-12">
			<span
				aria-hidden="true"
				class="absolute top-[9px] right-0 left-2.5 hidden h-[1.5px] bg-gradient-to-r from-ecohubs-primary/50 from-60% to-stone-400/25 md:block"
			></span>
			<ol data-scroll-stagger class="grid gap-10 md:grid-cols-3 md:gap-12">
				{#each roadmap as step (step.phase)}
					<li class="relative pt-10">
						<span
							aria-hidden="true"
							class="absolute top-0 left-0 h-5 w-5 rounded-full {step.state === 'done'
								? 'bg-ecohubs-primary'
								: step.state === 'next'
									? 'border-2 border-ecohubs-primary bg-ecohubs-base'
									: 'border-2 border-dashed border-stone-500 bg-ecohubs-base'}"
						></span>
						<div class="font-mono text-xs font-medium tracking-[0.18em] text-emerald-700 uppercase">
							{step.phase}
						</div>
						<p class="mt-3 text-[17px] leading-relaxed text-stone-800">{step.body}</p>
					</li>
				{/each}
			</ol>
		</div>

		<p class="mt-11 text-[15px]">
			<a href="/vision" class={TERTIARY}>See where this is going →</a>
		</p>
	</div>
</section>

<StartHere />

<!-- ═══════════════════════════════════════════════════════════════════
     7. CLOSING
═══════════════════════════════════════════════════════════════════ -->
<section class="border-t border-stone-200 bg-ecohubs-ivory py-24 md:py-28">
	<div
		class="mx-auto flex max-w-7xl flex-col gap-10 px-6 md:flex-row md:items-center md:gap-18 lg:px-8"
	>
		<!-- Two sheets of paper and a leaf: the manifesto, drawn. -->
		<svg
			aria-hidden="true"
			viewBox="0 0 320 260"
			class="block h-auto w-full max-w-[280px] shrink-0"
		>
			<rect
				x="78"
				y="34"
				width="168"
				height="210"
				rx="6"
				transform="rotate(-6 162 139)"
				fill="#fbfbf9"
				stroke="#d6d3d1"
				stroke-width="1.5"
			/>
			<rect
				x="86"
				y="24"
				width="168"
				height="210"
				rx="6"
				fill="#fff"
				stroke="#a8a29e"
				stroke-width="1.5"
			/>
			<path d="M108 62h90" stroke="#0b2e24" stroke-width="3" stroke-linecap="round" />
			<path d="M108 76h60" stroke="#047857" stroke-width="3" stroke-linecap="round" />
			<path
				d="M108 104h124M108 118h124M108 132h110M108 146h124M108 160h96M108 182h124M108 196h80"
				stroke="#d6d3d1"
				stroke-width="2"
				stroke-linecap="round"
			/>
			<path
				d="M232 218c0-18 10-30 26-34 2 16-8 30-26 34z"
				fill="none"
				stroke="#059669"
				stroke-width="1.5"
				stroke-linejoin="round"
			/>
			<path
				d="M232 218c6-10 12-18 22-28"
				fill="none"
				stroke="#059669"
				stroke-width="1.5"
				stroke-linecap="round"
			/>
		</svg>

		<div data-scroll-animate="fade-up" class="min-w-0 flex-1">
			<h2 class="font-serif text-[32px] leading-tight text-ecohubs-deep md:text-[44px]">
				Read why we are doing this
			</h2>
			<p class="mt-5 max-w-xl text-lg leading-relaxed text-stone-700">
				The manifesto sets out what we want to change and why. Read it on the site or download the
				PDF.
			</p>
			<div class="mt-8 flex flex-wrap gap-3">
				<a href="/about/manifesto" class={PRIMARY}>Read the manifesto</a>
				<a href="/contact" class={SECONDARY}>Get in touch</a>
			</div>
		</div>
	</div>
</section>
