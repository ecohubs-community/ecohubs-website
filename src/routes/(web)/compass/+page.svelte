<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import CaveatPanel from '$lib/components/CaveatPanel.svelte';
	import ToolHero from '$lib/components/sections/ToolHero.svelte';
	import PositionTriptych from '$lib/components/sections/PositionTriptych.svelte';
	import ToolFaq from '$lib/components/sections/ToolFaq.svelte';
	import ClosingCta from '$lib/components/sections/ClosingCta.svelte';
	import { generateBreadcrumbs } from '$lib/config/seo';
	import {
		initScrollAnimations,
		initStaggeredScrollAnimations
	} from '$lib/utils/scroll-animations';
	import { compassStats, promises, demoDecision, steps, takeaways, pilotPoints, faq } from './data';

	const breadcrumbs = generateBreadcrumbs('compass');

	// Only what the page states: free during the pilot, used in a browser.
	const softwareJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'RCOS Compass',
		applicationCategory: 'BusinessApplication',
		applicationSubCategory: 'Governance and decision-making',
		operatingSystem: 'Web browser',
		url: `${compassStats.url}/`,
		description:
			'Helps a community work through the RCOS Standard together, decide by consent and keep a record of every decision.',
		isAccessibleForFree: true,
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'USD',
			description: 'Free during the pilot'
		},
		publisher: {
			'@type': 'Organization',
			name: 'EcoHubs.community',
			url: 'https://ecohubs.community'
		}
	};

	onMount(() => {
		initScrollAnimations('[data-scroll-animate]', { threshold: 0.15 });
		initStaggeredScrollAnimations('[data-scroll-stagger]', {
			threshold: 0.15,
			staggerDelay: 0.08
		});
	});
</script>

<SEO
	title="RCOS Compass: write down how your community decides | EcoHubs"
	description="Work through the RCOS Standard together, decide by consent and keep a record of every decision. Export your rulebook any time. Free during the pilot."
	ogImage="/og-tool-compass.jpg"
	ogImageAlt="RCOS Compass: find your way to agreements everyone can live with"
	{breadcrumbs}
	jsonLd={softwareJsonLd}
/>

<ToolHero
	{breadcrumbs}
	kicker="The Rulebook · how a community writes down what it agreed"
	{promises}
