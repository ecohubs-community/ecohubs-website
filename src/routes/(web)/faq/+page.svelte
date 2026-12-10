<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { afterNavigate, replaceState } from '$app/navigation';
	import SEO from '$lib/components/SEO.svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { generateBreadcrumbs } from '$lib/config/seo';
	import { prefersReducedMotion } from '$lib/utils/animations';
	import { initScrollAnimations } from '$lib/utils/scroll-animations';
	import { MORE_CLASS, type FaqItem } from './data';
	import { groups, toolGroups, resolveLegacyAnchor } from './tools';

	const breadcrumbs = generateBreadcrumbs('faq');

	const KICKER = 'font-mono text-xs font-medium tracking-[0.16em] text-emerald-700 uppercase';
	const LINK =
		'text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark border-b pb-0.5 font-medium transition-colors';

	const total = groups.reduce((n, g) => n + g.items.length, 0);
	const num = (i: number) => String(i + 1).padStart(2, '0');

	/** Answer as plain text: tags out, and without the link line under it. */
	const MORE_LINE = new RegExp(`<span class="${MORE_CLASS}[\\s\\S]*?</span>`, 'g');
	const plain = (html: string) =>
		html
			.replace(MORE_LINE, '')
			.replace(/<[^>]+>/g, '')
			.trim();

	// The one FAQPage schema on the site: every question on this page, once.
	const seoFaq = groups
		.flatMap((g) => g.items)
		.map((it) => ({ question: it.q, answer: plain(it.a) }));

	/* ── Search ─────────────────────────────────────────────────────── */
	const toolLabel = new Map(toolGroups.flatMap((g) => g.items.map((it) => [it.id, g.label])));
	const searchable = groups.flatMap((g) =>
		g.items.map((it) => ({
			...it,
			tag: toolLabel.has(it.id) ? `${g.label} · ${toolLabel.get(it.id)}` : g.label,
			text: `${it.q} ${plain(it.a)}`.toLowerCase()
		}))
	);

	let query = $state('');
	const q = $derived(query.trim().toLowerCase());
	const searching = $derived(q.length > 0);
	const results = $derived(searching ? searchable.filter((it) => it.text.includes(q)) : []);

	let searchInput = $state<HTMLInputElement | null>(null);
	function clearSearch() {
		query = '';
		searchInput?.focus();
	}

	/* ── Anchors and deep links ─────────────────────────────────────── */
	/** Scroll to an anchor, opening it if it is a question. */
	function reveal(id: string, smooth = true) {
		const el = document.getElementById(id);
		if (!el) return;
		if (el instanceof HTMLDetailsElement) el.open = true;
		const behavior = smooth && !prefersReducedMotion() ? 'smooth' : 'auto';
		el.scrollIntoView({ behavior, block: 'start' });
	}

	/**
	 * Open the question in the URL. Anchors from the old five-section page
	 * (`#general`, `#ecosystem-what-is-votecast`, …) are rewritten to where that
	 * content lives now.
	 */
	async function openFromHash() {
		const raw = location.hash.replace(/^#/, '');
		let id = raw;
		try {
			id = decodeURIComponent(raw);
		} catch {
			/* A broken %-escape: look the hash up as it is. */
		}
		if (!id) return;
		if (searching) {
			query = '';
			await tick();
		}
		if (!document.getElementById(id)) {
			const moved = resolveLegacyAnchor(id);
			if (!moved) return;
			replaceState(`#${moved}`, {});
			id = moved;
		}
		reveal(id);
	}

	/** Group links: leave the search results first, so the target exists. */
	async function jump(id: string, e: MouseEvent) {
		if (!searching) return;
		e.preventDefault();
		query = '';
		await tick();
		replaceState(`#${id}`, {});
		reveal(id);
	}

	/* ── Copy a link to one question ────────────────────────────────── */
	let copiedId = $state('');
	let copyTimer: ReturnType<typeof setTimeout> | undefined;
	async function copyLink(id: string, e: Event) {
		e.preventDefault();
		e.stopPropagation();
		try {
			await navigator.clipboard.writeText(`${location.origin}${location.pathname}#${id}`);
		} catch {
			/* Clipboard blocked: the address bar still gets the link below. */
		}
		replaceState(`#${id}`, {});
		copiedId = id;
		clearTimeout(copyTimer);
		copyTimer = setTimeout(() => (copiedId = ''), 1500);
	}

	/* ── Side list: which group is on screen ────────────────────────── */
	let active = $state(groups[0].id);
	function trackActive() {
		let current = groups[0].id;
		for (const g of groups) {
			const el = document.getElementById(g.id);
			if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = g.id;
		}
		active = current;
	}

	// On the first load this runs while the router is still starting, and
	// `replaceState` refuses to run until it has: wait one task.
	afterNavigate(() => {
		setTimeout(openFromHash);
	});

	onMount(() => {
		let frame = 0;
		const onScroll = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(trackActive);
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		// A hash typed or pasted into the address bar on this page doesn't count
		// as a navigation, so it never reaches `afterNavigate`.
		window.addEventListener('hashchange', openFromHash);
		trackActive();

		// Only the opening and the closing animate: the questions are reference
		// material, and the list is swapped out while searching.
		if (!prefersReducedMotion()) initScrollAnimations('[data-scroll-animate]', { threshold: 0.15 });

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('hashchange', openFromHash);
			cancelAnimationFrame(frame);
		};
	});
