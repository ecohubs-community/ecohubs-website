<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { prefersReducedMotion } from '$lib/utils/animations';
	import {
		initScrollAnimations,
		initStaggeredScrollAnimations
	} from '$lib/utils/scroll-animations';
	import StewardsDiagram from './StewardsDiagram.svelte';
	import { stewards, asks, gives, areas, steps, ECOHUBS_OS_URL, DISCORD_URL } from './data';

	const breadcrumbs = [
		{ name: 'Home', url: 'https://ecohubs.community/' },
		{ name: 'Community', url: 'https://ecohubs.community/membership' },
		{ name: 'Organization', url: 'https://ecohubs.community/organization' }
	];

	const PRIMARY =
		'bg-ecohubs-dark hover:bg-ecohubs-deep inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium text-white transition-colors';
	const SECONDARY =
		'hover:border-ecohubs-dark inline-flex items-center justify-center rounded-full border border-stone-300 bg-transparent px-7 py-3.5 font-medium text-stone-800 transition-colors';
	const TERTIARY =
		'text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark border-b pb-0.5 font-medium transition-colors';
	const KICKER = 'kicker font-mono font-medium text-emerald-700';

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
	title="The EcoHubs Organization and its Stewards"
	description="The small group of Stewards who run EcoHubs day to day: who they are, what the work asks and gives, and how members can become one."
	ogImage="/og-default.jpg"
	{breadcrumbs}
/>

<!-- ═══════════════════════════════════════════════════════════════════
     1. OPENING
═══════════════════════════════════════════════════════════════════ -->
<section class="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
			<div class="lg:col-span-7">
				<div data-scroll-animate class="mb-6 flex flex-wrap items-start justify-between gap-4">
					<p class={KICKER}>EcoHubs Organization</p>
					<Breadcrumbs items={breadcrumbs} />
				</div>

				<h1
					data-scroll-animate
					class="text-ecohubs-deep font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl"
				>
					The people who
					<em class="font-story text-ecohubs-primary font-normal italic">keep EcoHubs running</em>
				</h1>

				<p
					data-scroll-animate
					class="mt-8 max-w-2xl text-lg leading-relaxed text-stone-800 md:text-xl"
				>
					The EcoHubs Organization is the small group of Stewards who run EcoHubs day to day. They
					plan the work and do most of it: the calls and workshops, the RCOS Standard, the tools and
					the website. They also write the funding applications, build partnerships, run the social
					media and represent EcoHubs at events.
				</p>
				<p data-scroll-animate class="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700">
					Every Steward started as a member of the EcoHubs Online Community. If you are a member and
					want to take on more, this page explains what that involves.
				</p>

				<div data-scroll-animate class="mt-10 flex flex-col gap-3 sm:flex-row">
					<a href="/contact?topic=steward" class={PRIMARY}>Talk to a Steward</a>
					<a href={ECOHUBS_OS_URL} class={SECONDARY}>Member login</a>
				</div>
			</div>

			<div data-scroll-animate class="mx-auto w-full max-w-xl lg:col-span-5">
				<StewardsDiagram />
			</div>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     2. THE STEWARDS TODAY
