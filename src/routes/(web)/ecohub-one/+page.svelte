<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { prefersReducedMotion } from '$lib/utils/animations';
	import Icon from '$lib/components/Icon.svelte';
	import LiteYouTube from '$lib/components/LiteYouTube.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import ClosingCta from '$lib/components/sections/ClosingCta.svelte';
	import WaitlistProfileModal from '$lib/components/waitlist/WaitlistProfileModal.svelte';
	import { SEO_CONFIG } from '$lib/config/seo';
	import {
		initScrollAnimations,
		initStaggeredScrollAnimations
	} from '$lib/utils/scroll-animations';
	import WaitlistSignup from './WaitlistSignup.svelte';
	import { timing, waitlistGets, needs, steps, people, partners, faq } from './data';

	import HeroImage from '$lib/assets/waitlist/hero-ecohub.webp?enhanced';
	import JavierDome from '$lib/assets/waitlist/javier-dome.webp?enhanced';
	import JavierGreenhouse from '$lib/assets/waitlist/javier-greenhouse.webp?enhanced';
	import StefanImg from '$lib/assets/waitlist/stefan.webp?enhanced';
	import LuisaImg from '$lib/assets/waitlist/luisa.webp?enhanced';
	import CalebeImg from '$lib/assets/waitlist/calebe.webp?enhanced';
	import JavierProfile from '$lib/assets/waitlist/javier-profile.webp?enhanced';

	const portraits: Record<string, typeof StefanImg> = {
		'Stefan Lessle': StefanImg,
		'Luisa Meneghetti': LuisaImg,
		'Calebe de Roure': CalebeImg,
		'Javier Yanez': JavierProfile
	};

	const site = SEO_CONFIG.siteUrl;
	const breadcrumbs = [
		{ name: 'Home', url: `${site}/` },
		{ name: 'Ecosystem', url: `${site}/ecosystem` },
		{ name: 'EcoHub One', url: `${site}/ecohub-one` }
	];

	const LINK =
		'text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark border-b pb-0.5 font-medium';
	const KICKER = 'font-mono text-xs tracking-[0.16em] uppercase text-emerald-700';
	const H2 = 'font-serif text-3xl leading-tight text-ecohubs-deep md:text-4xl lg:text-[40px]';
	const EM = 'font-story font-normal italic text-emerald-700';

	// Step 2 of the waitlist: the optional profile modal, opened by either form.
	let modalOpen = $state(false);
	let modalEmail = $state('');

	function onSignup(email: string) {
		modalEmail = email;
		modalOpen = true;
	}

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
	title="EcoHub One: start a regenerative community with us"
	description="EcoHub One is a regenerative community we are starting with the people who will live in it. Join the free waitlist and help shape the first group."
	ogImage="/og-waitlist-ecohub-1.jpg"
	ogImageAlt="AI-generated render of EcoHub One: domes and gardens in a green valley"
	{breadcrumbs}
/>

