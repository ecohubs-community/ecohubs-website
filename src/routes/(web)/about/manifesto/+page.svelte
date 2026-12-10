<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import ManifestoSeal from './ManifestoSeal.svelte';
	import { manifesto, practice } from './data';

	// A reading page that is also printed, so nothing here animates: the scroll
	// reveal hides content until it is scrolled to, which a printer never does.

	const breadcrumbs = [
		{ name: 'Home', url: 'https://ecohubs.community/' },
		{ name: 'About', url: 'https://ecohubs.community/about' },
		{ name: 'Manifesto', url: 'https://ecohubs.community/about/manifesto' }
	];

	const versionLine = `Version ${manifesto.version} · ${manifesto.date}`;

	const TERTIARY =
		'border-b border-ecohubs-dark/40 pb-0.5 font-medium text-ecohubs-dark transition-colors hover:border-ecohubs-dark';
	const PARAGRAPH =
		'mb-5 font-serif text-lg leading-[1.75] font-light text-ecohubs-text md:text-xl print:mb-3 print:text-[11.5pt] print:leading-[1.6] print:break-inside-avoid';
</script>

<SEO
	title="The EcoHubs Manifesto"
	description="What EcoHubs believes about small, rooted communities, regeneration, cooperation and shared knowledge. Read it here or download the PDF."
	ogImage="/og-default.jpg"
	{breadcrumbs}
/>

