<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import LiteYouTube from '$lib/components/LiteYouTube.svelte';
	import { SEO_CONFIG } from '$lib/config/seo';
	import { eventPhase } from '$lib/config/events';
	import { ritualWorkshop as workshop } from '$lib/config/ritual-workshop';

	import logo from '$lib/assets/Logo.svg';
	import handsOnTree from '$lib/assets/home/hands-on-tree.webp?enhanced';
	import stefan from '$lib/assets/rcos-workshop/stefan-headshot.webp?enhanced';
	import luisa from '$lib/assets/waitlist/luisa.webp?enhanced';

	import { steps, forWho, practical } from './data';

	let { data } = $props();

	// The server's phase first, so hydration matches the cached HTML; then the
	// reader's clock. A `?phase=` preview stays fixed.
	let now = $state<Date | null>(null);
	const phase = $derived(data.preview || !now ? data.phase : eventPhase(workshop, now));
	const over = $derived(phase === 'over');
	const recordingId = $derived(over ? workshop.videoId : undefined);
	const cta = $derived(phase === 'happening' ? 'Join the workshop now' : 'Register on Luma');

	// Only after mount, so the server and the browser render the same HTML.
	const localTime = $derived(
		now
			? new Intl.DateTimeFormat('en-US', {
					weekday: 'long',
					hour: '2-digit',
					minute: '2-digit',
					hourCycle: 'h23',
					timeZoneName: 'short'
				}).format(workshop.startsAt)
			: null
	);

	onMount(() => {
		now = new Date();
		const tick = setInterval(() => (now = new Date()), 60_000);
		return () => clearInterval(tick);
	});

	const trackRegister = (location: string) =>
		window.gtag?.('event', 'workshop_register_click', { location, workshop: 'ritual_building' });

	const eventSchema = {
		'@context': 'https://schema.org',
		'@type': 'Event',
		name: `${workshop.name}: ${workshop.subtitle}`,
		description:
			'A free 90-minute online workshop where you create a ritual for your own community in five steps.',
		url: `${SEO_CONFIG.siteUrl}${workshop.path}`,
		startDate: workshop.startsAt.toISOString(),
		endDate: workshop.endsAt?.toISOString(),
		eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
		eventStatus: 'https://schema.org/EventScheduled',
		location: { '@type': 'VirtualLocation', url: workshop.lumaUrl },
		offers: { '@type': 'Offer', url: workshop.lumaUrl, price: '0', priceCurrency: 'USD' },
		organizer: {
			'@type': 'Organization',
			name: SEO_CONFIG.organization.name,
			url: SEO_CONFIG.siteUrl
		}
	};

	const hosts = [
		{ name: 'Stefan', role: 'Initiator of EcoHubs, based in Ecuador', image: stefan },
		{ name: 'Luisa', role: 'EcoHubs Steward, based in Italy', image: luisa }
	];
</script>

<SEO
	title="Community Ritual Building, a free online workshop · EcoHubs"
	description={recordingId
		? `Watch the recording and create a ritual for your own community in five steps, with Stefan and Luisa from EcoHubs. Free, ${workshop.recordingLength}.`
		: 'Create a ritual for your own community in five steps. Free online workshop with Stefan and Luisa on Sunday, 27 December 2026, 15:00 UTC.'}
	ogImage="/og-community-ritual-building.jpg"
	ogImageAlt="Community Ritual Building: a free online workshop. Many hands resting on the trunk of a large tree."
	canonical={workshop.path}
	jsonLd={eventSchema}
	breadcrumbs={[
		{ name: 'Home', url: 'https://ecohubs.community/' },
		{ name: 'Events', url: 'https://ecohubs.community/events' },
		{ name: workshop.name, url: `https://ecohubs.community${workshop.path}` }
	]}
/>