<!-- 1. OPENING -->
<section class="mx-auto max-w-7xl px-6 pt-32 pb-20 md:pt-40 lg:px-8">
	<div class="grid items-end gap-12 lg:grid-cols-5 lg:gap-16">
		<div class="lg:col-span-3">
			<nav aria-label="Breadcrumb" class="{KICKER} mb-4">
				<a href="/ecosystem" class="hover:text-ecohubs-dark">Ecosystem</a>
				<span aria-hidden="true">/</span>
				<span aria-current="page">EcoHub One</span>
			</nav>
			<p
				class="bg-ecohubs-ivory mb-6 inline-flex items-center gap-2.5 rounded-full border border-stone-200 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-stone-600 uppercase"
			>
				<span
					class="pulse-dot bg-ecohubs-primary text-ecohubs-primary relative inline-block h-2 w-2 rounded-full"
					aria-hidden="true"
				></span>
				Waitlist open · first group forming
			</p>
			<h1
				class="text-ecohubs-deep font-serif text-[2.6rem] leading-[1.08] sm:text-5xl lg:text-[62px]"
			>
				Start a regenerative community <em class={EM}>with us</em>
			</h1>
			<p class="mt-6 mb-8 max-w-2xl text-lg leading-relaxed text-stone-700 md:text-[19px]">
				EcoHub One is a community we are starting together with the people who want to live in it.
				Before anything is built, the founding group prepares in governance, building, business and
				purpose. We write each step down, so the next group can follow the process and improve it.
			</p>
			<div id="waitlist" class="scroll-mt-28">
				<WaitlistSignup id="hero" onsuccess={onSignup} />
			</div>
		</div>

		<aside
			class="soft-shadow rounded-3xl border border-stone-200/80 bg-white p-7 lg:col-span-2"
			aria-labelledby="waitlist-gets"
		>
			<p
				id="waitlist-gets"
				class="mb-4 font-mono text-[11px] tracking-[0.16em] text-stone-600 uppercase"
			>
				On the waitlist you get
			</p>
			<ul class="space-y-3.5">
				{#each waitlistGets as item (item)}
					<li class="flex items-start gap-3 leading-snug text-stone-800">
						<Icon
							icon="tabler:check"
							class="text-ecohubs-primary mt-0.5 shrink-0"
							width="18"
							height="18"
							aria-hidden="true"
						/>
						<span>{item}</span>
					</li>
				{/each}
			</ul>
		</aside>
	</div>

	<figure class="mt-14">
		<div
			class="bg-ecohubs-ivory relative overflow-hidden rounded-[28px] border border-stone-200/80"
		>
			<enhanced:img
				src={HeroImage}
				alt="AI-generated render of EcoHub One: geodesic domes and gardens in a green valley, with a wooden sign reading EcoHub 1."
				sizes="(min-width: 1280px) 1216px, 100vw"
				loading="eager"
				fetchpriority="high"
				class="block aspect-[1456/671] w-full object-cover"
			/>
			<span
				class="bg-ecohubs-deep/80 text-ecohubs-base absolute top-4 left-4 rounded-full px-3 py-1.5 font-mono text-[10.5px] tracking-[0.14em] uppercase"
				>AI-generated render</span
			>
		</div>
		<figcaption class="mt-3 text-sm text-stone-600">
			AI-generated render. EcoHub One doesn't exist yet.
		</figcaption>
	</figure>
</section>

<!-- 2. WHY WE START WITH PEOPLE -->
<section class="bg-ecohubs-ivory border-t border-stone-200/80">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-12 lg:gap-20 lg:px-8">
		<div class="lg:col-span-4" data-scroll-animate>
			<p class="{KICKER} mb-4">Why we start with people</p>
			<h2 class={H2}>We start with <em class={EM}>the hard part</em></h2>
		</div>
		<div class="lg:col-span-8" data-scroll-animate>
			<p class="text-ecohubs-deep font-serif text-2xl leading-snug">
				When intentional communities fail, it is rarely over solar panels or vegetable beds. It is
				over conflict, unclear decisions, burnout and who does what.
			</p>
			<p class="mt-6 text-lg leading-relaxed text-stone-700">
				So the founding group agrees how it will decide, share money and repair conflict before it
				looks for land. The land, the buildings and the business come after.
			</p>
			<p class="mt-7 text-[15px]">
				<a href="/rcos" class={LINK}>How we write those agreements: the RCOS Standard →</a>
			</p>
		</div>
	</div>
</section>

<!-- 3. WHAT IT WOULD LOOK LIKE -->
<section>
	<div
		class="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:gap-16 lg:px-8"
	>
		<div data-scroll-animate>
			<p class="{KICKER} mb-4">What it would look like</p>
			<h2 class={H2}>A small community on land <em class={EM}>it is regenerating</em></h2>
			<p class="mt-6 text-lg leading-relaxed text-stone-700">
				A handful of households on land they are bringing back to health: shared gardens and
				kitchens, low-impact homes, work that pays, and a way of deciding together that holds.
				People live and work there, and the way it is set up is written down so the next community
				can copy it.
			</p>
		</div>
		<figure data-scroll-animate>
			<LiteYouTube
				videoId="7tby1xZzMMk"
				title="A Day in an EcoHub"
				frameClass="rounded-3xl border border-stone-200/80 soft-shadow"
			/>
			<figcaption class="mt-3 text-sm leading-relaxed text-stone-600">
				An imagined day in an EcoHub, from morning to evening, told with AI-generated illustrations.
				Six minutes.
			</figcaption>
		</figure>
	</div>
</section>

<!-- 4. WHAT HAS TO BE IN PLACE -->
<section class="bg-ecohubs-ivory border-t border-stone-200/80">
	<div class="mx-auto max-w-7xl px-6 py-24 lg:px-8">
		<div class="max-w-2xl" data-scroll-animate>
			<p class="{KICKER} mb-4">What has to be in place</p>
			<h2 class={H2}>Four things EcoHub One needs</h2>
		</div>
		<div class="mt-12 grid gap-4 md:grid-cols-2" data-scroll-stagger>
			{#each needs as need (need.n)}
				<article class="flex flex-col rounded-3xl border border-stone-200/80 bg-white p-8">
					<p class="font-mono text-[11px] tracking-[0.16em] text-emerald-700">{need.n}</p>
					<h3 class="text-ecohubs-deep mt-3 font-serif text-2xl leading-snug">{need.title}</h3>
					<p class="mt-2.5 leading-relaxed text-stone-700">{need.body}</p>
					{#if need.link}
						<p class="mt-auto pt-5 text-[15px]">
							{#if need.link.external}
								<a
									href={need.link.href}
									target="_blank"
									rel="noopener noreferrer"
									class="no-external-decoration {LINK}">{need.link.label} →</a
								>
							{:else}
								<a href={need.link.href} class={LINK}>{need.link.label} →</a>
							{/if}
						</p>
					{/if}
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- 5. HOMES -->
<section>
	<div
		class="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:gap-16 lg:px-8"
	>
		<div data-scroll-animate>
			<p class="{KICKER} mb-4">Homes</p>
			<h2 class={H2}>Homes you can build <em class={EM}>almost anywhere</em></h2>
			<p class="mt-6 text-lg leading-relaxed text-stone-700">
				Javier Yanez, a natural builder, has developed an affordable geodesic dome system: frames
				cut by CNC machine and finished with local, natural materials. A 7-meter dome costs roughly
				$10,000 to $20,000.
			</p>
			<p class="mt-4 leading-relaxed text-stone-600">
				The domes are one option we are looking at. We are exploring other low-impact ways of
				building too, so people can choose what suits their climate, needs and budget.
			</p>
			<div class="mt-7 flex items-center gap-3.5">
				<enhanced:img
					src={JavierProfile}
					alt="Portrait of Javier Yanez"
					sizes="52px"
					class="bg-ecohubs-ivory h-13 w-13 rounded-full object-cover"
				/>
				<p class="text-[15px] leading-snug text-stone-600">
					<span class="text-ecohubs-text font-semibold">Javier Yanez</span><br />Natural builder
				</p>
			</div>
		</div>
		<div class="grid gap-4 sm:grid-cols-2" data-scroll-animate>
			<figure>
				<enhanced:img
					src={JavierDome}
					alt="A geodesic dome frame of wooden struts standing in a field."
					sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
					class="block aspect-[4/3] w-full rounded-2xl border border-stone-200/80 object-cover"
				/>
				<figcaption class="mt-2.5 text-sm text-stone-600">A dome frame in the field</figcaption>
			</figure>
			<figure>
				<enhanced:img
					src={JavierGreenhouse}
					alt="The inside of a finished dome, with light coming through its panels."
					sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
					class="block aspect-[4/3] w-full rounded-2xl border border-stone-200/80 object-cover"
				/>
				<figcaption class="mt-2.5 text-sm text-stone-600">Inside a finished dome</figcaption>
			</figure>
		</div>
	</div>
</section>

<!-- 6. HOW IT GOES -->
<section class="bg-ecohubs-ivory border-t border-stone-200/80">
	<div class="mx-auto max-w-7xl px-6 py-24 lg:px-8">
		<div class="max-w-2xl" data-scroll-animate>
			<p class="{KICKER} mb-4">How it goes</p>
			<h2 class={H2}>A long process that starts with <em class={EM}>one easy step</em></h2>
		</div>
		<ol class="mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5" data-scroll-stagger>
			{#each steps as step, i (step.title)}
				<li
					class="rounded-3xl border p-6 {step.here
						? 'bg-ecohubs-dark border-ecohubs-dark'
						: 'border-stone-200/80 bg-white'}"
				>
					<p
						class="flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.12em] {step.here
							? 'text-ecohubs-light'
							: 'text-emerald-700'}"
					>
						STEP {i + 1}
						{#if step.here}
							<span
								class="bg-ecohubs-light text-ecohubs-dark rounded-full px-2 py-0.5 text-[10px] tracking-[0.14em]"
								>YOU ARE HERE</span
							>
						{/if}
					</p>
					<h3
						class="mt-4 font-serif text-[22px] leading-snug {step.here
							? 'text-ecohubs-base'
							: 'text-ecohubs-deep'}"
					>
						{step.title}
					</h3>
					<p
						class="mt-2.5 text-[15px] leading-relaxed {step.here
							? 'text-ecohubs-ivory/85'
							: 'text-stone-700'}"
					>
						{step.body}
					</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- 7. WHO IS BEHIND IT -->
<section>
	<div class="mx-auto max-w-7xl px-6 py-24 lg:px-8">
		<div class="grid items-end gap-6 lg:grid-cols-2 lg:gap-20" data-scroll-animate>
			<div>
				<p class="{KICKER} mb-4">Who is behind it</p>
				<h2 class={H2}>People who have done <em class={EM}>parts of this before</em></h2>
			</div>
			<p class="text-lg leading-relaxed text-stone-700">
				More than 15 contributors in 10 countries, among them permaculturists, economists, software
				developers and ecological builders, are working on it in the open.
			</p>
		</div>
		<ul class="mt-12 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4" data-scroll-stagger>
			{#each people as person (person.name)}
				<li class="flex items-center gap-4 rounded-2xl border border-stone-200/80 bg-white p-5">
					<enhanced:img
						src={portraits[person.name]}
						alt="Portrait of {person.name}"
						sizes="64px"
						class="bg-ecohubs-ivory h-16 w-16 shrink-0 rounded-full object-cover"
					/>
					<div class="min-w-0">
						<p class="text-ecohubs-deep font-serif text-lg leading-snug">{person.name}</p>
						<p class="mt-1 text-sm leading-snug text-stone-600">
							{person.role}<br />{person.detail}
						</p>
					</div>
				</li>
			{/each}
		</ul>
		<div
			class="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-stone-200/80 pt-7"
		>
			<div class="flex flex-wrap items-center gap-x-7 gap-y-3">
				<p class="font-mono text-[11px] tracking-[0.16em] text-stone-600 uppercase">Partners</p>
				{#each partners as partner (partner.name)}
					<a
						href={partner.href}
						target="_blank"
						rel="noopener noreferrer"
						class="no-external-decoration text-ecohubs-deep hover:text-ecohubs-primary font-serif text-xl"
						>{partner.name}</a
					>
				{/each}
			</div>
			<p class="text-[15px]">
				<a href="/contact" class={LINK}>We are looking for more partners →</a>
			</p>
		</div>
	</div>
</section>

<!-- 8. QUESTIONS -->
<section class="border-t border-stone-200/80">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-12 lg:gap-20 lg:px-8">
		<div class="lg:col-span-4" data-scroll-animate>
			<p class="{KICKER} mb-4">Questions</p>
			<h2 class={H2}>Questions people ask</h2>
			<p class="mt-6 text-[15px]">
				<a href="/faq#ecosystem" class={LINK}>See all questions →</a>
			</p>
		</div>
		<div class="lg:col-span-8">
			<FaqAccordion items={faq} data-scroll-animate />
		</div>
	</div>
</section>

<!-- 9. CLOSING -->
<ClosingCta kicker="The first group is forming" leadStyle="body" width="narrow">
	{#snippet headline()}
		Be part of it <em class="font-story font-normal text-emerald-200 italic">from the start</em>
	{/snippet}
	{#snippet lead()}
		One email puts you on the list while EcoHub One takes shape. It is free and commits you to
		nothing.
	{/snippet}
	{#snippet actions()}
		<div class="w-full max-w-lg">
			<WaitlistSignup id="closing" variant="dark" onsuccess={onSignup} />
		</div>
	{/snippet}
	{#snippet note()}
		{timing.firstGroup}
	{/snippet}
</ClosingCta>

<WaitlistProfileModal bind:open={modalOpen} email={modalEmail} />