>
	{#snippet headline()}
		Write down what you agreed, <em class="font-story text-ecohubs-primary font-normal italic"
			>and why.</em
		>
	{/snippet}
	{#snippet intro()}
		<strong class="font-semibold">RCOS Compass</strong> helps a community work through the RCOS
		Standard together, one open question at a time, and keeps a record of every decision:
		<em class="font-story text-ecohubs-primary italic"
			>who was there, what was agreed, and when to look at it again.</em
		>
	{/snippet}
	{#snippet detail()}
		Bring the documents you already have, or start with a blank page. Compass shows which parts of
		the Standard they already answer and which are still open. At the end you have a written
		rulebook you can export or publish.
	{/snippet}
	{#snippet actions()}
		<a
			href={compassStats.accessHref}
			class="bg-ecohubs-dark hover:bg-ecohubs-deep inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium text-white transition-colors"
		>
			Ask for pilot access
		</a>
		<a
			href="#how"
			class="hover:border-ecohubs-dark hover:text-ecohubs-dark inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-7 py-3.5 font-medium text-stone-800 transition-colors"
		>
			See how it works
		</a>
	{/snippet}
	{#snippet aside()}
		<!-- The shape of a record Compass keeps. The group and the decision are
		     invented; the fields are the real ones. -->
		<div
			class="soft-shadow mx-auto max-w-[480px] rounded-[28px] border border-stone-200/90 bg-white p-6 sm:p-7"
		>
			<p class="font-mono text-[10.5px] tracking-[0.14em] text-stone-500 uppercase">
				Compass · example decision · illustrative
			</p>
			<div class="mt-4 flex items-center justify-between gap-3">
				<span class="font-mono text-xs tracking-[0.12em] text-emerald-700 uppercase"
					>{demoDecision.number}</span
				>
				<span class="text-ecohubs-dark rounded-full bg-emerald-50 px-3 py-1 font-mono text-[12px]"
					>Passed</span
				>
			</div>
			<p class="font-serif text-ecohubs-deep mt-2 text-[25px] leading-tight">
				{demoDecision.title}
			</p>
			<p class="mt-1.5 text-[14.5px] text-stone-600">Answers {demoDecision.answers}</p>

			<dl class="mt-5 grid grid-cols-3 gap-2 border-t border-stone-100 pt-4">
				{#each demoDecision.round as part (part.label)}
					<div>
						<dt class="font-mono text-[10.5px] tracking-[0.12em] text-stone-500 uppercase">
							{part.label}
						</dt>
						<dd class="font-serif text-ecohubs-deep mt-0.5 text-2xl">{part.count}</dd>
					</div>
				{/each}
			</dl>

			<dl class="mt-4 grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-stone-100 pt-4">
				<div>
					<dt class="font-mono text-[10.5px] tracking-[0.12em] text-stone-500 uppercase">
						Present
					</dt>
					<dd class="mt-0.5 text-[14.5px] text-stone-800">{demoDecision.present}</dd>
				</div>
				<div>
					<dt class="font-mono text-[10.5px] tracking-[0.12em] text-stone-500 uppercase">Review</dt>
					<dd class="mt-0.5 text-[14.5px] text-stone-800">{demoDecision.review}</dd>
				</div>
			</dl>

			<p class="mt-5 font-mono text-xs tracking-[0.12em] text-emerald-700 uppercase">Reason</p>
			<p class="font-story mt-1.5 text-[17px] leading-normal text-stone-800 italic">
				{demoDecision.reason}
			</p>

			<div class="mt-5 flex items-center justify-between gap-3 text-[13px] text-stone-500">
				<span>A real record is written by your group</span>
				<a
					href={compassStats.url}
					target="_blank"
					rel="noopener noreferrer"
					class="no-external-decoration text-ecohubs-dark shrink-0 font-medium hover:underline"
					>Open ↗</a
				>
			</div>
		</div>
	{/snippet}
</ToolHero>

<!-- Where the rules live now -->
<section class="py-24 md:py-28">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-[72px] lg:px-8">
		<div data-scroll-animate class="min-w-0 lg:col-span-5">
			<div class="kicker mb-4 text-emerald-700">Where the rules live now</div>
			<h2 class="font-serif text-ecohubs-deep text-4xl leading-tight md:text-[44px]">
				Most of what a group agreed <em class="font-story text-ecohubs-primary font-normal italic"
					>is in someone's memory.</em
				>
			</h2>
		</div>
		<div data-scroll-animate class="min-w-0 space-y-5 lg:col-span-7 lg:pt-10">
			<p class="text-lg leading-relaxed text-stone-700">
				It sits in old meeting notes, a shared folder and the heads of whoever was in the room. New
				members can't find it. Two people remember the same meeting differently. A rule that was
				meant to be reviewed after a year never is, because nobody wrote down when.
			</p>
			<p class="text-lg leading-relaxed text-stone-700">
				The <a
					href="/rcos"
					class="text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark border-b"
					>RCOS Standard</a
				> lists what a community needs to have decided, layer by layer. Compass is where a group works
				through that list and keeps the answers.
			</p>
		</div>
	</div>
</section>

<!-- How it works -->
<section id="how" class="bg-ecohubs-ivory scroll-mt-24 border-y border-stone-200 py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate class="max-w-3xl">
			<div class="kicker mb-4 text-emerald-700">How it works</div>
			<h2 class="font-serif text-ecohubs-deep text-4xl leading-tight md:text-[44px]">
				Five steps, <em class="font-story text-ecohubs-primary font-normal italic"
					>one open question at a time.</em
				>
			</h2>
		</div>

		<div data-scroll-stagger class="mt-12 grid gap-x-9 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
			{#each steps as step (step.number)}
				<article class="border-ecohubs-dark border-t-2 pt-5">
					<div class="font-serif text-[40px] leading-none text-emerald-800/35">{step.number}</div>
					<h3 class="font-serif text-ecohubs-deep mt-4 mb-2.5 text-[22px] leading-snug">
						{step.title}
					</h3>
					<p class="text-base leading-relaxed text-stone-700">{step.body}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- What you take away, and who it is for -->
<section class="py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate class="max-w-3xl">
			<div class="kicker mb-4 text-emerald-700">What you take away</div>
			<h2 class="font-serif text-ecohubs-deep text-4xl leading-tight md:text-[44px]">
				A rulebook, a public page <em class="font-story text-ecohubs-primary font-normal italic"
					>and the full history.</em
				>
			</h2>
		</div>

		<div data-scroll-stagger class="mt-11 grid gap-5 md:grid-cols-3">
			{#each takeaways as item (item.title)}
				<article class="rounded-3xl border border-stone-200/80 bg-white px-7 pt-7 pb-8">
					<h3 class="font-serif text-ecohubs-deep text-[22px] leading-snug">{item.title}</h3>
					<p class="mt-2.5 text-base leading-relaxed text-stone-600">{item.body}</p>
				</article>
			{/each}
		</div>

		<div
			data-scroll-animate
			class="mt-20 grid gap-8 border-t border-stone-200 pt-14 lg:grid-cols-12 lg:gap-[72px]"
		>
			<div class="min-w-0 lg:col-span-5">
				<div class="kicker mb-4 text-emerald-700">Who it's for</div>
				<h2 class="font-serif text-ecohubs-deep text-3xl leading-tight md:text-4xl">
					Made for shared land, <em class="font-story text-ecohubs-primary font-normal italic"
						>useful wherever people share something.</em
					>
				</h2>
			</div>
			<p class="min-w-0 text-lg leading-relaxed text-stone-700 lg:col-span-7 lg:pt-10">
				Ecovillages, cohousing groups and land trusts, and groups still looking for their land. It
				also works for housing and worker co-ops, community gardens, makerspaces, mutual-aid
				networks, parent collectives and online communities.
			</p>
		</div>
	</div>
</section>

<!-- The pilot -->
<section class="bg-ecohubs-ivory border-y border-stone-200 py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate class="max-w-3xl">
			<div class="kicker mb-4 text-emerald-700">The pilot</div>
			<h2 class="font-serif text-ecohubs-deep text-4xl leading-tight md:text-[44px]">
				What joining <em class="font-story text-ecohubs-primary font-normal italic"
					>the pilot means.</em
				>
			</h2>
		</div>

		<CaveatPanel
			data-scroll-animate
			class="mt-11"
			kicker="Before you ask for access"
			marker="→"
			items={pilotPoints}
			columns={2}
			note="The pilot terms are a draft that a lawyer hasn't reviewed yet. You can read them on the Compass site."
		/>

		<a
			data-scroll-animate
			href={compassStats.termsUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="no-external-decoration text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark mt-7 inline-block border-b pb-1 font-medium"
		>
			Read the pilot terms ↗
		</a>
	</div>
</section>

<PositionTriptych
	variant="separate"
	kicker="Where it fits in the ecosystem"
	lead="The Standard says what a community needs to decide. Compass is where a group decides it, and VoteCast is where a decision can be made official."
	cards={[
		{
			kicker: '01 · RCOS Standard',
			title: 'What a community needs to decide.',
			body: 'Seven layers, from purpose and membership to conflict and change. Free to read and use.',
			cta: 'About the RCOS Standard →',
			href: '/rcos'
		},
		{
			kicker: '02 · RCOS Compass',
			title: 'Where a group decides it.',
			body: 'A group works through the Standard one open question at a time and records each decision.',
			cta: 'Ask for pilot access →',
			href: compassStats.accessHref,
			here: true
		},
		{
			kicker: '03 · VoteCast',
			title: 'Where a decision becomes official.',
			body: 'Six voting methods. Its Common Ground vote shows where a group already agrees before the discussion starts.',
			cta: 'About VoteCast →',
			href: '/votecast'
		}
	]}
>
	{#snippet headline()}
		Where it sits <em class="font-story text-ecohubs-primary font-normal italic"
			>among the tools.</em
		>
	{/snippet}
</PositionTriptych>

<ToolFaq items={faq} allHref="/faq#tools-compass">
	{#snippet headline()}
		About Compass, <em class="font-story text-ecohubs-primary font-normal italic">specifically.</em>
	{/snippet}
</ToolFaq>

<ClosingCta kicker="Join the pilot" leadStyle="body" footnote={promises.join(' · ')}>
	{#snippet headline()}
		Bring your group's documents,
		<em class="font-story font-normal text-emerald-300 italic">or a blank page.</em>
	{/snippet}
	{#snippet lead()}
		Tell us a little about your community, and we'll set it up with you.
	{/snippet}
	{#snippet actions()}
		<a
			href={compassStats.accessHref}
			class="bg-ecohubs-ivory text-ecohubs-deep inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium transition-colors hover:bg-white"
		>
			Ask for pilot access
		</a>
		<a
			href="/rcos"
			class="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-300/40 px-7 py-3.5 font-medium text-emerald-50 transition-colors hover:bg-emerald-900/40"
		>
			Read the RCOS Standard
		</a>
	{/snippet}
</ClosingCta>