{#snippet register(location: string)}
	<a
		href={workshop.lumaUrl}
		target="_blank"
		rel="noopener noreferrer"
		onclick={() => trackRegister(location)}
		class="no-external-decoration inline-flex rounded-full bg-ecohubs-dark px-7 py-3.5 text-[17px] font-medium text-white transition-colors hover:bg-ecohubs-deep"
	>
		{cta}
	</a>
{/snippet}

<div class="bg-ecohubs-base font-['Inter_Variable',Inter,system-ui,sans-serif] text-ecohubs-text">
	<main>
		<header class="bg-ecohubs-ivory">
			<div class="mx-auto max-w-[1180px] px-6 pt-6">
				<a href="/" class="inline-flex items-center gap-2.5 font-serif text-lg text-ecohubs-dark">
					<img src={logo} alt="" class="size-7" />EcoHubs
				</a>
			</div>
			<div
				class="mx-auto grid max-w-[1180px] items-center gap-10 px-6 pb-16 pt-10 md:pb-20 lg:grid-cols-12 lg:gap-14"
			>
				<div class="lg:col-span-7">
					<div class="font-mono text-xs uppercase tracking-[0.14em] text-emerald-700">
						EcoHubs weekly meeting special
					</div>
					<h1
						class="mt-4 font-serif text-[clamp(44px,6.4vw,76px)] leading-none tracking-tight text-ecohubs-deep"
					>
						Community
						<em class="block font-story font-light italic text-ecohubs-primary">Ritual Building</em>
					</h1>
					<p class="mt-6 max-w-[560px] text-pretty text-lg leading-relaxed text-stone-700">
						{#if over}
							On {workshop.day}, Stefan and Luisa hosted this online workshop on creating a ritual
							for your own community in five steps.
						{:else}
							Create a ritual for your own community in five steps, in a free online workshop with
							Stefan and Luisa.
						{/if}
					</p>

					{#if over}
						<div class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
							<a
								href={recordingId ? '#recording' : '/events'}
								class="inline-flex rounded-full bg-ecohubs-dark px-7 py-3.5 text-[17px] font-medium text-white transition-colors hover:bg-ecohubs-deep"
							>
								{recordingId ? 'Watch the recording' : 'See other events'}
							</a>
							<span class="font-mono text-[13px] text-stone-600">
								{recordingId ? `Free · ${workshop.recordingLength}` : 'This workshop is over'}
							</span>
						</div>
					{:else}
						<p class="mt-7 font-serif text-2xl text-ecohubs-deep">{workshop.day}</p>
						<p class="mt-1 text-stone-700">
							{workshop.time}, {workshop.length} ({workshop.timeZones})
						</p>
						{#if localTime}
							<p class="mt-1 text-sm text-stone-600">In your time zone: {localTime}</p>
						{/if}
						<div class="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
							{@render register('hero')}
							<span class="font-mono text-[13px] text-stone-600"> Free · about 15 people </span>
						</div>
					{/if}
				</div>
				<div class="lg:col-span-5">
					<enhanced:img
						src={handsOnTree}
						alt="Many hands resting on the trunk of a large tree"
						sizes="(min-width: 1024px) 440px, 100vw"
						loading="eager"
						fetchpriority="high"
						class="aspect-[4/3] w-full rounded-3xl border border-stone-300/60 object-cover lg:aspect-square"
					/>
				</div>
			</div>
		</header>

		{#if recordingId}
			<section id="recording" class="mx-auto max-w-[1180px] scroll-mt-6 px-6 pt-16 md:pt-20">
				<div class="grid gap-8 lg:grid-cols-12 lg:gap-14">
					<div class="lg:col-span-8">
						<LiteYouTube
							videoId={recordingId}
							title="{workshop.name}, the workshop recording"
							frameClass="rounded-2xl border border-stone-200"
						/>
					</div>
					<div class="lg:col-span-4">
						<h2 class="font-serif text-[clamp(28px,3.6vw,40px)] leading-[1.1]">
							Watch the recording
						</h2>
						<p class="mt-5 text-pretty text-[17px] leading-relaxed text-stone-700">
							Have something to write with. After each of the five steps, a card asks you to pause
							the video and write your part.
						</p>
						<p class="mt-4 text-pretty text-[17px] leading-relaxed text-stone-700">
							You can do this alone, or play it for your group and pause together.
						</p>
					</div>
				</div>
			</section>
		{/if}

		<section class="mx-auto max-w-[1180px] px-6 py-20 md:py-24">
			<div class="grid gap-12 lg:grid-cols-12">
				<div class="lg:col-span-5">
					<div class="kicker mb-4 font-mono text-ecohubs-dark">What we do</div>
					<h2 class="text-balance font-serif text-[clamp(30px,4vw,46px)] leading-[1.1]">
						You build your own ritual {recordingId ? 'as you watch' : 'during the call'}.
					</h2>
					<p class="mt-5 text-pretty text-[17px] leading-relaxed text-stone-700">
						We start with a short introduction: how habits, routines and rituals differ, and why
						communities need rituals. Then you go through five steps and write down your own.
					</p>
				</div>
				<ol class="lg:col-span-7">
					{#each steps as step, i (step.title)}
						<li class="grid grid-cols-[56px_1fr] border-t border-stone-300 py-5 last:border-b">
							<span class="font-serif text-3xl leading-none text-ecohubs-primary">{i + 1}</span>
							<div>
								<h3 class="font-serif text-2xl leading-tight">{step.title}</h3>
								<p class="mt-1 leading-relaxed text-stone-700">{step.body}</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>
		</section>

		<section class="bg-ecohubs-deep text-ecohubs-ivory">
			<div class="mx-auto grid max-w-[1180px] gap-14 px-6 py-20 md:grid-cols-2 md:py-24">
				<div>
					<div class="kicker mb-5 font-mono text-ecohubs-light">Who it is for</div>
					<ul class="flex flex-col">
						{#each forWho as line (line)}
							<li class="border-t border-ecohubs-ivory/15 py-4 text-lg leading-relaxed">{line}</li>
						{/each}
					</ul>
				</div>
				<div>
					<div class="kicker mb-6 font-mono text-ecohubs-light">Your hosts</div>
					<div class="flex flex-col gap-7">
						{#each hosts as host (host.name)}
							<div class="flex items-center gap-5">
								<div class="size-20 shrink-0">
									<enhanced:img
										src={host.image}
										alt={host.name}
										sizes="80px"
										loading="lazy"
										class="size-20 rounded-full object-cover ring-1 ring-ecohubs-ivory/30"
									/>
								</div>
								<div>
									<h3 class="font-serif text-2xl leading-tight">{host.name}</h3>
									<p class="mt-1 text-[15px] text-ecohubs-ivory/75">{host.role}</p>
								</div>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</section>

		{#if !over}
			<section class="bg-ecohubs-ivory">
				<div class="mx-auto max-w-[1180px] px-6 py-20 md:py-24">
					<h2 class="mb-10 font-serif text-[clamp(28px,3.6vw,40px)] leading-[1.1]">
						Before you come
					</h2>
					<dl class="grid border-t border-stone-300 sm:grid-cols-2 lg:grid-cols-3">
						{#each practical as item (item.label)}
							<div class="border-b border-stone-300 py-6 pr-6">
								<dt class="mb-2 font-mono text-[11px] uppercase tracking-[0.1em] text-emerald-700">
									{item.label}
								</dt>
								<dd class="leading-relaxed text-stone-700">{item.body}</dd>
							</div>
						{/each}
					</dl>
					<div class="mt-10">{@render register('practical')}</div>
				</div>
			</section>
		{/if}
	</main>

	<footer class="bg-ecohubs-deep text-ecohubs-light/60">
		<div
			class="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-5 border-t border-ecohubs-light/10 px-6 py-9 text-sm"
		>
			<div class="flex items-center gap-3">
				<a href="/" class="flex shrink-0"><img src={logo} alt="EcoHubs" class="size-6" /></a>
				<span>{workshop.name} · an online workshop by EcoHubs</span>
			</div>
			<nav class="flex flex-wrap gap-5" aria-label="Related links">
				<a href="/events" class="text-ecohubs-ivory/75 hover:text-ecohubs-light">Events</a>
				<a href="/membership" class="text-ecohubs-ivory/75 hover:text-ecohubs-light"
					>Online Community</a
				>
				<a href="/privacy" class="text-ecohubs-ivory/75 hover:text-ecohubs-light">Privacy</a>
			</nav>
		</div>
	</footer>
</div>
