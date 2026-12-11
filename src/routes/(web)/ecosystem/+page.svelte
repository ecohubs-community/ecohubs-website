<script lang="ts">
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { prefersReducedMotion } from '$lib/utils/animations';
	import {
		initScrollAnimations,
		initStaggeredScrollAnimations
	} from '$lib/utils/scroll-animations';
	import {
		intro,
		startPoints,
		purposes,
		allFour,
		communityCheck,
		closing,
		type ProjectLink
	} from './data';

	// Where a tile's image is anchored when it is cropped.
	const POSITION = {
		top: 'object-top',
		'top-left': 'object-left-top',
		center: 'object-center'
	} as const;

	const breadcrumbs = [
		{ name: 'Home', url: 'https://ecohubs.community/' },
		{ name: 'Ecosystem', url: 'https://ecohubs.community/ecosystem' }
	];

	// Centre of each purpose circle in the "all four" diagram.
	const diagramStops = [150, 410, 670, 930];

	onMount(() => {
		if (prefersReducedMotion()) return;
		initScrollAnimations('[data-scroll-animate]', { threshold: 0.15 });
		initStaggeredScrollAnimations('[data-scroll-stagger]', {
			threshold: 0.1,
			staggerDelay: 0.06
		});
	});

	const TERTIARY =
		'text-ecohubs-dark border-ecohubs-dark/40 hover:border-ecohubs-dark border-b pb-0.5 font-medium transition-colors';
</script>

<SEO
	title="The EcoHubs ecosystem: every project and what it's for"
	description="Every EcoHubs project in one place: what it is for, whether it needs a sign-up, and where to open it. All of them are free."
	ogImage="/og-default.jpg"
	ogImageAlt="EcoHubs"
	{breadcrumbs}
/>

