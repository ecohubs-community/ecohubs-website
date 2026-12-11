<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import CaveatPanel from '$lib/components/CaveatPanel.svelte';
	import ToolHero from '$lib/components/sections/ToolHero.svelte';
	import StanceCards from '$lib/components/sections/StanceCards.svelte';
	import PositionTriptych from '$lib/components/sections/PositionTriptych.svelte';
	import ToolFaq from '$lib/components/sections/ToolFaq.svelte';
	import ClosingCta from '$lib/components/sections/ClosingCta.svelte';
	import { generateBreadcrumbs } from '$lib/config/seo';
	import {
		initScrollAnimations,
		initStaggeredScrollAnimations
	} from '$lib/utils/scroll-animations';
	import {
		seekingStats,
		promises,
		demoMatch,
		blockers,
		whatItIs,
		whatItIsNot,
		steps,
		questions,
		anatomy,
		cannotKnow,
		faq
	} from './data';

	const breadcrumbs = generateBreadcrumbs('seeking');

	onMount(() => {
		initScrollAnimations('[data-scroll-animate]', { threshold: 0.15 });
		initStaggeredScrollAnimations('[data-scroll-stagger]', {
			threshold: 0.15,
			staggerDelay: 0.08
		});
	});
</script>

<SEO
	title="Seeking.Community: find a community that fits | EcoHubs"
	description="You don't have to start a community to live in one. Write where you want to land, and honest matches, each checked by a person, come back within {seekingStats.turnaround}."
	ogImage="/og-tool-seeking.jpg"
	ogImageAlt="Seeking.Community: a soft landing for people stepping off the track"
	{breadcrumbs}
/>