═══════════════════════════════════════════════════════════════════ -->
<section class="border-t border-stone-200 py-20 md:py-24">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<h2 data-scroll-animate class="text-ecohubs-deep font-serif text-4xl leading-tight md:text-5xl">
			The Stewards today
		</h2>

		<div data-scroll-stagger class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
			{#each stewards as steward (steward.name)}
				<figure
					class="soft-shadow m-0 flex items-center gap-5 rounded-3xl border border-stone-200/80 bg-white p-6"
				>
					<enhanced:img
						src={steward.photo}
						alt={steward.alt}
						sizes="96px"
						class="h-24 w-24 flex-none rounded-full object-cover"
						style="object-position: {steward.position}"
					/>
					<figcaption class="min-w-0">
						<span class="text-ecohubs-deep block font-serif text-2xl leading-tight">
							{steward.name}
						</span>
						<span
							class="mt-1.5 block font-mono text-[11px] leading-relaxed tracking-[0.12em] text-stone-600 uppercase"
						>
							{steward.place} · {steward.role}
						</span>
					</figcaption>
				</figure>
			{/each}

			<!-- An honest empty seat: our next Steward, not an invented one. -->
			<div
				class="flex items-start gap-5 rounded-3xl border-[1.5px] border-dashed border-stone-400 p-6"
			>
				<span
					aria-hidden="true"
					class="block h-24 w-24 flex-none rounded-full border-[1.5px] border-dashed border-stone-400"
				></span>
				<div class="flex min-w-0 flex-col gap-2">
					<p class="font-mono text-[11px] tracking-[0.16em] text-stone-600 uppercase">
						Our next Steward
					</p>
					<p class="text-ecohubs-deep font-serif text-xl leading-snug">
						We are still a small group, and we would love your help.
					</p>
					<p class="mt-1 text-[15px]">
						<a href="/contact?topic=steward" class={TERTIARY}>Talk to a Steward →</a>
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     3. WHAT STEWARDING ASKS AND GIVES
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-ivory border-t border-stone-200 py-20 md:py-24">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<h2
			data-scroll-animate
			class="text-ecohubs-deep max-w-3xl font-serif text-4xl leading-tight md:text-5xl"
		>
			What stewarding asks and gives
		</h2>

		<div class="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
			<div
				data-scroll-animate
				class="bg-ecohubs-base rounded-3xl border border-stone-200/80 px-7 pt-6 pb-2"
			>
				<p class="mb-1.5 font-mono text-[11px] tracking-[0.16em] text-stone-600 uppercase">
					It asks
				</p>
				{#each asks as item (item.title)}
					<div class="flex gap-5 border-t border-stone-200 py-5">
						<Icon icon={item.icon} class="text-ecohubs-dark h-9 w-9 flex-none" aria-hidden="true" />
						<div class="min-w-0">
							<h3 class="text-ecohubs-deep font-serif text-[22px] leading-snug">{item.title}</h3>
							<p class="mt-1.5 text-base leading-relaxed text-stone-800">{item.body}</p>
						</div>
					</div>
				{/each}
			</div>

			<div data-scroll-animate class="pt-6 pb-2">
				<p class="mb-1.5 font-mono text-[11px] tracking-[0.16em] text-stone-600 uppercase">
					It gives you
				</p>
				{#each gives as item (item.title)}
					<div class="flex gap-5 border-t border-stone-200 py-5">
						<Icon icon={item.icon} class="text-ecohubs-dark h-9 w-9 flex-none" aria-hidden="true" />
						<div class="min-w-0">
							<h3 class="text-ecohubs-deep font-serif text-[22px] leading-snug">{item.title}</h3>
							<p class="mt-1.5 text-base leading-relaxed text-stone-800">{item.body}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     4. WHERE HELP IS NEEDED
═══════════════════════════════════════════════════════════════════ -->
<section class="border-t border-stone-200 py-20 md:py-24">
	<div class="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-3 lg:gap-16 lg:px-8">
		<div data-scroll-animate>
			<h2 class="text-ecohubs-deep font-serif text-4xl leading-tight md:text-5xl">
				Pick an area to help with
			</h2>
			<p class="mt-5 text-lg leading-relaxed text-stone-700">
				These are the areas the Stewards look after today. We always welcome help with any of them,
				and a new Steward can take one on as their own.
			</p>
		</div>

		<ul data-scroll-stagger class="grid content-start gap-3 sm:grid-cols-2 lg:col-span-2">
			{#each areas as area (area)}
				<li
					class="text-ecohubs-text rounded-2xl border border-stone-200/80 bg-white px-5 py-4 text-base leading-normal"
				>
					{area}
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     5. HOW TO BECOME A STEWARD
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-ivory border-t border-stone-200 py-20 md:py-24">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<p data-scroll-animate class="{KICKER} mb-4">How to become a Steward</p>
		<h2 data-scroll-animate class="text-ecohubs-deep font-serif text-4xl leading-tight md:text-5xl">
			It starts with a conversation
		</h2>
		<p data-scroll-animate class="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">
			EcoHubs is still being built, mostly in the Stewards' spare time, and the way we work changes
			as we learn. When you offer to take on an area, we ask whether the plan is good enough to
			start and safe enough to try, and we adjust it together from there.
		</p>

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
						<p class="mt-2 text-base leading-relaxed text-stone-800">
							{#if step.body}
								{step.body}
							{:else}
								Tell a Steward what you would like to take on and how much time you have. Use the
								<a href="/contact?topic=steward" class={TERTIARY}>contact form</a>, or send any
								Steward a message on
								<a
									href={DISCORD_URL}
									target="_blank"
									rel="noopener noreferrer"
									class="no-external-decoration {TERTIARY}">Discord</a
								>.
							{/if}
						</p>
					</li>
				{/each}
			</ol>
		</div>

		<div data-scroll-animate class="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
			<a href="/contact?topic=steward" class={PRIMARY}>Talk to a Steward</a>
			<p class="text-[15px] text-stone-700">
				Not a member yet? <a href="/join" class={TERTIARY}>Apply first →</a>
			</p>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     6. PARTNERS AND FUNDERS
═══════════════════════════════════════════════════════════════════ -->
<section class="border-t border-stone-200 py-20 md:py-24">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div
			data-scroll-animate
			class="soft-shadow grid gap-8 rounded-3xl border border-stone-200/80 bg-white p-8 md:p-10 lg:grid-cols-3 lg:gap-16"
		>
			<div>
				<p class="{KICKER} mb-4">Partners and funders</p>
				<h2 class="text-ecohubs-deep font-serif text-3xl leading-tight md:text-4xl">
					Who you would be working with
				</h2>
			</div>
			<div class="lg:col-span-2">
				<p class="text-lg leading-relaxed text-stone-800">
					If you are thinking of a partnership, a pilot or funding, you will be talking to the
					Stewards. Private funding covers hosting and core costs today, and we welcome grants and
					donations that keep the tools free for the communities that use them.
				</p>
				<p class="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
					<a href="/contact" class={TERTIARY}>Start a conversation →</a>
					<a href="/ecosystem" class={TERTIARY}>What we run →</a>
				</p>
			</div>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     7. MEMBER LOGIN
═══════════════════════════════════════════════════════════════════ -->
<section class="border-t border-stone-200">
	<div
		class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-7 lg:px-8"
	>
		<p class="flex items-center gap-3.5 text-base text-stone-700">
			<Icon icon="tabler:key" class="text-ecohubs-dark h-7 w-7 flex-none" aria-hidden="true" />
			<span
				>Already a member or Steward? Log in to ecohubsOS to vote or to find the task board.</span
			>
		</p>
		<a
			href={ECOHUBS_OS_URL}
			class="hover:border-ecohubs-dark inline-flex items-center justify-center rounded-full border border-stone-300 bg-transparent px-6 py-2.5 text-[15px] font-medium text-stone-800 transition-colors"
		>
			Log in to ecohubsOS
		</a>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     8. CLOSING
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-deep text-stone-200">
	<div class="mx-auto max-w-4xl px-6 py-24 text-center md:py-28 lg:px-8">
		<h2
			data-scroll-animate
			class="text-ecohubs-base mx-auto max-w-3xl font-serif text-4xl leading-tight md:text-5xl"
		>
			Tell a Steward what you would like to take on
		</h2>
		<p data-scroll-animate class="mx-auto mt-4 max-w-xl text-lg leading-relaxed">
			They will set up a call and answer your questions about the work.
		</p>
		<div data-scroll-animate class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
			<a
				href="/contact?topic=steward"
				class="bg-ecohubs-ivory text-ecohubs-deep inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium transition-colors hover:bg-white"
			>
				Talk to a Steward
			</a>
			<a
				href="/membership"
				class="text-ecohubs-base hover:border-ecohubs-ivory inline-flex items-center justify-center rounded-full border border-ecohubs-ivory/35 px-7 py-3.5 font-medium transition-colors"
			>
				Join the Online Community
			</a>
		</div>
	</div>
</section>
