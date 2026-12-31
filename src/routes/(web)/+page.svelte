<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import StartHere from '$lib/components/sections/StartHere.svelte';
	// Generated illustrations, not photos of real people or places: alt text
	// describes the scene and never calls anyone a member.
	import StreetImage from '$lib/assets/home/suburban-street.webp?enhanced';
	import MealImage from '$lib/assets/home/shared-meal.webp?enhanced';
	import CallImage from '$lib/assets/home/online-call.webp?enhanced';
	import HeroImage from '$lib/assets/home/hands-on-tree.webp?enhanced';
	import {
		rcosWorkshop,
		nextSession,
		sessionState,
		formatShortDate
	} from '$lib/config/rcos-workshop';
	import { eventPhase } from '$lib/config/events';
	import { ritualWorkshop } from '$lib/config/ritual-workshop';
	import HappeningNow from './home/HappeningNow.svelte';
	import NewsletterSignup from './home/NewsletterSignup.svelte';
	import {
		heroQuote,
		memberFaces,
		purposeCards,
		partners,
		partnersHeading,
		STORIES_HREF,
		type Segment
	} from './data';

	let { data } = $props();

	// The next workshop session drives the hero's event line and the
	// "Happening now" card. It starts from the server's render time so
	// hydration matches the cached HTML, then follows the reader's clock, so a
	// session drops off once it is over without a reload.
	let now = $state(new Date(data.renderedAt));
	const next = $derived(nextSession(now));
	const nextLive = $derived(next ? sessionState(next, now) === 'live' : false);

	// The one-off workshop gets its own teaser at the top of the hero until it ends.
	const ritualPhase = $derived(eventPhase(ritualWorkshop, now));

	// Nothing on this page animates on scroll. The hero fades in once on load
	// (the CSS `hero-rise` cascade in layout.css), and that is all.
	onMount(() => {
		now = new Date();
		const tick = setInterval(() => (now = new Date()), 60_000);
		return () => clearInterval(tick);
	});

	const TERTIARY =
		'font-medium text-ecohubs-dark border-b border-ecohubs-dark/40 hover:border-ecohubs-dark pb-1 transition-colors';
	const ON_DARK =
		'text-ecohubs-base underline decoration-ecohubs-light/50 underline-offset-[3px] hover:decoration-ecohubs-light';
	const PRIMARY =
		'inline-flex items-center justify-center rounded-full bg-ecohubs-dark px-7 py-3.5 font-medium text-white transition-colors hover:bg-ecohubs-deep';
</script>