<ToolHero {breadcrumbs} kicker="The Door · for people who want to arrive" {promises}>
	{#snippet headline()}
		You don't have to build one.
		<em class="font-story text-ecohubs-primary font-normal italic">You have to find it.</em>
	{/snippet}
	{#snippet intro()}
		<strong class="font-semibold">Seeking.Community</strong> is a free matchmaker for people who
		want to join an intentional community that already exists, such as an ecovillage, a cohousing
		group or a land project. You answer {seekingStats.questionCount} questions in your own words, and
		<em class="font-story text-ecohubs-primary italic">a person checks every match</em> before it reaches
		you.
	{/snippet}
	{#snippet detail()}
		Within {seekingStats.turnaround} you get a few places that fit, each with what we could not confirm
		written next to what we could. No community can pay to rank higher.
	{/snippet}
	{#snippet actions()}
		<a
			href={seekingStats.intakeUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="no-external-decoration bg-ecohubs-dark hover:bg-ecohubs-deep inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium text-white transition-colors"
		>
			Tell them where you want to land <span aria-hidden="true">↗</span>
		</a>
		<a
			href="#what-comes-back"
			class="hover:border-ecohubs-dark hover:text-ecohubs-dark inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-7 py-3.5 font-medium text-stone-800 transition-colors"
		>
			See what comes back
		</a>
	{/snippet}
	{#snippet aside()}
		<!-- The card a seeker receives. The community is invented; the card's
		     shape, and especially the "still to confirm" line, is the real one. -->
		<div
			class="soft-shadow mx-auto max-w-[480px] rounded-[28px] border border-stone-200/90 bg-white p-6 sm:p-7"
		>
			<p class="font-mono text-[10.5px] tracking-[0.14em] text-stone-500 uppercase">
				Seeking · example match · illustrative
			</p>
			<div class="mt-4 flex items-center justify-between gap-3">
				<span class="font-serif text-ecohubs-deep text-[27px] leading-tight">{demoMatch.name}</span>
				<span class="text-ecohubs-dark rounded-full bg-emerald-50 px-3 py-1 font-mono text-[13px]"
					>{demoMatch.score}</span
				>
			</div>
			<p class="mt-1 text-[14.5px] text-stone-600">{demoMatch.type} · {demoMatch.location}</p>

			<p class="mt-5 font-mono text-xs tracking-[0.12em] text-emerald-700 uppercase">
				Why {demoMatch.name}
			</p>
			<p class="font-story mt-1.5 text-[17px] leading-normal text-stone-800 italic">
				{demoMatch.why}
			</p>

			<dl class="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-stone-100 pt-4">
				{#each demoMatch.known as attr (attr.label)}
					<div>
						<dt class="font-mono text-[10.5px] tracking-[0.12em] text-stone-500 uppercase">
							{attr.label}
						</dt>
						<dd class="mt-0.5 text-[14.5px] text-stone-800">{attr.value}</dd>
					</div>
				{/each}
			</dl>

			<p class="mt-5 rounded-2xl bg-amber-50 px-3.5 py-3 text-sm leading-normal text-amber-900">
				<span class="font-semibold">Still to confirm:</span>
				{demoMatch.unknown.join(' · ')}
			</p>

			<div class="mt-4 flex items-center justify-between gap-3 text-[13px] text-stone-500">
				<span>A real match is written against your answers</span>
				<a
					href={seekingStats.url}
					target="_blank"
					rel="noopener noreferrer"
					class="no-external-decoration text-ecohubs-dark shrink-0 font-medium hover:underline"
					>Open ↗</a
				>
			</div>
		</div>
	{/snippet}
</ToolHero>

<!-- What stops people -->
<section class="py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate class="max-w-3xl">
			<div class="kicker mb-4 text-emerald-700">What actually stops people</div>
			<h2 class="font-serif text-ecohubs-deep text-4xl leading-tight md:text-[44px]">
				Wanting it <em class="font-story text-ecohubs-primary font-normal italic"
					>was never the hard part.</em
				>
			</h2>
			<p class="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">
				Almost everyone who writes in already knows they want to live differently. What stops them
				is finding a place and checking it.
			</p>
		</div>

		<div data-scroll-stagger class="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
			{#each blockers as blocker (blocker.number)}
				<article class="rounded-3xl border border-stone-200/80 bg-white px-7 pt-7 pb-8">
					<div class="font-mono text-xs tracking-[0.14em] text-emerald-700">{blocker.number}</div>
					<h3 class="font-serif text-ecohubs-deep mt-3.5 mb-2.5 text-[22px] leading-snug">
						{blocker.title}
					</h3>
					<p class="text-base leading-relaxed text-stone-600">{blocker.body}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- How it works -->
<section class="bg-ecohubs-ivory border-y border-stone-200 py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate class="max-w-3xl">
			<div class="kicker mb-4 text-emerald-700">How it works</div>
			<h2 class="font-serif text-ecohubs-deep text-4xl leading-tight md:text-[44px]">
				A conversation about <em class="font-story text-ecohubs-primary font-normal italic"
					>where you want to land.</em
				>
			</h2>
		</div>

		<div data-scroll-stagger class="mt-12 grid gap-9 md:grid-cols-3">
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

		<div data-scroll-animate class="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
			<a
				href={seekingStats.intakeUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="no-external-decoration bg-ecohubs-dark hover:bg-ecohubs-deep inline-flex items-center justify-center gap-2 self-start rounded-full px-7 py-3.5 font-medium text-white transition-colors"
			>
				Start writing <span aria-hidden="true">↗</span>
			</a>
			<a
				href="/csi"
				class="text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark self-start border-b pb-1 font-medium"
			>
				Want to start one instead? Read about CSI →
			</a>
		</div>
	</div>
</section>

<!-- The ten questions -->
<section class="py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div data-scroll-animate class="max-w-3xl">
			<div class="kicker mb-4 text-emerald-700">What it asks you</div>
			<h2 class="font-serif text-ecohubs-deep text-4xl leading-tight md:text-[44px]">
				Ten questions, <em class="font-story text-ecohubs-primary font-normal italic"
					>and none of them are filters.</em
				>
			</h2>
			<p class="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">
				This is what we read before we go looking. It takes about twenty minutes, and nobody can be
				matched on something they were never asked about.
			</p>
		</div>

		<div data-scroll-stagger class="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
			{#each questions as question (question.number)}
				<article
					class="rounded-[20px] border border-stone-200/80 bg-white px-[22px] pt-[22px] pb-6"
				>
					<div class="font-mono text-xs tracking-[0.14em] text-stone-400">{question.number}</div>
					<h3 class="font-serif text-ecohubs-deep mt-2.5 mb-2 text-[19px] leading-snug">
						{question.label}
					</h3>
					<p class="text-[15px] leading-relaxed text-stone-600">{question.body}</p>
				</article>
			{/each}
		</div>

		<p data-scroll-animate class="mt-7 max-w-2xl text-base leading-relaxed text-stone-600">
			You answer in your own words, and nobody is scored. "I don't know yet" is a good answer to
			several of them.
		</p>
	</div>
</section>

<!-- What comes back -->
<section id="what-comes-back" class="scroll-mt-24 border-t border-stone-200 py-24 md:py-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div class="grid gap-12 lg:grid-cols-12 lg:gap-[72px]">
			<div data-scroll-animate class="min-w-0 lg:col-span-5">
				<div class="kicker mb-4 text-emerald-700">What comes back</div>
				<h2 class="font-serif text-ecohubs-deep text-4xl leading-tight md:text-[44px]">
					A few places, and <em class="font-story text-ecohubs-primary font-normal italic"
						>what we don't know about them.</em
					>
				</h2>
				<p class="mt-5 text-lg leading-relaxed text-stone-700">
					Each match is a single card. The top says what the place is, the middle says why it fits
					what you wrote, and the bottom names what could not be checked.
				</p>
			</div>

			<div data-scroll-stagger class="min-w-0 border-b border-stone-200 lg:col-span-7">
				{#each anatomy as part (part.kicker)}
					<article class="border-t border-stone-200 py-[22px]">
						<p class="font-mono text-[11px] tracking-[0.14em] text-emerald-700 uppercase">
							{part.kicker}
						</p>
						<h3 class="font-serif text-ecohubs-deep mt-2 mb-1.5 text-[21px] leading-snug">
							{part.title}
						</h3>
						<p class="text-base leading-relaxed text-stone-600">{part.body}</p>
					</article>
				{/each}
			</div>
		</div>

		<CaveatPanel
			data-scroll-animate
			class="mt-14"
			kicker="What we can't know for you"
			items={cannotKnow}
			columns={2}
			note="A match is a strong lead and saves months of searching. The visit is still yours to make, and so is the decision."
		/>
	</div>
</section>

<StanceCards
	kicker="What Seeking.Community is, and isn't"
	lead="A free service that helps you find something is often making its money somewhere you cannot see. So here is exactly what this one does."
	isItems={whatItIs}
	isNotItems={whatItIsNot}
>
	{#snippet headline()}
		A search that starts <em class="font-story text-ecohubs-primary font-normal italic"
			>from your own words.</em
		>
	{/snippet}
</StanceCards>

<PositionTriptych
	variant="separate"
	kicker="Where it fits in the ecosystem"
	lead="Almost everything else EcoHubs builds is for people starting a community. This one is for people who want to live in one."
	cards={[
		{
			kicker: '01 · CSI',
			title: 'Where a new one could begin.',
			body: 'An open map of the law, the land, the water and the welcome, for people who want to start a community.',
			cta: 'About CSI →',
			href: '/csi'
		},
		{
			kicker: '02 · Seeking.Community',
			title: 'Where an existing one already is.',
			body: `Points you toward real communities that fit what you wrote, each checked by a person. Free, usually within ${seekingStats.turnaround}.`,
			cta: 'Open Seeking.Community ↗',
			href: seekingStats.url,
			external: true,
			here: true
		},
		{
			kicker: '03 · RCOS Standard',
			title: 'What holds it together once you arrive.',
			body: 'Whichever community you land in, the same things decide whether it lasts: how decisions get made, how conflict is repaired, how care is shared.',
			cta: 'About the RCOS Standard →',
			href: '/rcos'
		}
	]}
>
	{#snippet headline()}
		Where it sits <em class="font-story text-ecohubs-primary font-normal italic"
			>among the tools.</em
		>
	{/snippet}
</PositionTriptych>

<ToolFaq items={faq} allHref="/faq#tools-seeking">
	{#snippet headline()}
		What people ask <em class="font-story text-ecohubs-primary font-normal italic"
			>before they write</em
		>
	{/snippet}
</ToolFaq>

<ClosingCta kicker="Free, and honest" leadStyle="body" footnote={promises.join(' · ')}>
	{#snippet headline()}
		You don't have to know where you're going.
		<em class="font-story font-normal text-emerald-300 italic">You only have to begin.</em>
	{/snippet}
	{#snippet lead()}
		Write where you want to land. We search, a person checks every match, and you hear back within
		{seekingStats.turnaround}, at no cost.
	{/snippet}
	{#snippet actions()}
		<a
			href={seekingStats.intakeUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="no-external-decoration bg-ecohubs-ivory text-ecohubs-deep inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium transition-colors hover:bg-white"
		>
			Tell them where you want to land <span aria-hidden="true">↗</span>
		</a>
		<a
			href={seekingStats.url}
			target="_blank"
			rel="noopener noreferrer"
			class="no-external-decoration inline-flex items-center justify-center gap-2 rounded-full border border-emerald-300/40 px-7 py-3.5 font-medium text-emerald-50 transition-colors hover:bg-emerald-900/40"
		>
			Read the site first <span aria-hidden="true">↗</span>
		</a>
	{/snippet}
</ClosingCta>