</script>

<SEO
	title="EcoHubs FAQ: the questions people ask us"
	description="Answers to what people ask about EcoHubs: what it is, finding or starting a community, joining the Online Community, and how it is funded."
	ogImage="/og-default.jpg"
	{breadcrumbs}
	faq={seoFaq}
/>

<!-- One question. Shared by the groups and the search results. -->
{#snippet qa(item: FaqItem, tag: string | null)}
	<details id={item.id} class="group scroll-mt-28 border-t border-stone-200 py-[22px]">
		<!-- The plus has to stay the summary's last child: layout.css rotates
		     `summary > span:last-child` on open, and the copy button must not turn. -->
		<summary class="flex cursor-pointer list-none items-baseline gap-3">
			<span class="min-w-0 flex-1 pr-3">
				{#if tag}
					<span
						class="mb-1 block font-mono text-[10.5px] tracking-[0.14em] text-emerald-700 uppercase"
						>{tag}</span
					>
				{/if}
				<span class="text-ecohubs-deep font-serif text-xl leading-snug">{item.q}</span>
			</span>
			<button
				type="button"
				onclick={(e) => copyLink(item.id, e)}
				class="hover:text-ecohubs-primary focus-visible:ring-ecohubs-primary/40 shrink-0 rounded text-stone-400 opacity-40 transition-opacity group-hover:opacity-100 hover:opacity-100 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2"
				title="Copy link to this question"
				aria-label="Copy link to this question"
			>
				{#if copiedId === item.id}
					<span class="text-ecohubs-primary inline-flex items-center gap-1 text-xs font-medium">
						<Icon icon="tabler:check" class="h-3.5 w-3.5" aria-hidden="true" />Copied
					</span>
				{:else}
					<Icon icon="tabler:link" class="h-4 w-4" aria-hidden="true" />
				{/if}
			</button>
			<span
				aria-hidden="true"
				class="font-story text-ecohubs-primary text-[26px] leading-none italic transition-transform select-none group-open:rotate-45"
				>+</span
			>
		</summary>
		<div class="mt-3 max-w-[680px] text-[17px] leading-[1.7] text-stone-700">{@html item.a}</div>
	</details>
{/snippet}

<!-- ═══════════════════════════════════════════════════════════════════
     1. OPENING
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-ivory border-b border-stone-200 pt-32 pb-16 md:pt-40 md:pb-[72px]">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<div class="max-w-[820px]">
			<div
				data-hero-step="0"
				style="--hero-delay: 0s"
				class="mb-4 flex flex-wrap items-start justify-between gap-4"
			>
				<p class={KICKER}>Questions and answers</p>
				<Breadcrumbs items={breadcrumbs} />
			</div>
			<h1
				data-hero-step="0.1"
				style="--hero-delay: 0.1s"
				class="text-ecohubs-deep font-serif text-[40px] leading-[1.08] tracking-tight md:text-[56px] lg:text-[64px]"
			>
				What people ask
				<em class="font-story font-normal text-emerald-700 italic">before the first step</em>
			</h1>
			<p
				data-hero-step="0.2"
				style="--hero-delay: 0.2s"
				class="mt-6 max-w-[600px] text-lg leading-relaxed text-stone-800 md:text-[19px]"
			>
				The questions are grouped by what brings you here. If yours isn't here,
				<a href="/contact" class={LINK}>write to us</a>.
			</p>

			<form
				data-hero-step="0.3"
				style="--hero-delay: 0.3s"
				role="search"
				class="mt-8 max-w-[560px]"
				onsubmit={(e) => e.preventDefault()}
			>
				<label for="faq-search" class="sr-only">Search the questions</label>
				<div class="relative">
					<Icon
						icon="tabler:search"
						class="pointer-events-none absolute top-1/2 left-[18px] h-5 w-5 -translate-y-1/2 text-stone-400"
						aria-hidden="true"
					/>
					<input
						id="faq-search"
						bind:this={searchInput}
						type="search"
						bind:value={query}
						onkeydown={(e) => e.key === 'Escape' && clearSearch()}
						placeholder="Search the questions"
						class="faq-search focus:border-ecohubs-primary focus:ring-ecohubs-primary/20 h-[54px] w-full rounded-full border border-stone-300 bg-white pr-12 pl-[50px] text-base text-stone-800 transition-colors placeholder:text-stone-400 focus:ring-2 focus:outline-none"
					/>
					{#if query}
						<button
							type="button"
							onclick={clearSearch}
							aria-label="Clear search"
							class="hover:text-ecohubs-dark focus-visible:ring-ecohubs-primary/40 absolute top-1/2 right-3 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-stone-400 transition-colors hover:bg-stone-100 focus:outline-none focus-visible:ring-2"
						>
							<Icon icon="tabler:x" class="h-4 w-4" aria-hidden="true" />
						</button>
					{/if}
				</div>
			</form>

			<!-- Not animated: it leaves and comes back with the search. -->
			{#if !searching}
				<nav aria-label="Question groups" class="mt-[22px] flex flex-wrap gap-2">
					{#each groups as g (g.id)}
						<a
							href="#{g.id}"
							class="hover:border-ecohubs-primary/50 hover:text-ecohubs-dark inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-[15px] text-stone-800 transition-colors"
						>
							{g.label}
							<span class="font-mono text-[11px] text-stone-500">{g.items.length}</span>
						</a>
					{/each}
				</nav>
			{/if}
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     2. QUESTIONS
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-base">
	<div
		class="mx-auto flex max-w-7xl items-start gap-[72px] px-6 pt-16 pb-20 md:pt-[88px] md:pb-24 lg:px-8"
	>
		<aside class="sticky top-28 hidden w-60 flex-none lg:block">
			<p class="mb-3.5 font-mono text-[11px] tracking-[0.16em] text-stone-600 uppercase">
				{total} questions
			</p>
			<ol class="flex flex-col gap-0.5">
				{#each groups as g, i (g.id)}
					{@const current = !searching && active === g.id}
					<li>
						<a
							href="#{g.id}"
							onclick={(e) => jump(g.id, e)}
							aria-current={current ? 'location' : undefined}
							class="flex items-baseline gap-3 rounded-xl px-3 py-2 transition-colors {current
								? 'bg-ecohubs-ivory text-ecohubs-dark'
								: 'hover:text-ecohubs-dark text-stone-700'}"
						>
							<span
								class="font-mono text-[10.5px] tracking-[0.14em] {current
									? 'text-emerald-700'
									: 'text-stone-400'}">{num(i)}</span
							>
							<span class="font-serif text-base">{g.label}</span>
						</a>
					</li>
				{/each}
			</ol>
		</aside>

		<div class="min-w-0 flex-1">
			<!-- Mounted all along, so a screen reader announces the count when it changes. -->
			<p class="sr-only" aria-live="polite">
				{searching ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : ''}
			</p>
			{#if searching}
				<p class="mb-6 text-sm text-stone-600">
					{results.length}
					{results.length === 1 ? 'result' : 'results'} for “{query.trim()}”.
					<button type="button" onclick={clearSearch} class="text-ecohubs-primary hover:underline">
						Clear
					</button>
				</p>
				{#if results.length}
					<div class="border-b border-stone-200">
						{#each results as item (item.id)}
							{@render qa(item, item.tag)}
						{/each}
					</div>
				{:else}
					<p class="leading-relaxed text-stone-700">
						No questions match that. Try other words, or
						<a href="/contact" class={LINK}>send us the question</a>.
					</p>
				{/if}
			{:else}
				{#each groups as g, i (g.id)}
					<section id={g.id} class="scroll-mt-28 {i < groups.length - 1 ? 'mb-[72px]' : ''}">
						<p class="{KICKER} mb-2.5">{num(i)} · {g.items.length} questions</p>
						{#if g.id === 'tools'}
							<h2 class="text-ecohubs-deep font-serif text-[28px] leading-tight md:text-[34px]">
								{g.label}
							</h2>
							<p class="mt-3 max-w-[600px] text-base leading-relaxed text-stone-600">
								The same answers as on each tool's own page.
							</p>
							{#each toolGroups as t (t.id)}
								<div id={t.id} class="mt-9 scroll-mt-28">
									<div class="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
										<h3 class="text-ecohubs-deep font-serif text-[22px]">
											{t.label}
											<span class="font-mono text-xs tracking-[0.1em] text-stone-600"
												>({t.items.length})</span
											>
										</h3>
										<a href={t.href} class="{LINK} text-[15px]">{t.linkLabel}</a>
									</div>
									<div class="border-b border-stone-200">
										{#each t.items as item (item.id)}
											{@render qa(item, null)}
										{/each}
									</div>
								</div>
							{/each}
						{:else}
							<h2
								class="text-ecohubs-deep mb-5 font-serif text-[28px] leading-tight md:text-[34px]"
							>
								{g.label}
							</h2>
							<div class="border-b border-stone-200">
								{#each g.items as item (item.id)}
									{@render qa(item, null)}
								{/each}
							</div>
						{/if}
					</section>
				{/each}
			{/if}
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     3. CLOSING
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-deep text-stone-200">
	<div
		data-scroll-animate
		class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-12 gap-y-7 px-6 pt-20 pb-[88px] lg:px-8"
	>
		<div class="min-w-0 flex-[1_1_420px]">
			<p class="text-ecohubs-light mb-3 font-mono text-xs font-medium tracking-[0.16em] uppercase">
				Didn't find it?
			</p>
			<h2 class="text-ecohubs-base font-serif text-[28px] leading-[1.25] md:text-4xl">
				Send us your question. If others are likely to ask it too,
				<em class="font-story text-ecohubs-light font-normal italic">we add it here.</em>
			</h2>
		</div>
		<a
			href="/contact"
			class="bg-ecohubs-ivory text-ecohubs-deep inline-flex flex-none items-center justify-center rounded-full px-7 py-3.5 font-medium transition-colors hover:bg-white"
		>
			Write to us
		</a>
	</div>
</section>

<style>
	/* WebKit draws its own clear button on type="search"; the field has its own. */
	.faq-search::-webkit-search-cancel-button {
		-webkit-appearance: none;
		appearance: none;
	}
</style>