{#snippet rich(
	segments: Segment[],
	linkClass: string
)}{#each segments as s, i (i)}{#if typeof s === 'string'}{s}{:else}<a
				href={s.href}
				class={linkClass}>{s.text}</a
			>{/if}{/each}{/snippet}

<SEO
	title="EcoHubs: an online community and open tools for regenerative communities"
	description="Join people building regenerative communities and use open tools to find, start and run one: RCOS, RCOS Compass, CSI, VoteCast and Seeking.Community."
	ogImage="/og-home.jpg"
	breadcrumbs={[{ name: 'Home', url: 'https://ecohubs.community/' }]}
/>

<!-- ═══ 1. HERO ═══════════════════════════════════════════════════════════ -->
<section class="mx-auto max-w-7xl px-6 pt-24 pb-16 md:pt-36 md:pb-20 lg:px-8">
	<div class="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
		<div data-hero-step="0" style="--hero-delay: 0s" class="flex min-w-0 flex-col justify-center">
			{#if ritualPhase !== 'over'}
				<a
					href={ritualWorkshop.path}
					class="group mb-7 flex items-center gap-4 self-start rounded-2xl border border-ecohubs-accent/50 bg-amber-50 px-5 py-3.5 transition-colors hover:border-ecohubs-accent md:mb-9"
				>
					<span class="min-w-0">
						<span class="block text-sm text-stone-700">
							{ritualPhase === 'happening'
								? 'Happening now'
								: `${ritualWorkshop.shortDay}, ${ritualWorkshop.time}`} · free online workshop
						</span>
						<span class="mt-0.5 block font-serif text-xl leading-tight text-ecohubs-deep">
							{ritualWorkshop.name}
						</span>
					</span>
					<span
						aria-hidden="true"
						class="shrink-0 text-xl text-ecohubs-dark transition-transform group-hover:translate-x-0.5"
						>→</span
					>
				</a>
			{/if}
			<p class="mb-4 font-mono text-[11px] tracking-[0.16em] text-stone-600 md:mb-5 md:text-xs">
				ECOHUBS · REGENERATIVE COMMUNITIES
			</p>
			<h1
				class="font-serif text-[38px] leading-[1.08] tracking-tight text-ecohubs-deep sm:text-5xl lg:text-[64px] lg:leading-[1.06]"
			>
				Maybe it isn't <em class="font-story text-ecohubs-primary font-normal italic">you</em>.
				Maybe it's the way we live.
			</h1>
			<p
				class="mt-5 max-w-xl text-base leading-relaxed text-stone-700 sm:text-lg md:mt-7 md:text-[19px]"
			>
				EcoHubs is an online community and a set of open tools for people who want to live in a
				regenerative community, and for the people already building one. We want that way of life to
				become ordinary.
			</p>
			<div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-9">
				<a href="/membership" class={PRIMARY}>Join the Online Community</a>
				<a
					href="/ecosystem"
					class="inline-flex items-center justify-center rounded-full border border-stone-300 bg-transparent px-7 py-3.5 font-medium text-stone-800 transition-colors hover:border-ecohubs-dark"
				>
					See what we're building
				</a>
			</div>
			{#if next?.startsAt}
				<p class="mt-7 text-sm text-stone-600">
					<a
						href="{rcosWorkshop.path}#part-{next.part}"
						class="border-b border-stone-300 pb-0.5 transition-colors hover:border-ecohubs-dark hover:text-ecohubs-dark"
					>
						{nextLive ? 'Live now' : 'Next'}: {rcosWorkshop.name}, Part {next.part} · {nextLive
							? 'join online, free'
							: `${formatShortDate(next.startsAt)} · online, free`}
					</a>
				</p>
			{/if}
		</div>

		<div data-hero-step="0.15" style="--hero-delay: 0.15s" class="flex min-w-0 flex-col gap-4">
			<!-- On a phone the quote comes first, so the photo doesn't push it out of reach. -->
			<!-- `enhanced:img` renders a <picture>, so the wrapper is the flex item. -->
			<div
				class="relative order-2 overflow-hidden rounded-3xl lg:order-1 lg:min-h-[340px] lg:flex-1"
			>
				<enhanced:img
					src={HeroImage}
					alt="Many hands from different people resting together on the trunk of a large tree"
					sizes="(min-width: 1024px) 540px, 100vw"
					fetchpriority="high"
					class="aspect-[4/3] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
				/>
			</div>
			<div
				class="order-1 flex items-start gap-4 rounded-3xl border border-stone-200/80 bg-ecohubs-ivory px-5 py-5 lg:order-2 lg:px-6 lg:py-6"
			>
				<span class="shrink-0">
					<enhanced:img
						src={heroQuote.image}
						alt=""
						sizes="52px"
						class="h-10 w-10 max-w-none rounded-full object-cover object-[50%_45%] md:h-[52px] md:w-[52px]"
					/>
				</span>
				<figure class="min-w-0">
					<blockquote
						class="font-story text-base leading-snug text-stone-900 italic md:text-[19px]"
					>
						<span class="font-story md:hidden">"{heroQuote.short}"</span>
						<span class="hidden font-story md:inline">"{heroQuote.full}"</span>
					</blockquote>
					<figcaption class="mt-2.5 text-[13px] text-stone-600 md:text-sm">
						{heroQuote.name} · {heroQuote.place} ·
						<a href={STORIES_HREF} class="text-ecohubs-dark hover:text-ecohubs-deep">His story →</a>
					</figcaption>
				</figure>
			</div>
		</div>
	</div>

	<div
		class="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-stone-200 pt-7 md:mt-14"
	>
		<div class="flex">
			{#each memberFaces as face, i (face.name)}
				<span class="shrink-0 {i ? '-ml-2.5' : ''}">
					<enhanced:img
						src={face.image}
						alt={face.name}
						sizes="36px"
						loading="lazy"
						class="h-9 w-9 max-w-none rounded-full border-2 border-ecohubs-base object-cover {face.position}"
					/>
				</span>
			{/each}
		</div>
		<p class="min-w-0 flex-[1_1_320px] text-[15px] text-stone-700">
			Members in Ecuador, Germany, Italy and elsewhere: permaculturists, community founders,
			facilitators and developers.
		</p>
	</div>
</section>

<!-- ═══ 2. THE PROBLEM ════════════════════════════════════════════════════ -->
<section class="border-y border-stone-200/80 bg-ecohubs-ivory">
	<div
		class="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:px-8"
	>
		<div class="flex min-w-0 flex-col gap-8">
			<h2 class="font-serif text-3xl leading-tight text-ecohubs-deep md:text-[40px]">
				The way we live takes more than it gives back
			</h2>
			<div class="h-56 overflow-hidden rounded-[20px] lg:h-[300px]">
				<enhanced:img
					src={StreetImage}
					alt="A quiet suburban street at dusk: brick houses, cars in the driveways, nobody outside"
					sizes="(min-width: 1024px) 400px, 100vw"
					loading="lazy"
					class="h-full w-full object-cover"
				/>
			</div>
		</div>
		<div class="min-w-0 max-w-[660px]">
			<p class="text-lg leading-relaxed text-stone-800 md:text-xl">
				We live next to neighbors we never meet. Our food crosses the world to reach us, and the
				soil it grew in gets poorer every year. Most of us spend eight hours a day on work for
				people we will never see, while decisions about our own street are made in a distant capital
				or a shareholder meeting.
			</p>
			<p class="mt-6 text-lg leading-relaxed text-stone-800 md:text-xl">
				Better ways exist for each of these: permaculture, local economies, schools that teach
				children to grow food and repair a conflict, decisions made by the people they affect. The
				big system is too rigid to take them in. A community of a hundred people can try them this
				year.
			</p>
			<div class="mt-10 rounded-3xl bg-ecohubs-dark px-7 py-8 md:px-9">
				<p class="font-serif text-2xl leading-snug text-ecohubs-base md:text-[28px]">
					That is why we start with communities.
				</p>
				<p class="mt-3 text-base leading-relaxed text-stone-200 md:text-lg">
					In a regenerative community you know your neighbors. Much of the food grows in soil you
					look after. More of the work is for people you see every day, and the people a decision
					affects are the ones who make it.
				</p>
			</div>
			<p class="mt-8">
				<a href={STORIES_HREF} class={TERTIARY}>Read how four of our members got here →</a>
			</p>
		</div>
	</div>
</section>

<!-- ═══ 3. THE VISION ═════════════════════════════════════════════════════ -->
<section
	class="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16 lg:px-8"
>
	<div class="min-w-0">
		<h2 class="font-serif text-4xl leading-[1.1] text-ecohubs-deep md:text-5xl">
			Community living as an ordinary choice
		</h2>
		<p class="mt-8 text-lg leading-relaxed text-stone-800 md:text-[19px]">
			We want living in a regenerative community to be as normal a choice as renting an apartment in
			town. Today it is rare and hard to get right. Diana Leafe Christian, author of <em
				>Creating a Life Together</em
			>, estimates that 80 to 90% of attempts to start an intentional community fail. When they do,
			it is usually over money, decisions and conflicts nobody raised early enough.
		</p>
		<p class="mt-5 text-lg leading-relaxed text-stone-800 md:text-[19px]">
			So we work on the parts that break. Someone who wants this life should be able to find a
			community, join it knowing what is expected, and stay. Each new community should start from
			what the last ones learned.
		</p>
		<p class="mt-8 flex flex-wrap gap-x-7 gap-y-4">
			<a href="/vision" class={TERTIARY}>Read the vision →</a>
			<a href="/about/manifesto" class={TERTIARY}>Read the manifesto →</a>
		</p>
	</div>
	<div class="h-72 min-w-0 overflow-hidden rounded-[20px] md:h-[460px]">
		<enhanced:img
			src={MealImage}
			alt="People sharing a long outdoor meal in a vegetable garden, bread, salads and fruit on the table"
			sizes="(min-width: 768px) 480px, 100vw"
			loading="lazy"
			class="h-full w-full object-cover"
		/>
	</div>
</section>

<!-- ═══ 4. WHAT WE'RE BUILDING ════════════════════════════════════════════ -->
<section class="bg-ecohubs-deep text-ecohubs-ivory">
	<div class="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-8">
		<p class="mb-4 font-mono text-xs tracking-[0.16em] text-ecohubs-light">THE ECOSYSTEM</p>
		<h2 class="font-serif text-4xl leading-tight text-ecohubs-base md:text-[44px]">
			Pick the tool for the job in front of you
		</h2>
		<p class="mt-4 max-w-3xl text-lg leading-relaxed text-stone-200 md:text-[19px]">
			Our purpose is to make regenerative communities <strong class="font-medium text-ecohubs-base"
				>accessible, resilient, replicable and ordinary</strong
			>. Each project works on one of those four.
		</p>

		<div class="mt-12 grid border-t border-ecohubs-ivory/20 md:grid-cols-2 md:gap-x-16">
			{#each purposeCards as card (card.n)}
				<article class="border-b border-ecohubs-ivory/20 pt-8 pb-9">
					<p
						class="font-mono text-xs tracking-[0.12em] uppercase {card.accent
							? 'text-amber-300'
							: 'text-ecohubs-light'}"
					>
						{card.n} · {card.word}
					</p>
					<h3 class="mt-2.5 mb-3 font-serif text-[26px] text-ecohubs-base">{card.title}</h3>
					<p class="text-base leading-relaxed text-stone-200">
						{@render rich(card.body, ON_DARK)}
					</p>
				</article>
			{/each}
		</div>

		<div
			class="mt-10 flex flex-wrap items-center gap-x-10 gap-y-7 rounded-3xl bg-ecohubs-ivory p-7 text-ecohubs-text md:p-9"
		>
			<div class="min-w-0 flex-[3_1_460px]">
				<h3 class="mb-3 font-serif text-[28px] text-ecohubs-deep">Two projects work on all four</h3>
				<ul class="mb-4 flex flex-wrap gap-2" aria-label="The four purposes">
					{#each purposeCards as card (card.n)}
						<li
							class="rounded-full border border-stone-300 px-3 py-1.5 font-mono text-xs tracking-[0.08em] text-stone-700"
						>
							{card.n}
							{card.word}
						</li>
					{/each}
				</ul>
				<p class="text-[17px] leading-relaxed text-stone-800">
					<a href="/ecohub-one" class="text-ecohubs-dark underline underline-offset-[3px]"
						>EcoHub One</a
					>
					gathers people who want to start a community together and prepares them in governance, building,
					business and purpose before they begin. The
					<a href="/network" class="text-ecohubs-dark underline underline-offset-[3px]"
						>EcoHubs Network</a
					> connects existing communities so they can help each other and feed what they learn back into
					the tools.
				</p>
			</div>
			<div class="flex-[1_1_200px]">
				<a href="/ecosystem" class={PRIMARY}>See the whole ecosystem</a>
			</div>
		</div>
	</div>
</section>

<!-- ═══ 5. WAYS TO TAKE PART ══════════════════════════════════════════════ -->
<section class="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-8">
	<h2 class="mb-10 font-serif text-4xl leading-tight text-ecohubs-deep md:mb-12 md:text-[44px]">
		Start where it fits you
	</h2>
	<div class="mb-12 md:mb-14">
		<StartHere variant="cards" />
	</div>
	<div class="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-8">
		<article class="rounded-3xl border border-stone-200/80 bg-white p-7 md:p-9">
			<div class="mb-7 h-48 overflow-hidden rounded-2xl">
				<enhanced:img
					src={CallImage}
					alt="A laptop on a wooden table showing a video call with a group of people standing in a garden"
					sizes="(min-width: 1024px) 580px, 100vw"
					loading="lazy"
					class="h-full w-full object-cover"
				/>
			</div>
			<h3 class="mb-3 font-serif text-3xl text-ecohubs-deep">Join the Online Community</h3>
			<p class="text-[17px] leading-relaxed text-stone-800">
				Gather, connect and share what you learn with people who are building a regenerative
				community or looking for one. Joining is free. You fill in a short application first, so we
				can both see whether we want the same things.
			</p>
			<p class="mt-3.5 text-[15px] leading-relaxed text-stone-600">
				Members who want to do more can join the <a
					href="/organization"
					class="text-ecohubs-dark underline underline-offset-[3px] hover:text-ecohubs-deep"
					>EcoHubs Organization</a
				>, the group that runs the projects.
			</p>
			<a href="/join" class="mt-7 {PRIMARY}">Start your application</a>
		</article>

		<div class="flex min-w-0 flex-col">
			<div class="border-b border-stone-200 pt-1 pb-7">
				<h3 class="mb-2 font-serif text-2xl text-ecohubs-deep">Use the tools</h3>
				<p class="text-base leading-relaxed text-stone-800">
					All free, and none of them needs a membership. Read the RCOS Standard and use CSI without
					signing up. VoteCast and Seeking.Community ask for an email address. RCOS Compass is in a
					pilot: ask for access, and it's free while the pilot runs.
				</p>
				<p class="mt-3">
					<a href="/ecosystem" class="font-medium text-ecohubs-dark hover:text-ecohubs-deep"
						>Browse the tools →</a
					>
				</p>
			</div>
			<div class="border-b border-stone-200 py-7">
				<h3 class="mb-2 font-serif text-2xl text-ecohubs-deep">Learn</h3>
				<p class="text-base leading-relaxed text-stone-800">
					The Learning Hub has guides, lessons and a glossary on starting and running a community.
				</p>
				<p class="mt-3">
					<a href="/learn" class="font-medium text-ecohubs-dark hover:text-ecohubs-deep"
						>Open the Learning Hub →</a
					>
				</p>
			</div>
			<div class="pt-7">
				<h3 class="mb-2 font-serif text-2xl text-ecohubs-deep">Get the newsletter</h3>
				<p class="mb-4 text-base leading-relaxed text-stone-800">
					An email when something new ships or an event is coming up.
				</p>
				<NewsletterSignup />
			</div>
		</div>
	</div>
</section>

<!-- ═══ 6. HAPPENING NOW ══════════════════════════════════════════════════ -->
<HappeningNow {next} {now} posts={data.posts} />

<!-- ═══ 6b. PARTNERS ══════════════════════════════════════════════════════ -->
<section class="mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-24 lg:px-8">
	<h2 class="font-serif text-3xl text-ecohubs-deep md:text-4xl">{partnersHeading}</h2>
	<p class="mt-3 max-w-2xl text-[17px] leading-relaxed text-stone-700">
		Organizations and networks doing related work, who share what they learn with us and with each
		other.
	</p>
	<div class="mt-8 flex flex-wrap gap-3.5">
		{#each partners as partner (partner.name)}
			<a
				href={partner.href}
				target="_blank"
				rel="noopener noreferrer"
				class="no-external-decoration inline-flex items-center gap-4 rounded-2xl border border-stone-200/80 bg-white px-6 py-4 font-medium text-ecohubs-deep transition-colors hover:border-ecohubs-primary/50"
			>
				<img
					src={partner.logo}
					alt={partner.wordmark ? partner.name : ''}
					loading="lazy"
					class="h-11 w-auto max-w-[140px] object-contain"
				/>
				{#if !partner.wordmark}{partner.name}{/if}
			</a>
		{/each}
		<a
			href="/contact"
			class="inline-flex items-center rounded-2xl border border-dashed border-stone-400 px-6 py-4 font-medium text-stone-700 transition-colors hover:border-ecohubs-dark hover:text-ecohubs-dark"
		>
			Become an EcoHubs partner →
		</a>
	</div>
</section>

<!-- ═══ 7. CLOSING ════════════════════════════════════════════════════════ -->
<!-- id="join": /rcos and /csi link to /#join. -->
<section id="join" class="border-t border-stone-200/80 bg-ecohubs-ivory">
	<div class="mx-auto max-w-7xl px-6 py-24 text-center md:py-32 lg:px-8">
		<h2
			class="mx-auto max-w-3xl font-serif text-3xl leading-tight text-ecohubs-deep md:text-[40px]"
		>
			If the way we live doesn't fit you, you're not the only one.
		</h2>
		<a href="/join" class="mt-10 {PRIMARY}">Start your application</a>
	</div>
</section>
