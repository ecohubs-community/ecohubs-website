<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import { prefersReducedMotion } from '$lib/utils/animations';
	import {
		initScrollAnimations,
		initStaggeredScrollAnimations
	} from '$lib/utils/scroll-animations';
	// The homepage's call photo stands in until there is a screenshot of a
	// real Sunday call, taken with members' permission.
	import CallImage from '$lib/assets/home/online-call.webp?enhanced';
	import GiveMark from './GiveMark.svelte';
	import { gives, asks, steps, areas, voices, faq } from './data';

	// FAQPage JSON-LD is emitted only by /faq. The questions here are for
	// human readers; three of them are read from /faq's own data file.

	const breadcrumbs = [
		{ name: 'Home', url: 'https://ecohubs.community/' },
		{ name: 'Community', url: 'https://ecohubs.community/membership' }
	];

	const PRIMARY =
		'bg-ecohubs-dark hover:bg-ecohubs-deep inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium text-white transition-colors';
	const SECONDARY =
		'hover:border-ecohubs-dark inline-flex items-center justify-center rounded-full border border-stone-300 bg-transparent px-7 py-3.5 font-medium text-stone-800 transition-colors';
	const TERTIARY =
		'text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark border-b pb-0.5 font-medium transition-colors';
	const KICKER = 'kicker font-mono font-medium text-emerald-700';
	const H2 = 'text-ecohubs-deep font-serif text-4xl leading-tight md:text-5xl';
	const LABEL = 'font-mono text-[11px] tracking-[0.16em] text-stone-600 uppercase';

	onMount(() => {
		if (prefersReducedMotion()) return;
		initScrollAnimations('[data-scroll-animate]', { threshold: 0.15 });
		initStaggeredScrollAnimations('[data-scroll-stagger]', {
			threshold: 0.15,
			staggerDelay: 0.06
		});
	});
</script>

<SEO
	title="Join the EcoHubs Online Community"
	description="A free online community for people starting, looking for or living in a regenerative community. Apply in about 20 minutes; the members decide."
	ogImage="/og-default.jpg"
	{breadcrumbs}
/>

<!-- ═══════════════════════════════════════════════════════════════════
     1. OPENING