<div class="manifesto-page">
	<!-- ═══════════════════════════════════════════════════════════════════
	     1. OPENING
	═══════════════════════════════════════════════════════════════════ -->
	<section class="pt-36 pb-16 md:pt-44 md:pb-20 print:hidden">
		<div class="mx-auto max-w-7xl px-6 lg:px-8">
			<div class="mb-10">
				<Breadcrumbs items={breadcrumbs} />
			</div>
			<div class="mx-auto max-w-3xl text-center">
				<div class="kicker mb-4 text-emerald-700">The Manifesto</div>
				<h1 class="font-serif text-[40px] leading-[1.08] text-ecohubs-deep md:text-6xl">
					The EcoHubs <em class="font-story text-emerald-700 italic">Manifesto</em>
				</h1>
				<p class="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-stone-800 md:text-[19px]">
					What we believe, and why EcoHubs exists, on one page. We change it as we learn.
				</p>
				<div class="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3.5">
					<a
						href={manifesto.pdf}
						download
						class="inline-flex items-center gap-2.5 rounded-full bg-ecohubs-dark px-7 py-3.5 font-medium text-white transition-colors hover:bg-ecohubs-deep"
					>
						<Icon icon="tabler:download" class="h-4 w-4" aria-hidden="true" />
						Download the PDF
					</a>
					<span class="font-mono text-xs tracking-[0.14em] text-stone-600 uppercase">
						{versionLine}
					</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ═══════════════════════════════════════════════════════════════════
	     2. THE SHEET
	═══════════════════════════════════════════════════════════════════ -->
	<section
		class="overflow-hidden border-t border-stone-200 bg-ecohubs-ivory px-5 pt-20 pb-24 md:pt-24 md:pb-32 print:overflow-visible print:border-0 print:bg-transparent print:p-0"
	>
		<div class="relative mx-auto max-w-[800px]">
			<!-- The second sheet peeking out underneath. -->
			<div
				aria-hidden="true"
				class="absolute inset-0 translate-x-2.5 translate-y-3.5 rotate-[1.4deg] rounded-md border border-stone-200 bg-stone-50 print:hidden"
			></div>

			<article
				class="sheet soft-shadow grain relative rounded-md border border-stone-200 bg-ecohubs-base px-6 pt-10 pb-12 sm:px-12 md:px-24 md:pt-24 md:pb-20 print:rounded-none print:border-0 print:bg-transparent print:p-0 print:shadow-none print:before:hidden"
			>
				<div class="relative">
					<p class="font-mono text-center text-[11px] tracking-[0.22em] text-stone-600 uppercase">
						EcoHubs
					</p>
					<h2
						class="mt-2.5 text-center font-serif text-[28px] leading-tight text-ecohubs-deep md:text-4xl"
					>
						The EcoHubs Manifesto
					</h2>

					{#each manifesto.parts as part, pi (pi)}
						<div
							aria-hidden="true"
							class="my-10 flex items-center justify-center gap-3.5 print:my-6"
						>
							<span class="h-px w-14 bg-ecohubs-dark/25"></span>
							<span class="h-1.5 w-1.5 rounded-full bg-ecohubs-primary"></span>
							<span class="h-px w-14 bg-ecohubs-dark/25"></span>
						</div>
						{#each part as paragraph, i (i)}
							<p class="{PARAGRAPH} {pi === 0 && i === 0 ? 'opening' : ''}">{paragraph}</p>
						{/each}
					{/each}

					<div
						class="mt-12 flex flex-wrap items-end justify-between gap-8 print:mt-8 print:break-inside-avoid"
					>
						<div class="min-w-0">
							<p class="font-story text-[30px] leading-tight text-ecohubs-dark italic">
								{manifesto.signature}
							</p>
							<span
								aria-hidden="true"
								class="mt-2.5 block h-px w-[220px] max-w-full bg-ecohubs-dark/30"
							></span>
							<p class="font-mono mt-2.5 text-[11px] tracking-[0.14em] text-stone-600 uppercase">
								{versionLine}
							</p>
						</div>
						<div class="seal ml-auto -mb-1 w-[148px] flex-none -rotate-[9deg] print:w-[110px]">
							<ManifestoSeal />
						</div>
					</div>

					<p class="mt-10 hidden text-center text-[9pt] text-stone-600 print:block">
						ecohubs.community/about/manifesto
					</p>
				</div>
			</article>
		</div>

		<p class="mt-14 text-center text-[15px] text-stone-700 print:hidden">
			Prefer it on paper?
			<a href={manifesto.pdf} download class={TERTIARY}>Download the PDF →</a>
		</p>
	</section>

	<!-- ═══════════════════════════════════════════════════════════════════
	     3. WHERE THIS LEADS
	═══════════════════════════════════════════════════════════════════ -->
	<section class="border-t border-stone-200 bg-ecohubs-base py-20 md:py-24 print:hidden">
		<div class="mx-auto max-w-7xl px-6 lg:px-8">
			<div class="kicker mb-4 text-emerald-700">Where this leads</div>
			<h2 class="font-serif text-3xl leading-tight text-ecohubs-deep md:text-[40px]">
				How we put it into practice
			</h2>
			<div class="mt-10 grid gap-4 md:grid-cols-3">
				{#each practice as item (item.href)}
					<article
						class="flex flex-col rounded-3xl border border-stone-200/80 bg-white p-7 transition-colors hover:border-ecohubs-primary/50"
					>
						<div class="font-mono text-[11px] tracking-[0.16em] text-emerald-700 uppercase">
							{item.kicker}
						</div>
						<p class="mt-3.5 flex-1 text-base leading-relaxed text-stone-800">{item.body}</p>
						<p class="mt-6 text-[15px]">
							<a href={item.href} class={TERTIARY}>{item.cta} →</a>
						</p>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- ═══════════════════════════════════════════════════════════════════
	     4. CLOSING
	═══════════════════════════════════════════════════════════════════ -->
	<section class="bg-ecohubs-deep text-stone-200 print:hidden">
		<div class="mx-auto max-w-7xl px-6 py-24 text-center md:py-28 lg:px-8">
			<h2
				class="mx-auto max-w-3xl font-serif text-[32px] leading-tight text-ecohubs-base md:text-[44px]"
			>
				Help us write the next version
			</h2>
			<p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed">
				The way in is the EcoHubs Online Community, where members share what they learn and help
				shape what comes next.
			</p>
			<div class="mt-8 flex flex-wrap justify-center gap-3">
				<a
					href="/join"
					class="inline-block rounded-full bg-ecohubs-ivory px-7 py-3.5 font-medium text-ecohubs-deep transition-colors hover:bg-white"
				>
					Start your application
				</a>
				<a
					href="/contact"
					class="inline-block rounded-full border border-ecohubs-ivory/35 px-7 py-3.5 font-medium text-ecohubs-base transition-colors hover:border-ecohubs-ivory"
				>
					Get in touch
				</a>
			</div>
		</div>
	</section>
</div>

<style>
	/* The opening drop cap, as in the design: Fraunces italic, emerald. The
	   shared `.drop-cap` is sized for story beats; this one sits on lighter,
	   smaller body type, so it is drawn a touch larger. */
	.opening::first-letter {
		font-family: var(--font-story);
		font-style: italic;
		font-weight: 500;
		font-size: 4.6rem;
		line-height: 0.9;
		float: left;
		padding: 0.3rem 0.7rem 0 0;
		color: var(--color-ecohubs-dark);
	}

	.seal {
		print-color-adjust: exact;
		-webkit-print-color-adjust: exact;
	}

	@media print {
		/* Print only the sheet. Everything in <body> that is neither <main>, inside
		   it, nor one of its ancestors — the nav, the footer, the background
		   canvas, banners and modals — is dropped. Scoped through
		   `.manifesto-page` so the rule cannot reach any other page, even after
		   this stylesheet has been preloaded. */
		:global(
			body:has(.manifesto-page) :not(:has(#main-content)):not(#main-content):not(#main-content *)
		) {
			display: none !important;
		}

		.opening::first-letter {
			font-size: 3.4rem;
		}

		/* .soft-shadow is a plain class, so print:shadow-none does not reach it,
		   and the page background would print as a grey panel. */
		.sheet {
			box-shadow: none !important;
		}
		:global(body:has(.manifesto-page)) {
			background: white !important;
		}
	}
</style>
