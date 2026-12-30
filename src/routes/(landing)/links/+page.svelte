<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from '$lib/components/Icon.svelte';
	import LiteYouTube from '$lib/components/LiteYouTube.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import SpamCheck from '$lib/components/SpamCheck.svelte';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import { SEO_CONFIG } from '$lib/config/seo';
	import {
		rcosWorkshop,
		sessions,
		nextRegistration,
		sessionState,
		recordedCount,
		formatSessionTime
	} from '$lib/config/rcos-workshop';
	import { formatDate } from '$lib/utils/blog';
	import logo from '$lib/assets/Logo.svg';
	import qrCode from '$lib/assets/links-qr.png';
	import {
		ONLINE_COMMUNITY,
		INTRO_VIDEO,
		purposes,
		WHERE_TO_START,
		ON_ALL_FOUR,
		FREE_CHECK,
		MANIFESTO,
		CONTACT,
		PODCAST,
		socials,
		WEEKLY_CALL,
		type LinkItem,
		type Project
	} from './data';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const posts = data.posts ?? [];
	const latestVideo = data.latestVideo;
	// One featured post, then two compact ones. The archive lives at /blog.
	const featuredPost = posts[0];
	const morePosts = posts.slice(1, 3);

	/* Outbound-click analytics. Fires a GA4 `link_click` event when consent has
	   granted analytics storage (gtag is loaded by <Analytics> in the layout);
	   a no-op otherwise, so it's safe to attach everywhere. */
	function track(label: string, url: string) {
		window.gtag?.('event', 'link_click', {
			link_label: label,
			link_url: url,
			link_location: 'links_page'
		});
	}

	const isExternal = (href: string) => href.startsWith('http');
	const year = new Date().getFullYear();

	/* ── RCOS workshop ─────────────────────────────────────────────────── *
	 * Read from the same config as /events/rcos-step-by-step, so this card
	 * moves on by itself when a session gets a date or a recording. */
	const workshopNext = nextRegistration();
	const workshopLive = workshopNext ? sessionState(workshopNext) === 'live' : false;
	const workshopRecorded = recordedCount();
	const workshopParts = sessions.length;

	/* ── Weekly call ───────────────────────────────────────────────────── *
	 * Anchored to the next occurrence as an absolute UTC instant, so the
	 * calendar links render identically on server and client (no hydration
	 * mismatch); only the readable time is localized on the client. */
	const CALL_DETAILS = `Weekly EcoHubs call, open to anyone. Join on Discord: ${WEEKLY_CALL.discord}`;

	function nextCallStart(): Date {
		const now = new Date();
		const d = new Date(
			Date.UTC(
				now.getUTCFullYear(),
				now.getUTCMonth(),
				now.getUTCDate(),
				WEEKLY_CALL.startHourUTC,
				0,
				0
			)
		);
		// Advance to the next Sunday whose start is still in the future.
		while (d.getUTCDay() !== 0 || d.getTime() < now.getTime()) {
			d.setUTCDate(d.getUTCDate() + 1);
		}
		return d;
	}
	const callStart = nextCallStart();
	const callEnd = new Date(callStart.getTime() + WEEKLY_CALL.durationMin * 60_000);

	// UTC stamp in iCalendar basic format, e.g. 20260628T150000Z.
	const icsStamp = (d: Date) =>
		d
			.toISOString()
			.replace(/[-:]/g, '')
			.replace(/\.\d{3}/, '');

	const gcalHref =
		'https://calendar.google.com/calendar/render?action=TEMPLATE' +
		`&text=${encodeURIComponent(WEEKLY_CALL.title)}` +
		`&dates=${icsStamp(callStart)}/${icsStamp(callEnd)}` +
		`&details=${encodeURIComponent(CALL_DETAILS)}` +
		`&location=${encodeURIComponent(WEEKLY_CALL.location)}` +
		`&recur=${encodeURIComponent('RRULE:FREQ=WEEKLY;BYDAY=SU')}`;

	// iCalendar TEXT values (RFC 5545 §3.3.11) escape backslashes, semicolons,
	// commas and newlines. URI-encoding the whole file afterwards does not do it.
	const icsText = (v: string) =>
		v.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

	const icsHref =
		'data:text/calendar;charset=utf-8,' +
		encodeURIComponent(
			[
				'BEGIN:VCALENDAR',
				'VERSION:2.0',
				'PRODID:-//EcoHubs Community//Links//EN',
				'CALSCALE:GREGORIAN',
				'METHOD:PUBLISH',
				'BEGIN:VEVENT',
				'UID:weekly-meeting@ecohubs.community',
				`DTSTAMP:${icsStamp(callStart)}`,
				`DTSTART:${icsStamp(callStart)}`,
				`DTEND:${icsStamp(callEnd)}`,
				'RRULE:FREQ=WEEKLY;BYDAY=SU',
				`SUMMARY:${icsText(WEEKLY_CALL.title)}`,
				`DESCRIPTION:${icsText(CALL_DETAILS)}`,
				`LOCATION:${icsText(WEEKLY_CALL.location)}`,
				`URL:${WEEKLY_CALL.discord}`,
				'END:VEVENT',
				'END:VCALENDAR'
			].join('\r\n')
		);

	// The server renders the Guayaquil time; the browser swaps in the reader's
	// own time and time zone once mounted.
	let callTime = $state('10:00 AM to 11:30 AM');
	let callZone = $state('GMT-5');
	onMount(() => {
		const t = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });
		const zonePart = new Intl.DateTimeFormat(undefined, { timeZoneName: 'short' })
			.formatToParts(callStart)
			.find((p) => p.type === 'timeZoneName')?.value;
		callTime = `${t.format(callStart)} to ${t.format(callEnd)}`;
		if (zonePart) callZone = zonePart;
	});

	/* ── Newsletter ────────────────────────────────────────────────────── */
	let email = $state('');
	let subscribing = $state(false);
	let subscribeStatus = $state<'idle' | 'success' | 'error'>('idle');
	let subscribeError = $state('');
	let spamCheck = $state<SpamCheck>();

	async function subscribe(event: Event) {
		event.preventDefault();
		subscribing = true;
		subscribeStatus = 'idle';
		subscribeError = '';
		try {
			const res = await fetch('/api/newsletter', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, turnstileToken: await spamCheck?.getToken() })
			});
			const body: { message?: string } = await res.json().catch(() => ({}));
			if (!res.ok) throw new Error(body.message || 'That didn’t work. Please try again.');
			subscribeStatus = 'success';
			email = '';
			track('Newsletter: subscribe', '/api/newsletter');
		} catch (err) {
			subscribeStatus = 'error';
			subscribeError = err instanceof Error ? err.message : 'That didn’t work. Please try again.';
		} finally {
			subscribing = false;
		}
	}

	/* ── SEO ───────────────────────────────────────────────────────────── */
	const site = SEO_CONFIG.siteUrl;
	const pageTitle = 'Links — EcoHubs';
	const pageDescription =
		'The next RCOS workshop and the weekly call, the EcoHubs Online Community, our projects by purpose, the blog, the newsletter and the podcast.';
	const abs = (href: string) => (href.startsWith('http') ? href : `${site}${href}`);

	const breadcrumbs = [
		{ name: 'Home', url: site },
		{ name: 'Links', url: `${site}/links` }
	];

	const listed: { name: string; href: string }[] = [
		{ name: ONLINE_COMMUNITY.title, href: ONLINE_COMMUNITY.more.href },
		...[...purposes.flatMap((g) => g.projects), ...ON_ALL_FOUR]
			.filter((p): p is Project & { href: string } => Boolean(p.href))
			.map((p) => ({ name: p.title, href: p.href })),
		{ name: 'Community check', href: FREE_CHECK.href },
		{ name: CONTACT.title, href: CONTACT.href }
	];

	// CollectionPage + ItemList so search engines read this as a link hub, and
	// a PodcastSeries entity for the show. Organization/WebSite schema already
	// comes from the SEO component.
	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			name: pageTitle,
			description: pageDescription,
			url: `${site}/links`,
			isPartOf: { '@type': 'WebSite', name: SEO_CONFIG.siteName, url: site },
			mainEntity: {
				'@type': 'ItemList',
				itemListElement: listed.map((item, i) => ({
					'@type': 'ListItem',
					position: i + 1,
					name: item.name,
					url: abs(item.href)
				}))
			}
		},
		{
			'@context': 'https://schema.org',
			'@type': 'PodcastSeries',
			name: PODCAST.name,
			url: PODCAST.url,
			webFeed: PODCAST.feed,
			publisher: { '@type': 'Organization', name: SEO_CONFIG.organization.name, url: site }
		}
	];

	/* ── Share this page ───────────────────────────────────────────────── */
	const shareUrl = `${site}/links`;
	const shareText = 'EcoHubs: events, projects, blog and podcast';
	const enc = encodeURIComponent;
	const shareTargets = [
		{
			label: 'WhatsApp',
			icon: 'tabler:brand-whatsapp',
			href: `https://wa.me/?text=${enc(`${shareText} ${shareUrl}`)}`
		},
		{
			label: 'Telegram',
			icon: 'tabler:brand-telegram',
			href: `https://t.me/share/url?url=${enc(shareUrl)}&text=${enc(shareText)}`
		},
		{
			label: 'X',
			icon: 'tabler:brand-x',
			href: `https://twitter.com/intent/tweet?url=${enc(shareUrl)}&text=${enc(shareText)}`
		},
		{
			label: 'Facebook',
			icon: 'tabler:brand-facebook',
			href: `https://www.facebook.com/sharer/sharer.php?u=${enc(shareUrl)}`
		},
		{
			label: 'LinkedIn',
			icon: 'tabler:brand-linkedin',
			href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(shareUrl)}`
		},
		{
			label: 'Email',
			icon: 'tabler:mail',
			href: `mailto:?subject=${enc('EcoHubs')}&body=${enc(`${shareText}\n${shareUrl}`)}`
		}
	];

	let copied = $state(false);
	async function copyLink() {
		try {
			await navigator.clipboard.writeText(shareUrl);
			copied = true;
			track('Share: Copy link', shareUrl);
			setTimeout(() => (copied = false), 2000);
		} catch {
			/* clipboard unavailable: nothing to do */
		}
	}

	let qrOpen = $state(false);
	function openQr() {
		qrOpen = true;
		track('Share: QR code', shareUrl);
	}

	/* Shared class strings. Pills follow the design system: rounded-full, no
	   shadow, no hover lift. Cards change border color on hover, not shadow. */
	const PILL_LIGHT =
		'no-external-decoration inline-flex items-center justify-center gap-2 rounded-full bg-ecohubs-ivory px-5 py-3 text-[14px] font-semibold text-ecohubs-deep transition-colors hover:bg-white';
	const PILL_GHOST =
		'no-external-decoration inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-[13px] font-semibold text-ecohubs-base transition-colors hover:border-ecohubs-light/60';
	const PILL_PRIMARY =
		'no-external-decoration inline-flex items-center justify-center gap-2 rounded-full bg-ecohubs-dark px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-ecohubs-deep';
	const PILL_SECONDARY =
		'no-external-decoration inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-5 py-3 text-[14px] font-semibold text-stone-800 transition-colors hover:border-ecohubs-dark';
	const CARD =
		'rounded-2xl border border-stone-200/70 bg-ecohubs-base soft-shadow transition-colors';
	const ROUND_ICON =
		'grid h-[42px] w-[42px] place-items-center rounded-full border border-white/15 bg-white/[0.07] text-ecohubs-base transition-colors hover:border-ecohubs-light/60';
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (qrOpen = false)} />

<SEO
	title={pageTitle}
	description={pageDescription}
	canonical="/links"
	ogImage="/og-home.jpg"
	ogImageAlt="EcoHubs links page"
	{breadcrumbs}
	{jsonLd}
/>

{#snippet sectionLabel(text: string)}
	<div class="mt-12 mb-4 flex items-center gap-3 px-0.5">
		<h2 class="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ecohubs-light">{text}</h2>
		<span class="h-px flex-1 bg-ecohubs-light/20"></span>
	</div>
{/snippet}

{#snippet linkRow(item: LinkItem)}
	<a
		href={item.href}
		target={isExternal(item.href) ? '_blank' : undefined}
		rel={isExternal(item.href) ? 'noopener noreferrer' : undefined}
		onclick={() => track(item.title, item.href)}
		class="group no-external-decoration flex items-center gap-4 p-4 transition-colors hover:bg-ecohubs-ivory"
	>
		<span
			class="grid h-10 w-10 flex-none place-items-center rounded-xl bg-ecohubs-ivory text-ecohubs-dark group-hover:bg-white"
		>
			<Icon icon={item.icon} width="21" height="21" />
		</span>
		<span class="flex min-w-0 flex-1 flex-col">
			<span class="text-[15px] font-semibold leading-tight text-ecohubs-deep">{item.title}</span>
			<span class="mt-1 text-[13px] leading-snug text-ecohubs-muted">{item.desc}</span>
		</span>
		<Icon
			icon={isExternal(item.href) ? 'tabler:arrow-up-right' : 'tabler:chevron-right'}
			width="18"
			height="18"
			class="flex-none text-ecohubs-muted opacity-60 group-hover:opacity-100"
		/>
	</a>
{/snippet}

{#snippet projectRow(project: Project)}
	{#if project.href}
		<a
			href={project.href}
			target={isExternal(project.href) ? '_blank' : undefined}
			rel={isExternal(project.href) ? 'noopener noreferrer' : undefined}
			onclick={() => track(project.title, project.href!)}
			class="group no-external-decoration flex items-start gap-3 px-4 py-4 transition-colors hover:bg-stone-900/[0.03]"
		>
			<span class="min-w-0 flex-1">
				<span class="block font-serif text-[17px] leading-tight text-ecohubs-deep"
					>{project.title}</span
				>
				<span class="mt-1 block text-[13.5px] leading-snug text-stone-700">{project.desc}</span>
				{#if project.note}
					<span class="mt-1.5 block font-mono text-[11px] leading-snug text-stone-500"
						>{project.note}</span
					>
				{/if}
			</span>
			<Icon
				icon={isExternal(project.href) ? 'tabler:arrow-up-right' : 'tabler:chevron-right'}
				width="18"
				height="18"
				class="mt-0.5 flex-none text-ecohubs-muted opacity-60 group-hover:opacity-100"
			/>
		</a>
	{:else}
		<div class="px-4 py-4">
			<span class="flex flex-wrap items-center gap-2">
				<span class="font-serif text-[17px] leading-tight text-ecohubs-deep">{project.title}</span>
				{#if project.comingSoon}
					<span
						class="rounded-full bg-ecohubs-accent/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-amber-900"
						>Coming soon</span
					>
				{/if}
			</span>
			<span class="mt-1 block text-[13.5px] leading-snug text-stone-700">{project.desc}</span>
		</div>
	{/if}
{/snippet}

<div
	class="relative min-h-screen overflow-hidden bg-ecohubs-deep bg-[radial-gradient(120%_80%_at_50%_-10%,var(--color-ecohubs-dark)_0%,var(--color-ecohubs-deep)_60%)]"
>
	<!-- Texture + ambient glows -->
	<div class="noise pointer-events-none absolute inset-0 opacity-50 mix-blend-soft-light"></div>
	<div
		class="pointer-events-none absolute -left-24 -top-20 h-[360px] w-[360px] rounded-full bg-ecohubs-primary/30 blur-[70px]"
	></div>
	<div
		class="pointer-events-none absolute -right-28 bottom-[10%] h-[300px] w-[300px] rounded-full bg-ecohubs-light/15 blur-[70px]"
	></div>

	<div class="relative z-[2] mx-auto max-w-[600px] px-5 pb-20 pt-12">
		<!-- HEADER -->
		<header class="text-center">
			<div
				class="mx-auto mb-5 grid h-24 w-24 place-items-center rounded-full bg-ecohubs-base ring-1 ring-white/20"
			>
				<img src={logo} alt="" class="h-14 w-14" />
			</div>
			<h1 class="mb-3 font-serif text-[28px] font-medium tracking-tight text-ecohubs-base">
				EcoHubs
			</h1>
			<p class="mx-auto max-w-[440px] text-[15px] leading-relaxed text-ecohubs-base/80">
				Our purpose is to make regenerative communities accessible, resilient, replicable and
				ordinary.
			</p>
		</header>

		<!-- 1 · HAPPENING NEXT -->
		{@render sectionLabel('Happening next')}
		<div class="flex flex-col gap-3">
			<!-- RCOS workshop -->
			<div class="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
				<p class="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ecohubs-light/80">
					Online workshop · Free
				</p>
				<h3 class="mt-2 font-serif text-[20px] leading-tight text-ecohubs-base">
					{rcosWorkshop.name}
				</h3>
				<p class="mt-2 text-[13.5px] leading-snug text-ecohubs-base/75">
					A series in {workshopParts} parts that works through the RCOS Standard one layer at a time,
					applied to your own community.
				</p>

				{#if workshopNext}
					<div class="mt-3 flex items-start gap-2 text-[13.5px] text-ecohubs-base">
						<Icon
							icon="tabler:calendar-event"
							width="17"
							height="17"
							class="mt-0.5 flex-none text-ecohubs-light"
						/>
						<span>
							{workshopLive ? 'On now' : 'Next'}: Part {workshopNext.part}, {workshopNext.short}
							<span class="block text-ecohubs-base/60"
								>{formatSessionTime(workshopNext.startsAt!)}</span
							>
						</span>
					</div>
					<div class="mt-4 flex flex-wrap gap-2.5">
						<a
							href={workshopNext.lumaUrl}
							target="_blank"
							rel="noopener noreferrer"
							onclick={() => track('Workshop: Register', workshopNext.lumaUrl!)}
							class={PILL_LIGHT}
						>
							{workshopLive ? 'Join' : 'Register for'} Part {workshopNext.part}
						</a>
						<a
							href={rcosWorkshop.path}
							onclick={() => track('Workshop: About', rcosWorkshop.path)}
							class={PILL_GHOST}
						>
							About the series
						</a>
					</div>
				{:else}
					<p class="mt-3 text-[13.5px] text-ecohubs-base">
						{workshopRecorded} of {workshopParts} parts recorded so far. The next date isn’t set yet.
					</p>
					<div class="mt-4">
						<a
							href={rcosWorkshop.path}
							onclick={() => track('Workshop: Recordings', rcosWorkshop.path)}
							class={PILL_LIGHT}
						>
							<Icon icon="tabler:player-play" width="17" height="17" /> Watch the recordings
						</a>
					</div>
				{/if}
			</div>

			<!-- Weekly call -->
			<div class="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
				<p class="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ecohubs-light/80">
					Every Sunday · Discord
				</p>
				<h3 class="mt-2 font-serif text-[20px] leading-tight text-ecohubs-base">
					{WEEKLY_CALL.title}
				</h3>
				<div class="mt-2 flex items-start gap-2 text-[13.5px] text-ecohubs-base/75">
					<Icon
						icon="tabler:clock"
						width="17"
						height="17"
						class="mt-0.5 flex-none text-ecohubs-light"
					/>
					<span>
						{callTime}
						<span class="text-ecohubs-base/55">({callZone})</span>. {WEEKLY_CALL.desc}
					</span>
				</div>
				<div class="mt-4 flex flex-wrap gap-2.5">
					<a
						href={WEEKLY_CALL.discord}
						target="_blank"
						rel="noopener noreferrer"
						onclick={() => track('Call: Join', WEEKLY_CALL.discord)}
						class={PILL_LIGHT}
					>
						<Icon icon="tabler:brand-discord" width="18" height="18" /> Join on Discord
					</a>
					<a
						href={gcalHref}
						target="_blank"
						rel="noopener noreferrer"
						onclick={() => track('Call: Google Calendar', gcalHref)}
						class={PILL_GHOST}
					>
						<Icon icon="tabler:calendar-plus" width="16" height="16" /> Google Calendar
					</a>
					<a
						href={icsHref}
						download="ecohubs-weekly-call.ics"
						onclick={() => track('Call: ICS download', 'ics')}
						class={PILL_GHOST}
					>
						<Icon icon="tabler:download" width="16" height="16" /> .ics file
					</a>
				</div>
			</div>

			<a
				href="/events"
				onclick={() => track('All events', '/events')}
				class="self-center border-b border-ecohubs-light/40 pb-0.5 text-[13px] text-ecohubs-light transition-colors hover:border-ecohubs-light"
			>
				All events
			</a>
		</div>

		<!-- 2 · ONLINE COMMUNITY -->
		{@render sectionLabel('Take part')}
		<div class="rounded-2xl bg-ecohubs-ivory p-5">
			<h3 class="font-serif text-[21px] leading-tight text-ecohubs-deep">
				{ONLINE_COMMUNITY.title}
			</h3>
			<p class="mt-2 text-[14px] leading-relaxed text-ecohubs-text/80">{ONLINE_COMMUNITY.desc}</p>
			<div class="mt-4 flex flex-wrap gap-2.5">
				<a
					href={ONLINE_COMMUNITY.apply.href}
					onclick={() => track('Online Community: Apply', ONLINE_COMMUNITY.apply.href)}
					class={PILL_PRIMARY}
				>
					<Icon icon="tabler:user-plus" width="18" height="18" />
					{ONLINE_COMMUNITY.apply.label}
				</a>
				<a
					href={ONLINE_COMMUNITY.more.href}
					onclick={() => track('Online Community: Membership', ONLINE_COMMUNITY.more.href)}
					class={PILL_SECONDARY}
				>
					{ONLINE_COMMUNITY.more.label}
				</a>
			</div>
		</div>

		<div class="mt-3 overflow-hidden {CARD} p-1.5">
			<LiteYouTube videoId={INTRO_VIDEO.id} title={INTRO_VIDEO.title} />
			<div class="px-3 pb-2 pt-3">
				<p class="text-[15px] font-semibold leading-tight text-ecohubs-deep">
					New here? {INTRO_VIDEO.title}
				</p>
				<p class="mt-1 text-[13px] leading-snug text-ecohubs-muted">{INTRO_VIDEO.caption}</p>
			</div>
		</div>

		<!-- 3 · ECOSYSTEM, BY PURPOSE: follows the /ecosystem page design -->
		{@render sectionLabel('Ecosystem')}
		<div class="rounded-2xl bg-ecohubs-ivory p-5">
			<p class="text-[14px] leading-relaxed text-ecohubs-text/80">{WHERE_TO_START.intro}</p>
			<p class="mt-4 mb-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-stone-600">
				Where to start
			</p>
			{#each WHERE_TO_START.routes as r (r.who)}
				<div class="border-t border-stone-200 py-2.5">
					<p class="text-[13px] text-stone-600">{r.who}</p>
					<a
						href={r.href}
						target={isExternal(r.href) ? '_blank' : undefined}
						rel={isExternal(r.href) ? 'noopener noreferrer' : undefined}
						onclick={() => track(`Start: ${r.label}`, r.href)}
						class="no-external-decoration mt-0.5 inline-block border-b border-ecohubs-dark/40 pb-0.5 text-[15px] font-medium text-ecohubs-dark transition-colors hover:border-ecohubs-dark"
					>
						{r.label}
						{isExternal(r.href) ? '↗' : '→'}
					</a>
				</div>
			{/each}
		</div>

		<div class="mt-4 flex flex-col gap-4">
			{#each purposes as group (group.label)}
				<section
					class="overflow-hidden rounded-2xl border border-stone-200/70 soft-shadow {group.n % 2
						? 'bg-ecohubs-ivory'
						: 'bg-ecohubs-base'}"
					aria-labelledby="purpose-{group.label}"
				>
					<div class="px-4 pb-4 pt-5">
						<div class="flex items-baseline gap-3">
							<span class="font-serif text-[44px] font-light leading-none text-ecohubs-primary"
								>{group.n}</span
							>
							<span
								class="font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-ecohubs-primary"
								>{group.label}</span
							>
						</div>
						<h3
							id="purpose-{group.label}"
							class="mt-3 font-serif text-[22px] leading-tight text-ecohubs-deep"
						>
							{group.title}
						</h3>
						<p class="mt-1.5 text-[13.5px] leading-snug text-stone-600">{group.line}</p>
					</div>
					<div class="divide-y divide-stone-200 border-t border-stone-200">
						{#each group.projects as project (project.title)}
							{@render projectRow(project)}
						{/each}
					</div>
					{#if group.footnote}
						<p
							class="border-t border-stone-200 px-4 py-3.5 text-[13px] leading-snug text-stone-600"
						>
							{group.footnote}
						</p>
					{/if}
				</section>
			{/each}
		</div>

		<!-- Two projects that work on all four purposes -->
		<div class="mt-4 rounded-2xl border border-white/10 bg-white/[0.06]">
			<h3 class="px-5 pb-1 pt-5 font-serif text-[20px] leading-tight text-ecohubs-base">
				Two projects work on all four
			</h3>
			<div class="divide-y divide-white/10">
				{#each ON_ALL_FOUR as project (project.title)}
					<a
						href={project.href}
						onclick={() => track(project.title, project.href!)}
						class="group no-external-decoration flex items-start gap-3 px-5 py-4"
					>
						<span class="min-w-0 flex-1">
							<span class="block font-serif text-[17px] leading-tight text-ecohubs-base"
								>{project.title}</span
							>
							<span class="mt-1 block text-[13px] leading-snug text-ecohubs-base/70"
								>{project.desc}</span
							>
						</span>
						<Icon
							icon="tabler:chevron-right"
							width="18"
							height="18"
							class="mt-0.5 flex-none text-ecohubs-light opacity-60 group-hover:opacity-100"
						/>
					</a>
				{/each}
			</div>
		</div>

		<!-- Free check for people already in a community -->
		<div class="mt-4 {CARD} p-5">
			<p class="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ecohubs-accent">
				{FREE_CHECK.kicker}
			</p>
			<h3 class="mt-2 font-serif text-[21px] leading-tight text-ecohubs-deep">
				{FREE_CHECK.title}
			</h3>
			<p class="mt-2 text-[14px] leading-relaxed text-ecohubs-text/80">{FREE_CHECK.desc}</p>
			<a
				href={FREE_CHECK.href}
				onclick={() => track('Community check', FREE_CHECK.href)}
				class="mt-4 {PILL_PRIMARY}"
			>
				{FREE_CHECK.cta}
			</a>
		</div>

		<!-- 4 · READ AND STAY IN TOUCH -->
		{@render sectionLabel('From the blog')}
		{#if featuredPost}
			<a
				href="/blog/{featuredPost.slug}"
				onclick={() => track(`Blog: ${featuredPost.title}`, `/blog/${featuredPost.slug}`)}
				class="block overflow-hidden {CARD} hover:border-ecohubs-primary/50"
			>
				<span
					class="grid aspect-[16/9] w-full place-items-center bg-ecohubs-ivory bg-cover bg-center font-mono text-[10px] uppercase tracking-[0.12em] text-ecohubs-dark/40"
					style={featuredPost.image ? `background-image:url('${featuredPost.image}')` : ''}
				>
					{featuredPost.image ? '' : 'EcoHubs'}
				</span>
				<span class="block p-4">
					<span class="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ecohubs-primary">
						{formatDate(featuredPost.date)}
					</span>
					<span
						class="mt-1.5 mb-1.5 block text-[17px] font-semibold leading-tight text-ecohubs-deep"
					>
						{featuredPost.title}
					</span>
					<span class="line-clamp-3 text-[13px] leading-normal text-ecohubs-muted"
						>{featuredPost.excerpt}</span
					>
				</span>
			</a>

			{#each morePosts as post (post.slug)}
				<a
					href="/blog/{post.slug}"
					onclick={() => track(`Blog: ${post.title}`, `/blog/${post.slug}`)}
					class="mt-3 flex items-stretch gap-3.5 overflow-hidden {CARD} hover:border-ecohubs-primary/50"
				>
					<span
						class="grid w-[104px] flex-none place-items-center bg-ecohubs-ivory bg-cover bg-center p-1 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-ecohubs-dark/40"
						style={post.image ? `background-image:url('${post.image}')` : ''}
					>
						{post.image ? '' : 'EcoHubs'}
					</span>
					<span class="min-w-0 flex-1 py-3.5 pr-4">
						<span class="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ecohubs-primary">
							{formatDate(post.date)}
						</span>
						<span class="mt-1.5 block text-[15px] font-semibold leading-tight text-ecohubs-deep">
							{post.title}
						</span>
					</span>
				</a>
			{/each}
		{:else}
			<div class="overflow-hidden {CARD}">
				{@render linkRow({
					icon: 'tabler:news',
					title: 'The EcoHubs blog',
					desc: 'Updates on the RCOS Standard, and essays on regenerative community living.',
					href: '/blog'
				})}
			</div>
		{/if}
		<div class="mt-4 text-center" class:hidden={!featuredPost}>
			<a
				href="/blog"
				onclick={() => track('All posts', '/blog')}
				class="border-b border-ecohubs-light/40 pb-0.5 text-[13px] text-ecohubs-light transition-colors hover:border-ecohubs-light"
			>
				All posts
			</a>
		</div>

		<!-- Newsletter -->
		<div class="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
			<h3 class="font-serif text-[19px] leading-tight text-ecohubs-base">The EcoHubs newsletter</h3>
			<p class="mt-2 text-[13.5px] leading-snug text-ecohubs-base/75">
				We write when something changes: a new part of the RCOS Standard, a note from the Ecuador
				pilot, a new event. There is no fixed schedule.
			</p>
			{#if subscribeStatus === 'success'}
				<p class="mt-4 flex items-center gap-2 text-[14px] text-ecohubs-light" role="status">
					<Icon icon="tabler:check" width="18" height="18" /> Thanks. Check your inbox to confirm.
				</p>
			{:else}
				<form
					onsubmit={subscribe}
					onfocusin={() => spamCheck?.prepare()}
					class="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap"
				>
					<label for="links-newsletter-email" class="sr-only">Email address</label>
					<input
						id="links-newsletter-email"
						type="email"
						bind:value={email}
						required
						autocomplete="email"
						placeholder="you@example.com"
						disabled={subscribing}
						class="min-w-0 flex-1 rounded-full border border-white/15 bg-ecohubs-deep/60 px-5 py-3 text-[14px] text-ecohubs-base placeholder:text-ecohubs-base/40 focus:border-ecohubs-light/60 focus:outline-none disabled:opacity-60"
					/>
					<button type="submit" disabled={subscribing} class="{PILL_LIGHT} disabled:opacity-60">
						{subscribing ? 'Subscribing…' : 'Subscribe'}
					</button>
					<SpamCheck bind:this={spamCheck} theme="dark" />
				</form>
				{#if subscribeStatus === 'error'}
					<p class="mt-2 text-[13px] text-ecohubs-accent" role="alert">{subscribeError}</p>
				{/if}
			{/if}
		</div>

		<!-- Latest video -->
		{#if latestVideo}
			{@render sectionLabel('Latest video')}
			<div class="overflow-hidden {CARD} p-1.5">
				<!-- highRes={false} → hqdefault.jpg, which every upload has. maxresdefault
				     is missing on many videos and YouTube serves a gray 120×90 placeholder
				     (HTTP 200) for it, which the component's onerror fallback can't catch. -->
				<LiteYouTube videoId={latestVideo.videoId} title={latestVideo.title} highRes={false} />
				<div class="px-3 pb-2 pt-3">
					<p class="text-[15px] font-semibold leading-tight text-ecohubs-deep">
						{latestVideo.title}
					</p>
					<a
						href="https://www.youtube.com/@ecohubs"
						target="_blank"
						rel="noopener noreferrer"
						onclick={() => track('YouTube channel', 'https://www.youtube.com/@ecohubs')}
						class="no-external-decoration mt-1 inline-block text-[13px] text-ecohubs-primary hover:underline"
					>
						More on our YouTube channel
					</a>
				</div>
			</div>
		{/if}

		<!-- 5 · PODCAST -->
		{@render sectionLabel('Podcast')}
		<div class="{CARD} p-5">
			<div class="flex items-start gap-4">
				<span
					class="grid h-10 w-10 flex-none place-items-center rounded-xl bg-ecohubs-ivory text-ecohubs-dark"
				>
					<Icon icon="tabler:headphones" width="21" height="21" />
				</span>
				<div class="min-w-0 flex-1">
					<h3 class="text-[15px] font-semibold leading-tight text-ecohubs-deep">{PODCAST.name}</h3>
					<span
						class="mt-1.5 inline-block rounded-full border border-stone-300 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ecohubs-muted"
						>{PODCAST.label}</span
					>
					<p class="mt-2 text-[13px] leading-snug text-ecohubs-muted">{PODCAST.desc}</p>
				</div>
			</div>
			<div class="mt-4 flex flex-wrap gap-2">
				{#each PODCAST.channels as ch (ch.label)}
					<a
						href={ch.href}
						target="_blank"
						rel="noopener noreferrer"
						onclick={() => track(`Podcast: ${ch.label}`, ch.href)}
						class="no-external-decoration inline-flex items-center gap-2 rounded-full border border-stone-300 px-3.5 py-2 text-[13px] font-medium text-stone-800 transition-colors hover:border-ecohubs-dark"
					>
						<Icon icon={ch.icon} width="17" height="17" class="flex-none text-ecohubs-dark" />
						{ch.label}
					</a>
				{/each}
			</div>
		</div>

		<!-- 6 · CONTACT -->
		{@render sectionLabel('Contact')}
		<div class="overflow-hidden {CARD} divide-y divide-stone-200/70">
			{@render linkRow(CONTACT)}
			<!-- Inline message form (name · email · message + Turnstile) → /api/contact,
			     closed by default. -->
			<details class="group">
				<summary
					class="flex cursor-pointer list-none items-center gap-4 p-4 transition-colors hover:bg-ecohubs-ivory [&::-webkit-details-marker]:hidden"
				>
					<span
						class="grid h-10 w-10 flex-none place-items-center rounded-xl bg-ecohubs-ivory text-ecohubs-dark"
					>
						<Icon icon="tabler:message" width="21" height="21" />
					</span>
					<span class="flex min-w-0 flex-1 flex-col">
						<span class="text-[15px] font-semibold leading-tight text-ecohubs-deep"
							>Send us a message</span
						>
						<span class="mt-1 text-[13px] leading-snug text-ecohubs-muted">
							Name, email and a note. We reply within a few days.
						</span>
					</span>
					<Icon
						icon="tabler:chevron-down"
						width="18"
						height="18"
						class="flex-none text-ecohubs-muted opacity-60 transition-transform duration-200 group-open:rotate-180"
					/>
				</summary>
				<div class="px-5 pb-5 pt-4">
					<ContactForm />
				</div>
			</details>
		</div>

		<!-- 7 · FOLLOW AND SHARE -->
		{@render sectionLabel('Follow us')}
		<nav class="flex flex-wrap justify-center gap-2.5" aria-label="Social media">
			{#each socials as s (s.label)}
				<a
					href={s.href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={s.label}
					title={s.label}
					onclick={() => track(`Social: ${s.label}`, s.href)}
					class="no-external-decoration {ROUND_ICON}"
				>
					<img src={s.icon} alt="" class="h-[19px] w-[19px] invert" />
				</a>
			{/each}
		</nav>

		{@render sectionLabel('Share this page')}
		<div class="flex flex-wrap items-center justify-center gap-2.5">
			{#each shareTargets as s (s.label)}
				<a
					href={s.href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Share on {s.label}"
					title="Share on {s.label}"
					onclick={() => track(`Share: ${s.label}`, shareUrl)}
					class="no-external-decoration {ROUND_ICON}"
				>
					<Icon icon={s.icon} width="19" height="19" />
				</a>
			{/each}
			<button
				type="button"
				onclick={copyLink}
				aria-label="Copy link"
				title={copied ? 'Copied' : 'Copy link'}
				class="{ROUND_ICON} {copied ? 'text-ecohubs-light' : ''}"
			>
				<Icon icon={copied ? 'tabler:check' : 'tabler:link'} width="19" height="19" />
			</button>
		</div>
		<div class="mt-3 flex justify-center">
			<button type="button" onclick={openQr} class={PILL_GHOST}>
				<Icon icon="tabler:qrcode" width="18" height="18" /> Show a QR code for this page
			</button>
		</div>

		<!-- FOOTER -->
		<footer class="mt-12 text-center">
			<img
				src={logo}
				alt=""
				class="mx-auto mb-3 block h-[30px] w-[30px] opacity-50 brightness-0 invert"
			/>
			<p class="text-[12px] text-ecohubs-base/50">
				<a
					href={MANIFESTO.href}
					target="_blank"
					rel="noopener noreferrer"
					onclick={() => track('Manifesto', MANIFESTO.href)}
					class="no-external-decoration text-ecohubs-light/80 hover:text-ecohubs-light"
					>{MANIFESTO.label}</a
				>
				<br />
				© {year} EcoHubs ·
				<a class="text-ecohubs-light/80" href="/">ecohubs.community</a>
			</p>
		</footer>
	</div>
</div>

<!-- QR lightbox -->
{#if qrOpen}
	<div class="fixed inset-0 z-50 flex items-center justify-center p-6">
		<button
			type="button"
			aria-label="Close QR code"
			onclick={() => (qrOpen = false)}
			class="absolute inset-0 bg-black/80 backdrop-blur-sm"
		></button>
		<div class="relative z-10 flex flex-col items-center">
			<img
				src={qrCode}
				alt="QR code that opens ecohubs.community/links"
				class="h-auto w-[min(78vw,360px)] rounded-2xl bg-white p-4"
			/>
			<p class="mt-4 text-center text-[13px] text-white/80">
				Scan to open this page on another phone
			</p>
			<button
				type="button"
				onclick={() => (qrOpen = false)}
				aria-label="Close"
				class="absolute -right-3 -top-3 grid h-9 w-9 place-items-center rounded-full bg-white text-ecohubs-deep transition-colors hover:bg-ecohubs-light"
			>
				<Icon icon="tabler:x" width="18" height="18" />
			</button>
		</div>
	</div>
{/if}

<style>
	/* Subtle film grain over the dark stage. Mirrors the .grain helper but is
	   tuned for dark sections. */
	.noise {
		background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
	}
</style>