{#snippet projectLink(link: ProjectLink, onDark = false)}
	{@const tone = onDark
		? 'text-ecohubs-base border-ecohubs-light/50 hover:border-ecohubs-light border-b pb-0.5 font-medium transition-colors'
		: TERTIARY}
	{#if link.external}
		<a
			href={link.href}
			target="_blank"
			rel="noopener noreferrer"
			class="no-external-decoration {tone}">{link.label} ↗</a
		>
	{:else}
		<a href={link.href} class={tone}>{link.label} →</a>
	{/if}
{/snippet}

<!-- ═══════════════════════════════════════════════════════════════════
     1. OPENING
═══════════════════════════════════════════════════════════════════ -->
<section class="relative pt-36 pb-20 md:pt-44 md:pb-24">
	<div class="mx-auto max-w-7xl px-6 lg:px-8">
		<p
			data-scroll-animate
			class="font-mono mb-5 text-xs tracking-[0.16em] text-stone-600 uppercase"
		>
			{intro.kicker}
		</p>
		<h1
			data-scroll-animate
			class="text-ecohubs-deep max-w-4xl font-serif text-4xl leading-[1.08] md:text-5xl lg:text-[60px]"
		>
			{intro.headline}
		</h1>

		<div class="mt-8 grid items-start gap-6 lg:grid-cols-5 lg:gap-14">
			<p data-scroll-animate class="text-xl leading-relaxed text-stone-800 lg:col-span-3">
				{intro.lead}
			</p>
			<div
				data-scroll-animate
				class="bg-ecohubs-ivory rounded-3xl border border-stone-200 px-6 py-5 lg:col-span-2"
			>
				<p class="text-[15px] leading-relaxed text-stone-700">{intro.free}</p>
				<p class="font-mono mt-4 mb-1 text-[11px] tracking-[0.16em] text-stone-600 uppercase">
					Where to start
				</p>
				<ul>
					{#each startPoints as start (start.href)}
						<li
							class="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-stone-200 py-2.5 text-[15px]"
						>
							<span class="text-stone-700">{start.who}</span>
							<a href={start.href} class={TERTIARY}>{start.label} →</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<!-- The four purposes in a row; each one jumps to its section. -->
		<nav aria-label="The four purposes" class="relative mt-16">
			<span
				aria-hidden="true"
				class="bg-ecohubs-primary/40 absolute top-2 right-0 left-2 hidden h-[1.5px] md:block"
			></span>
			<ul data-scroll-stagger class="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
				{#each purposes as purpose (purpose.id)}
					<li>
						<a href="#{purpose.id}" class="group relative block pt-[30px]">
							<span
								aria-hidden="true"
								class="border-ecohubs-primary bg-ecohubs-base absolute top-0 left-0 h-[17px] w-[17px] rounded-full border-[1.5px]"
							></span>
							<span class="flex items-baseline gap-3">
								<span class="text-ecohubs-primary font-serif text-5xl leading-none"
									>{purpose.number}</span
								>
								<span
									class="font-mono text-[13px] font-medium tracking-[0.2em] text-emerald-700 uppercase group-hover:text-ecohubs-dark"
									>{purpose.word}</span
								>
							</span>
							<span class="mt-2 block text-[15px] text-stone-600">{purpose.headline}</span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     2. THE FOUR PURPOSES
     The vertical rule on the left carries on from the row above, so the
     first section starts it at the circle and the last one ends it there.
═══════════════════════════════════════════════════════════════════ -->
{#each purposes as purpose, i (purpose.id)}
	{@const ivory = i % 2 === 0}
	{@const first = i === 0}
	{@const last = i === purposes.length - 1}
	<section
		id={purpose.id}
		class="scroll-mt-24 border-t border-stone-200 {ivory ? 'bg-ecohubs-ivory' : 'bg-ecohubs-base'}"
	>
		<div
			class="relative mx-auto grid max-w-7xl gap-8 px-6 py-16 md:py-[72px] md:pb-[88px] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-[72px] lg:pr-8 lg:pl-[104px]"
		>
			<span
				aria-hidden="true"
				class="bg-ecohubs-primary/40 absolute left-[55px] hidden w-[1.5px] lg:block {first
					? 'top-32 bottom-0'
					: last
						? 'top-0 h-32'
						: 'top-0 bottom-0'}"
			></span>
			<span
				aria-hidden="true"
				class="border-ecohubs-primary absolute top-[120px] left-[46px] hidden h-[17px] w-[17px] rounded-full border-[1.5px] lg:block {ivory
					? 'bg-ecohubs-ivory'
					: 'bg-ecohubs-base'}"
			></span>

			<div data-scroll-animate>
				<div class="flex items-baseline gap-[18px]">
					<span
						class="text-ecohubs-primary font-serif text-[88px] leading-none md:text-[112px]"
						aria-hidden="true">{purpose.number}</span
					>
					<span
						class="font-mono text-[15px] font-medium tracking-[0.22em] text-emerald-700 uppercase"
						>{purpose.word}</span
					>
				</div>
				<h2
					class="text-ecohubs-deep mt-5 font-serif text-3xl leading-tight md:text-[38px] md:leading-[1.15]"
				>
					{purpose.headline}
				</h2>
				<p class="mt-4 text-[17px] leading-relaxed text-stone-700">{purpose.problem}</p>
			</div>

			<div data-scroll-stagger class="min-w-0">
				{#each purpose.projects as project (project.name)}
					<article class="flex items-start gap-8 border-t border-stone-200 py-7">
						<div class="min-w-0 flex-1">
							<h3 class="text-ecohubs-deep font-serif text-2xl">
								{project.name}
								{#if project.badge}
									<span
										class="font-mono ml-1.5 rounded-full bg-amber-100 px-2.5 py-1 align-middle text-[11px] tracking-[0.1em] text-amber-800 uppercase"
										>{project.badge}</span
									>
								{/if}
							</h3>
							<p class="mt-2 text-base leading-[1.65] text-stone-800">
								{#if project.fullName}{project.fullName}.
								{/if}{project.description}
							</p>
							{#if project.access}
								<p class="font-mono mt-2.5 text-xs leading-relaxed text-stone-600">
									{project.access}
								</p>
							{/if}
							{#if project.links.length}
								<p class="mt-3.5 flex flex-wrap gap-x-[22px] gap-y-2 text-[15px]">
									{#each project.links as link (link.href)}
										{@render projectLink(link)}
									{/each}
								</p>
							{/if}
						</div>

						{#if project.image}
							{@const img = project.image}
							<div
								class="bg-ecohubs-ivory hidden h-[150px] w-[168px] shrink-0 overflow-hidden rounded-2xl border border-stone-200 sm:block"
							>
								{#if typeof img.src === 'string'}
									<img
										src={img.src}
										alt={img.alt}
										loading="lazy"
										width="168"
										height="150"
										class="h-full w-full object-cover {POSITION[img.position ?? 'center']}"
									/>
								{:else}
									<enhanced:img
										src={img.src}
										alt={img.alt}
										sizes="168px"
										loading="lazy"
										class="h-full w-full object-cover {POSITION[img.position ?? 'center']}"
									/>
								{/if}
							</div>
						{:else if project.image === undefined}
							<!-- Honest placeholder until a real screenshot exists. -->
							<div
								aria-hidden="true"
								class="hatch font-mono hidden h-[150px] w-[168px] shrink-0 items-center justify-center rounded-2xl border border-stone-200 p-3 text-center text-[10px] tracking-[0.14em] text-stone-500 uppercase sm:flex"
							>
								Screenshot<br />to come
							</div>
						{/if}
					</article>
				{/each}

				{#if purpose.note}
					<p class="border-t border-stone-200 pt-[22px] text-[15px] leading-relaxed text-stone-600">
						{purpose.note}
					</p>
				{/if}
			</div>
		</div>
	</section>
{/each}

<!-- ═══════════════════════════════════════════════════════════════════
     3. TWO PROJECTS WORK ON ALL FOUR
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-deep text-ecohubs-ivory">
	<div class="mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-8">
		<h2
			data-scroll-animate
			class="text-ecohubs-base font-serif text-3xl leading-tight md:text-[40px] md:leading-[1.15]"
		>
			{allFour.headline}
		</h2>

		<!-- Two lines, one per project, running through all four purposes. -->
		<svg
			viewBox="0 0 1136 150"
			role="img"
			aria-label="EcoHub One and the EcoHubs Network each run through all four purposes: accessible, resilient, replicable and ordinary."
			class="mt-9 hidden w-full max-w-[1136px] md:block"
		>
			<path
				d="M 70 44 Q 105 49 150 70 Q 280 130 410 70 Q 540 10 670 70 Q 800 130 930 70 Q 975 49 1010 44"
				fill="none"
				stroke-width="1.5"
				stroke-dasharray="4 5"
				stroke-linecap="round"
				class="stroke-ecohubs-ivory/75"
			/>
			<path
				d="M 70 96 Q 105 91 150 70 Q 280 10 410 70 Q 540 130 670 70 Q 800 10 930 70 Q 975 91 1010 96"
				fill="none"
				stroke-width="1.5"
				stroke-linecap="round"
				class="stroke-ecohubs-light"
			/>
			{#each purposes as purpose, i (purpose.id)}
				{@const cx = diagramStops[i]}
				<circle
					{cx}
					cy="70"
					r="22"
					stroke-width="1.5"
					class="fill-ecohubs-deep stroke-ecohubs-light"
				/>
				<text x={cx} y="77" text-anchor="middle" font-size="20" class="fill-ecohubs-base font-serif"
					>{purpose.number}</text
				>
				<text
					x={cx}
					y="132"
					text-anchor="middle"
					font-size="11"
					letter-spacing="1.8"
					class="font-mono fill-stone-300">{purpose.word.toUpperCase()}</text
				>
			{/each}
			<text
				x="1022"
				y="48"
				font-size="11"
				letter-spacing="1.6"
				class="font-mono fill-ecohubs-ivory/85">NETWORK</text
			>
			<text
				x="1022"
				y="100"
				font-size="11"
				letter-spacing="1.6"
				class="font-mono fill-ecohubs-light">ECOHUB ONE</text
			>
		</svg>

		<div class="mt-14 grid gap-x-16 gap-y-14 md:grid-cols-2">
			{#each allFour.projects as project (project.name)}
				<article data-scroll-animate class="min-w-0">
					<figure>
						{#if project.illustration}
							<img
								src={project.illustration.src}
								alt={project.illustration.alt}
								width="1600"
								height="900"
								loading="lazy"
								class="aspect-video w-full rounded-[20px] object-cover"
							/>
						{:else}
							<div
								aria-hidden="true"
								class="hatch-dark font-mono border-ecohubs-ivory/20 text-ecohubs-ivory/60 flex aspect-video items-center justify-center rounded-[20px] border p-6 text-center text-[11px] tracking-[0.14em] uppercase"
							>
								Illustration to come
							</div>
						{/if}
						<figcaption class="font-story text-ecohubs-ivory/65 mt-2.5 text-sm italic">
							{project.caption}
						</figcaption>
					</figure>

					<h3 class="text-ecohubs-base mt-7 flex items-center gap-3 font-serif text-[30px]">
						<svg aria-hidden="true" width="34" height="8" viewBox="0 0 34 8" class="shrink-0">
							<path
								d="M1 4 H33"
								stroke-width="1.5"
								stroke-linecap="round"
								fill="none"
								stroke-dasharray={project.line === 'dashed' ? '4 5' : undefined}
								class={project.line === 'dashed'
									? 'stroke-ecohubs-ivory/75'
									: 'stroke-ecohubs-light'}
							/>
						</svg>
						{project.name}
					</h3>
					<p class="mt-3 text-[17px] leading-[1.65] text-stone-200">{project.description}</p>
					<p class="mt-[18px] flex flex-wrap gap-x-6 gap-y-2">
						{#each project.links as link (link.href)}
							{@render projectLink(link, true)}
						{/each}
					</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     3b. A FREE CHECK FOR EXISTING COMMUNITIES
     Set apart from the tools, because it is a service rather than a tool.
═══════════════════════════════════════════════════════════════════ -->
<section class="mx-auto max-w-7xl px-6 py-20 md:py-[88px] lg:px-8">
	<div
		data-scroll-animate
		class="grid items-center gap-8 rounded-[28px] border border-stone-200 bg-white px-7 py-9 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 md:px-12 md:py-11"
	>
		<div class="min-w-0">
			<p class="font-mono mb-3 text-xs tracking-[0.16em] text-amber-800 uppercase">
				{communityCheck.kicker}
			</p>
			<h2 class="text-ecohubs-deep font-serif text-3xl leading-tight md:text-[34px]">
				{communityCheck.headline}
			</h2>
			<p class="mt-3.5 text-[17px] leading-[1.65] text-stone-800">{communityCheck.body}</p>
		</div>

		<div class="flex flex-col items-start gap-6 md:items-center">
			<svg
				viewBox="0 0 240 172"
				width="240"
				height="172"
				role="img"
				aria-label="A short multiple-choice quiz"
				class="hidden md:block"
			>
				<rect
					x="1"
					y="1"
					width="238"
					height="170"
					rx="18"
					stroke-width="1.5"
					class="fill-ecohubs-base stroke-ecohubs-dark"
				/>
				<rect x="24" y="22" width="192" height="4" rx="2" class="fill-stone-200" />
				<rect x="24" y="22" width="80" height="4" rx="2" class="fill-ecohubs-primary" />
				<g stroke-width="1.5" stroke-linecap="round" fill="none" class="stroke-ecohubs-dark">
					<path d="M24 52 H150" />
					<path d="M24 98 H128" />
					<path d="M24 144 H140" />
				</g>
				<g stroke-width="1.5" class="fill-ecohubs-base stroke-ecohubs-dark">
					{#each [70, 116] as cy (cy)}
						{#each [160, 184, 208] as cx (cx)}
							<circle {cx} {cy} r="7" />
						{/each}
					{/each}
				</g>
				<circle cx="184" cy="70" r="4" class="fill-ecohubs-primary" />
				<circle cx="208" cy="116" r="4" class="fill-ecohubs-primary" />
				<g stroke-width="1.5" stroke-linecap="round" class="stroke-stone-400">
					<path d="M24 70 H120" />
					<path d="M24 116 H108" />
				</g>
			</svg>
			<a
				href={communityCheck.cta.href}
				class="bg-ecohubs-dark hover:bg-ecohubs-deep inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium text-white transition-colors"
			>
				{communityCheck.cta.label}
			</a>
		</div>
	</div>
</section>

<!-- ═══════════════════════════════════════════════════════════════════
     4. CLOSING
═══════════════════════════════════════════════════════════════════ -->
<section class="bg-ecohubs-ivory border-t border-stone-200">
	<div
		data-scroll-stagger
		class="mx-auto grid max-w-7xl gap-12 px-6 pt-20 pb-24 md:grid-cols-2 md:gap-[72px] md:pt-[88px] md:pb-[104px] lg:px-8"
	>
		{#each closing as block (block.title)}
			<div class="flex min-w-0 flex-col items-start">
				<h2 class="text-ecohubs-deep font-serif text-3xl">{block.title}</h2>
				<p class="mt-3 mb-6 flex-1 text-[17px] leading-[1.65] text-stone-800">{block.body}</p>
				{#if block.primary}
					<a
						href={block.cta.href}
						class="bg-ecohubs-dark hover:bg-ecohubs-deep inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium text-white transition-colors"
					>
						{block.cta.label}
					</a>
				{:else}
					<a
						href={block.cta.href}
						class="hover:border-ecohubs-dark hover:text-ecohubs-dark inline-flex items-center justify-center rounded-full border border-stone-300 bg-transparent px-7 py-3.5 font-medium text-stone-800 transition-colors"
					>
						{block.cta.label}
					</a>
				{/if}
			</div>
		{/each}
	</div>
</section>

<style>
	/* Hatched tiles for pictures that don't exist yet (design system:
	   "honest placeholders"). Colors come from the brand tokens. */
	.hatch {
		background: repeating-linear-gradient(
			135deg,
			color-mix(in srgb, var(--color-ecohubs-ivory) 82%, var(--color-ecohubs-muted)) 0 10px,
			var(--color-ecohubs-ivory) 10px 20px
		);
	}

	.hatch-dark {
		background: repeating-linear-gradient(
			135deg,
			color-mix(in srgb, var(--color-ecohubs-ivory) 6%, transparent) 0 10px,
			transparent 10px 20px
		);
	}
</style>