═══════════════════════════════════════════════════════════════════ -->
<section class="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
			<div class="lg:col-span-7">
				<div
					data-hero-step="0"
					style="--hero-delay: 0s"
					class="mb-6 flex flex-wrap items-start justify-between gap-4"
				>
					<p class={KICKER}>EcoHubs Online Community</p>
					<Breadcrumbs items={breadcrumbs} />
				</div>

				<h1
					data-hero-step="0.1"
					style="--hero-delay: 0.1s"
					class="text-ecohubs-deep font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl"
				>
					Meet people who
					<em class="font-story text-ecohubs-primary font-normal italic">care about</em>
					regenerative communities
				</h1>

				<p
					data-hero-step="0.2"
					style="--hero-delay: 0.2s"
					class="mt-8 max-w-2xl text-lg leading-relaxed text-stone-800 md:text-xl"
				>
					The EcoHubs Online Community connects people from different fields who want regenerative
					communities to become an ordinary way to live. Some are starting one, looking for one or
					already living in one. Others work toward the same purpose with their own projects, or are
					simply interested. Members meet online to gather, connect and share what they learn.
				</p>
				<p
					data-hero-step="0.25"
					style="--hero-delay: 0.25s"
					class="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700"
				>
					Joining is free. You fill in a short application, and the members read it and decide
					together.
				</p>

				<div
					data-hero-step="0.3"
					style="--hero-delay: 0.3s"
					class="mt-10 flex flex-col gap-3 sm:flex-row"
				>
					<a href="/join" class={PRIMARY} data-sveltekit-preload-data="hover">
						Start your application
					</a>
					<a href="#how" class={SECONDARY}>How joining works</a>
				</div>
			</div>

			<div data-hero-step="0.4" style="--hero-delay: 0.4s" class="lg:col-span-5">
				<enhanced:img
					src={CallImage}
					alt="A laptop on a wooden table showing a video call with a group of people standing in a garden"
					sizes="(min-width: 1024px) 480px, 100vw"
					fetchpriority="high"
					class="aspect-[4/3] w-full rounded-3xl border border-stone-200/80 object-cover"
				/>
			</div>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     2. WHAT MEMBERSHIP GIVES AND ASKS
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-ivory border-t border-stone-200 py-20 md:py-24">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<p data-scroll-animate class="{KICKER} mb-4">What membership gives and asks</p>
		<h2 data-scroll-animate class="{H2} max-w-3xl">What you get, and what we ask in return</h2>

		<div class="mt-10 grid items-start gap-10 lg:grid-cols-5 lg:gap-16">
			<div data-scroll-animate class="lg:col-span-3">
				<p class="{LABEL} mb-1.5">It gives you</p>
				{#each gives as item (item.title)}
					<div class="flex gap-5 border-t border-stone-200 py-5">
						<GiveMark name={item.mark} class="text-ecohubs-dark h-11 w-11 flex-none" />
						<div class="min-w-0">
							<h3 class="text-ecohubs-deep font-serif text-[22px] leading-snug">{item.title}</h3>
							<p class="mt-1.5 text-base leading-relaxed text-stone-800">{item.body}</p>
						</div>
					</div>
				{/each}
			</div>

			<div
				data-scroll-animate
				class="bg-ecohubs-base rounded-3xl border border-stone-200/80 px-7 pt-6 pb-2 lg:col-span-2"
			>
				<p class="{LABEL} mb-1.5">It asks</p>
				{#each asks as item (item.title)}
					<div class="border-t border-stone-200 py-4">
						<h3 class="text-ecohubs-deep text-base font-semibold">{item.title}</h3>
						<p class="mt-1 text-[15px] leading-relaxed text-stone-700">{item.body}</p>
					</div>
				{/each}
			</div>
		</div>

		<p
			data-scroll-animate
			class="mt-12 max-w-3xl border-t border-stone-300 pt-6 text-base leading-relaxed text-stone-700"
		>
			If you want to live in a community, look at <a href="/ecohub-one" class={TERTIARY}
				>EcoHub One</a
			>, the community we are starting on land, or at
			<a href="/seeking" class={TERTIARY}>Seeking.Community</a>, which matches you with communities
			that already exist. The Online Community is where you meet people doing both.
		</p>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     3. HOW JOINING WORKS
═══════════════════════════════════════════════════════════════════ -->
<section id="how" class="scroll-mt-24 border-t border-stone-200 py-20 md:py-24">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<p data-scroll-animate class="{KICKER} mb-4">How joining works</p>
		<h2 data-scroll-animate class={H2}>A short application, read by the members</h2>

		<div class="relative mt-12">
			<span
				aria-hidden="true"
				class="bg-ecohubs-primary/40 absolute top-2 right-0 left-2 hidden h-[1.5px] md:block"
			></span>
			<ol data-scroll-stagger class="relative grid gap-10 md:grid-cols-3 md:gap-12">
				{#each steps as step (step.n)}
					<li class="relative pt-9">
						<span
							aria-hidden="true"
							class="border-ecohubs-primary bg-ecohubs-base absolute top-0 left-0 h-[17px] w-[17px] rounded-full border-[1.5px]"
						></span>
						<div class="flex items-baseline gap-3.5">
							<span class="text-ecohubs-primary font-serif text-6xl leading-none font-light">
								{step.n}
							</span>
							<span
								class="font-mono text-xs font-medium tracking-[0.18em] text-emerald-700 uppercase"
							>
								{step.label}
							</span>
						</div>
						<h3 class="text-ecohubs-deep mt-3.5 font-serif text-2xl">{step.title}</h3>
						<p class="mt-2 text-base leading-relaxed text-stone-800">{step.body}</p>
					</li>
				{/each}
			</ol>
		</div>

		<div data-scroll-animate class="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
			<a href="/join" class={PRIMARY} data-sveltekit-preload-data="hover">
				Start your application
			</a>
			<p class="text-[15px] text-stone-600">Joining is free, and there is no paid tier.</p>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     4. HOW YOU CAN CONTRIBUTE
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-ivory border-t border-stone-200 py-20 md:py-24">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-3 lg:gap-16 lg:px-8">
		<div data-scroll-animate>
			<p class="{KICKER} mb-4">Taking part</p>
			<h2 class={H2}>How you can contribute</h2>
			<p class="mt-5 text-lg leading-relaxed text-stone-700">
				Members take part in their own way, with the time and skills they have. These are the areas
				we need help with:
			</p>
		</div>

		<div class="lg:col-span-2">
			<ul data-scroll-stagger class="grid content-start gap-3 sm:grid-cols-2">
				{#each areas as area (area)}
					<li
						class="text-ecohubs-text rounded-2xl border border-stone-200/80 bg-white px-5 py-4 text-base leading-normal"
					>
						{area}
					</li>
				{/each}
			</ul>

			<div
				data-scroll-animate
				class="bg-ecohubs-deep mt-7 rounded-3xl px-7 py-7 text-stone-200 md:px-8"
			>
				<h3 class="text-ecohubs-base font-serif text-[22px] leading-snug">
					The EcoHubs Organization
				</h3>
				<p class="mt-2 text-base leading-relaxed">
					A small group of Stewards runs EcoHubs day to day: the EcoHubs Organization. Stewards take
					these areas on as their own. If you want to take one on, talk to a Steward.
				</p>
				<p class="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
					<a
						href="/organization"
						class="text-ecohubs-base border-ecohubs-light/50 hover:border-ecohubs-light border-b pb-0.5 font-medium transition-colors"
						>About the Organization →</a
					>
					<a
						href="/contact"
						class="text-ecohubs-base border-ecohubs-light/50 hover:border-ecohubs-light border-b pb-0.5 font-medium transition-colors"
						>Talk to a Steward →</a
					>
				</p>
			</div>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     5. IN THEIR OWN WORDS
═══════════════════════════════════════════════════════════════════ -->
<section class="border-t border-stone-200 py-20 md:py-24">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<p data-scroll-animate class="{KICKER} mb-6">In their own words</p>
		<div data-scroll-stagger class="grid gap-5 md:grid-cols-3">
			{#each voices as v (v.name)}
				<figure
					class="soft-shadow m-0 flex flex-col gap-6 rounded-3xl border border-stone-200/80 bg-white p-7"
				>
					<blockquote class="font-story flex-1 text-lg leading-relaxed text-stone-800 italic">
						“{v.quote}”
					</blockquote>
					<figcaption class="flex items-center gap-3.5">
						<!-- The name sits beside the portrait, so the image itself is decorative. -->
						<enhanced:img
							src={v.avatar}
							alt=""
							sizes="48px"
							class="h-12 w-12 flex-none rounded-full object-cover"
						/>
						<span class="min-w-0">
							<span class="text-ecohubs-deep block font-semibold">{v.name}</span>
							<span class="block font-mono text-[11px] tracking-[0.06em] text-stone-600">
								{v.line}
							</span>
						</span>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     6. QUESTIONS
═══════════════════════════════════════════════════════════════════ -->
<section class="border-t border-stone-200">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:py-24 lg:grid-cols-12 lg:gap-20 lg:px-8">
		<div class="lg:col-span-4" data-scroll-animate>
			<p class="{KICKER} mb-4">Questions</p>
			<h2 class={H2}>What people ask before they apply</h2>
			<p class="mt-6 text-[15px]">
				<a href="/faq#join" class={TERTIARY}>See all questions →</a>
			</p>
		</div>
		<div class="lg:col-span-8">
			<FaqAccordion items={faq} data-scroll-animate />
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     7. CLOSING
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-deep text-stone-200">
	<div class="mx-auto max-w-4xl px-6 py-24 text-center md:py-28 lg:px-8">
		<h2
			data-scroll-animate
			class="text-ecohubs-base mx-auto max-w-3xl font-serif text-4xl leading-tight md:text-5xl"
		>
			The application takes about 20 minutes
		</h2>
		<p data-scroll-animate class="mx-auto mt-4 max-w-xl text-lg leading-relaxed">
			The members read every application, and we answer everyone.
		</p>
		<div data-scroll-animate class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
			<a
				href="/join"
				class="bg-ecohubs-ivory text-ecohubs-deep inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium transition-colors hover:bg-white"
				data-sveltekit-preload-data="hover"
			>
				Start your application
			</a>
			<a
				href="/faq"
				class="text-ecohubs-base hover:border-ecohubs-ivory border-ecohubs-ivory/35 inline-flex items-center justify-center rounded-full border px-7 py-3.5 font-medium transition-colors"
			>
				Read the questions first
			</a>
		</div>
	</div>
</section>
