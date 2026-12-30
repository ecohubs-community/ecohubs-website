<script lang="ts">
	import { onMount, tick } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import SpamCheck, { SpamCheckError } from '$lib/components/SpamCheck.svelte';
	import fruithavenTeam from '$lib/assets/fruithaven-team.webp';
	import Logo from '$lib/assets/Logo.svg';
	import LogoOnDark from '$lib/assets/Logo-on-dark.svg';
	import { QUESTIONS, OPTIONS, tierFor, type AnswerKey } from './data';
	import { MAUTIC_RESILIENCE_ASSESSMENT } from '$lib/config/mautic';
	import { getMauticContactId } from '$lib/utils/mautic';
	import { SEO_CONFIG } from '$lib/config/seo';

	const SEO_PAGE = SEO_CONFIG.pages.communityResilienceAssessment;

	/* ─── Structured data ────────────────────────────────────────── *
	 * FAQ pairs mirror the three "worries" accordion below; emitting
	 * FAQPage here (this landing page is a self-contained SEO island)
	 * makes it eligible for FAQ rich results. The WebPage/Service
	 * schema describes the free assessment itself.                    */
	const seoFaq = [
		{
			question: 'Our community is small or informal. Is this assessment for us?',
			answer:
				'Yes. It is for any intentional community, new or long-established. It is most useful once about five people share a space, but one person preparing a future community can take it too. Small and informal communities often have the most implicit rules, and the most to gain from making them explicit.'
		},
		{
			question: "We've been around for years. Aren't we past this?",
			answer:
				'Established communities often discover the deepest gaps. The longer something has worked informally, the more painful it tends to be when the informal version breaks.'
		},
		{
			question: "We don't want to be judged. What does the report do?",
			answer:
				"There is no score and no pass or fail. The report shows what's defined and what isn't, so you can decide what to do next."
		}
	];

	const assessmentSchema = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		name: 'Community Resilience Assessment',
		url: `${SEO_CONFIG.siteUrl}/community-resilience-assessment`,
		description:
			'A free 5-minute self-assessment for intentional communities, measuring how clearly a community’s key agreements are written down, followed by a human-written gap report.',
		inLanguage: 'en',
		isPartOf: { '@type': 'WebSite', name: SEO_CONFIG.siteName, url: SEO_CONFIG.siteUrl },
		about: {
			'@type': 'Service',
			name: 'Community Resilience Assessment & Report',
			serviceType: 'Community governance assessment',
			provider: {
				'@type': 'Organization',
				name: SEO_CONFIG.organization.name,
				url: SEO_CONFIG.siteUrl
			},
			areaServed: 'Worldwide',
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
		}
	};

	const MAUTIC_FORM_KEY = 'resilience-assessment';
	const QUIZ_SUMMARY_FIELD = MAUTIC_RESILIENCE_ASSESSMENT.quizSummaryField;

	/* ─── Quiz state ─────────────────────────────────────────────── */
	let index = $state(0);
	let answers: (AnswerKey | null)[] = $state(QUESTIONS.map(() => null));
	let phase: 'quiz' | 'result' = $state('quiz');

	/* ─── Email-gated form state ─────────────────────────────────── */
	let quizEmail = $state('');
	let extrasOpen = $state(false);
	let communityName = $state('');
	let communityWebsite = $state('');
	let communityLocation = $state('');
	let communitySize = $state('');
	let quizFormDone = $state(false);
	let quizSubmitting = $state(false);
	let quizError = $state('');
	let quizSpamCheck = $state<SpamCheck>();

	/* ─── Final-CTA form state ───────────────────────────────────── */
	let form2Email = $state('');
	let form2Done = $state(false);
	let form2Submitting = $state(false);
	let form2Error = $state('');
	let form2SpamCheck = $state<SpamCheck>();

	/* ─── Derived score / breakdown / tier ───────────────────────── */
	const totalScore = $derived(
		answers.reduce<number>((sum, ans) => {
			if (!ans) return sum;
			const opt = OPTIONS.find((o) => o.key === ans);
			return sum + (opt?.value ?? 0);
		}, 0)
	);

	const counts = $derived.by(() => {
		const c = { explicit: 0, partial: 0, missing: 0 };
		for (const a of answers) {
			if (a === 'yes') c.explicit++;
			else if (a === 'partial') c.partial++;
			else c.missing++;
		}
		return c;
	});

	const tierInfo = $derived(tierFor(totalScore));

	const pct = (n: number) => Math.round((n / QUESTIONS.length) * 100);

	/* ─── Quiz summary sent to Mautic ────────────────────────────── *
	 * Human-readable; lands in the `resilience_assessment_qui` custom
	 * field so a reviewer can read it at a glance in the contact.    */
	const quizSummary = $derived.by(() => {
		const t = tierInfo;
		const c = counts;
		const lines: string[] = [
			`Score: ${totalScore} / ${QUESTIONS.length}`,
			`Tier: ${t.name}`,
			`Breakdown: ${c.explicit} explicit (${pct(c.explicit)}%) · ${c.partial} partial (${pct(c.partial)}%) · ${c.missing} missing (${pct(c.missing)}%)`,
			'',
			'Answers:'
		];
		QUESTIONS.forEach((q, i) => {
			const key = answers[i] ?? 'unsure';
			const opt = OPTIONS.find((o) => o.key === key);
			lines.push(`${String(i + 1).padStart(2, ' ')}. ${q.label}: ${opt?.short ?? key}`);
		});
		return lines.join('\n');
	});

	/* ─── Progressive disclosure of the optional fields ──────────── *
	 * Reveal the optional community-info fields once the email field
	 * looks plausibly valid. Done as an effect so it works whether
	 * the value is typed, pasted, or autofilled.                     */
	$effect(() => {
		if (!extrasOpen && quizEmail.includes('@') && quizEmail.includes('.')) {
			extrasOpen = true;
		}
	});

	/* ─── Quiz navigation ────────────────────────────────────────── */
	function selectOption(key: AnswerKey) {
		answers[index] = key;
	}

	async function next() {
		if (!answers[index]) return;
		if (index < QUESTIONS.length - 1) {
			index++;
		} else {
			phase = 'result';
			await tick();
			scrollToQuiz();
		}
	}

	function back() {
		if (index > 0) index--;
	}

	async function restart() {
		phase = 'quiz';
		index = 0;
		await tick();
		scrollToQuiz();
	}

	function scrollToQuiz() {
		const quiz = document.getElementById('quiz');
		if (!quiz) return;
		const rect = quiz.getBoundingClientRect();
		if (rect.top < -40) {
			window.scrollTo({ top: window.scrollY + rect.top - 40, behavior: 'smooth' });
		}
	}

	/* ─── Form submission ────────────────────────────────────────── *
	 * Both forms POST to `/api/mautic`, which validates against the    *
	 * server-side allowlist and forwards to Mautic — stitching the     *
	 * submission onto the tracked visitor via their `mtcId`.           */
	async function submitToMautic(
		fields: Record<string, string>,
		spamCheck: SpamCheck | undefined
	): Promise<boolean> {
		const res = await fetch('/api/mautic', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				form: MAUTIC_FORM_KEY,
				fields,
				mtcId: getMauticContactId(),
				turnstileToken: await spamCheck?.getToken()
			})
		});
		const data = await res.json().catch(() => null);
		return res.ok && data?.success === true;
	}

	async function onQuizFormSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (quizSubmitting) return;
		quizSubmitting = true;
		quizError = '';
		try {
			const ok = await submitToMautic(
				{
					email: quizEmail,
					ccommunity_name: communityName,
					ccommunity_website: communityWebsite,
					ccommunity_location: communityLocation,
					ccommunity_size: communitySize,
					[QUIZ_SUMMARY_FIELD]: quizSummary
				},
				quizSpamCheck
			);
			if (ok) quizFormDone = true;
			else quizError = 'Something went wrong. Please try again.';
		} catch (err) {
			quizError =
				err instanceof SpamCheckError ? err.message : 'Something went wrong. Please try again.';
		} finally {
			quizSubmitting = false;
		}
	}

	async function onForm2Submit(e: SubmitEvent) {
		e.preventDefault();
		if (form2Submitting) return;
		form2Submitting = true;
		form2Error = '';
		try {
			const ok = await submitToMautic({ email: form2Email }, form2SpamCheck);
			if (ok) form2Done = true;
			else form2Error = 'Something went wrong. Please try again.';
		} catch (err) {
			form2Error =
				err instanceof SpamCheckError ? err.message : 'Something went wrong. Please try again.';
		} finally {
			form2Submitting = false;
		}
	}

	/* ─── Pie slices for the result ──────────────────────────────── */
	const pieSlices = $derived.by(() => {
		const total = QUESTIONS.length;
		const slices = [
			{ v: counts.explicit, color: '#064e3b' },
			{ v: counts.partial, color: '#d97706' },
			{ v: counts.missing, color: '#a8a29e' }
		];
		let offset = 0;
		return slices.map((s) => {
			const pctVal = (s.v / total) * 100;
			const out = { ...s, dasharray: `${pctVal} ${100 - pctVal}`, dashoffset: -offset };
			offset += pctVal;
			return out;
		});
	});
</script>

<SEO
	title={SEO_PAGE.title}
	description={SEO_PAGE.description}
	ogImage={SEO_PAGE.ogImage}
	ogImageAlt="Community resilience assessment: a pie chart of explicit, partial and missing community agreements"
	canonical="/community-resilience-assessment"
	faq={seoFaq}
	jsonLd={assessmentSchema}
/>

<div class="landing-root">
	<!-- ═══════════════════════════════════════════════════════════════
		1 · HERO
		═══════════════════════════════════════════════════════════════ -->
	<section class="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28">
		<div
			class="absolute inset-0 -z-10 bg-gradient-to-b from-[#f5f2ea] via-[#fbfbf9] to-[#fbfbf9]"
		></div>
		<div
			class="absolute -top-10 -left-40 -z-10 h-[500px] w-[500px] rounded-full bg-emerald-200/25 blur-3xl"
		></div>
		<div
			class="absolute -right-20 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-amber-200/30 blur-3xl"
		></div>

		<!-- Brand mark — non-clickable, since this is a standalone landing page -->
		<div class="mx-auto mb-16 max-w-7xl px-6 md:mb-24 lg:px-8">
			<div class="font-serif text-ecohubs-dark flex items-center gap-2.5 text-[17px]">
				<img src={Logo} width="30" alt="EcoHubs" />
				EcoHubs
			</div>
		</div>

		<div class="mx-auto grid max-w-7xl items-end gap-12 px-6 lg:grid-cols-12 lg:px-8">
			<div class="lg:col-span-7">
				<div class="kicker mb-6 flex items-center gap-3 text-emerald-700">
					<span
						class="pulse-dot relative inline-block h-2 w-2 rounded-full bg-emerald-600 text-emerald-600"
					></span>
					Free · 10 questions · about 5 minutes
				</div>
				<h1
					class="text-ecohubs-deep font-serif text-5xl leading-[1.04] tracking-tight md:text-6xl lg:text-[68px]"
				>
					How resilient is your community
					<em class="font-story text-ecohubs-primary font-normal italic">when conflict arises?</em>
				</h1>
				<p class="mt-7 max-w-2xl text-xl leading-relaxed font-light text-stone-700 md:text-[22px]">
					Ten questions about whether the agreements your community depends on are
					<em class="font-story text-ecohubs-deep italic">written down</em>. Then, if you want it, a
					report from someone who has read your documents.
				</p>
				<div class="mt-10 flex flex-wrap gap-3">
					<a
						href="#quiz"
						class="bg-ecohubs-dark hover:bg-ecohubs-deep group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-medium text-white transition-all"
					>
						Begin the 10 questions
						<span class="transition-transform group-hover:translate-x-0.5">→</span>
					</a>
					<a
						href="#how"
						class="hover:border-ecohubs-dark hover:text-ecohubs-dark inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-transparent px-7 py-4 font-medium text-stone-800 transition-all"
					>
						How it works
					</a>
				</div>
			</div>

			<div class="lg:col-span-5">
				<div class="relative">
					<div
						class="absolute -inset-2 -z-10 rounded-[36px] bg-gradient-to-br from-emerald-100/50 to-amber-100/30 blur-2xl"
					></div>
					<div class="q-card soft-shadow p-7 md:p-9">
						<div class="kicker mb-4 text-emerald-700">What we found</div>
						<p class="text-ecohubs-deep font-serif text-[28px] leading-[1.2] md:text-[32px]">
							Roughly <span class="text-ecohubs-primary">40–50%</span> of
							<em class="font-story font-normal italic">important rules weren't defined at all</em>.
							<br />
							Another <span class="text-ecohubs-primary">40–50%</span> were
							<em class="font-story font-normal italic">only partly written down</em>.
						</p>
						<p class="font-story mt-5 text-[17px] leading-snug text-stone-600 italic">
							Almost nothing was as clear as members believed.
						</p>
						<div
							class="mt-7 flex items-center gap-3 border-t border-stone-200/70 pt-5 text-[13px] text-stone-500"
						>
							<span class="font-mono text-[10.5px] tracking-widest uppercase">Source</span>
							<span class="text-stone-300">·</span>
							<span>our pilot assessments, 2026</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
	<div class="hairline mx-auto max-w-4xl"></div>

	<!-- ═══════════════════════════════════════════════════════════════
		2 · THE HIDDEN PROBLEM
		═══════════════════════════════════════════════════════════════ -->
	<section class="py-24 md:py-32">
		<div class="mx-auto max-w-3xl px-6 lg:px-8">
			<div class="kicker mb-6 text-emerald-700">Why communities fracture</div>
			<p class="text-ecohubs-deep font-serif text-[28px] leading-[1.25] md:text-[36px]">
				Diana Leafe Christian, in
				<a
					href="https://newsociety.com/book/creating-a-life-together/"
					target="_blank"
					rel="noopener noreferrer"
					class="underline decoration-1 underline-offset-4"><em>Creating a Life Together</em></a
				>, estimates that 80–90% of attempts to start an intentional community fail. Most don't fail
				because their values were wrong. They fail because rules everyone assumed were shared
				<em class="font-story text-ecohubs-primary font-normal italic">turned out not to be</em>,
				and they find out in the middle of a conflict.
			</p>
			<p class="mt-8 text-lg leading-relaxed font-light text-stone-700">
				Nobody is to blame for that. Writing things down is slow, and the gaps show up the first
				time something hard happens.
			</p>
		</div>
	</section>
	<div class="hairline mx-auto max-w-4xl"></div>

	<!-- ═══════════════════════════════════════════════════════════════
		3 · THE MINI-QUIZ
		═══════════════════════════════════════════════════════════════ -->
	<section id="quiz" class="grain relative overflow-hidden bg-[#f5f2ea] py-24 md:py-32">
		<div class="relative mx-auto max-w-4xl px-6 lg:px-8">
			<div class="mb-12 text-center">
				<div class="kicker mb-4 text-emerald-700">The 10-question assessment</div>
				<h2 class="text-ecohubs-deep font-serif text-4xl leading-tight md:text-5xl">
					Ten questions.<br />
					<em class="font-story font-normal text-stone-500 italic">
						A map of where your community is solid and where it's exposed.
					</em>
				</h2>
				<p class="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed font-light text-stone-700">
					Four answers per question, about five minutes. Your answers stay in your browser until you
					ask for the full report.
				</p>
			</div>

			<!-- Crawlable full question list. The interactive card below shows one
			     question at a time (client-side), so only the first reaches the
			     prerendered HTML; this sr-only block exposes all ten to crawlers
			     and screen readers without duplicating them visually. -->
			<div class="sr-only">
				<h3>The 10 community resilience assessment questions</h3>
				<ol>
					{#each QUESTIONS as q}
						<li><strong>{q.label}:</strong> {q.prompt}</li>
					{/each}
				</ol>
			</div>

			<div class="q-card soft-shadow overflow-hidden">
				{#if phase === 'quiz'}
					{@const q = QUESTIONS[index]}
					{@const selected = answers[index]}
					{@const isLast = index === QUESTIONS.length - 1}
					<div class="p-7 md:p-10">
						<div class="mb-8 flex items-center justify-between gap-4">
							<div class="flex items-center gap-1.5">
								{#each QUESTIONS as _, i}
									<span class="q-nav-dot" class:done={i < index} class:current={i === index}></span>
								{/each}
							</div>
							{#key index}
								<div class="font-mono text-[11px] tracking-widest text-stone-500 uppercase">
									Question {index + 1} / {QUESTIONS.length}
								</div>
							{/key}
						</div>

						<!-- Keyed on `index` so each question's label/prompt is a *fresh* DOM
						     subtree rather than an in-place text update. In-place updates are
						     silently dropped by page-translation extensions (Google Translate
						     et al.), which replace our text nodes with their own — leaving the
						     user staring at the previous (translated) question. Recreating the
						     element lets the translator re-translate the new text. -->
						{#key index}
							<div class="kicker mb-3 text-emerald-700">{q.label}</div>
							<h3
								class="text-ecohubs-deep font-serif text-[26px] leading-[1.25] mb-7 md:text-[30px]"
							>
								{q.prompt}
							</h3>
						{/key}

						<div class="mb-8 space-y-2.5">
							{#each OPTIONS as o}
								<label class="opt" class:selected={selected === o.key}>
									<input
										type="radio"
										name={`q-${index}`}
										value={o.key}
										checked={selected === o.key}
										onchange={() => selectOption(o.key)}
									/>
									<span class="dot"></span>
									<span class="glyph" style="background:{o.glyphBg}">{o.glyph}</span>
									<span>{o.label}</span>
								</label>
							{/each}
						</div>

						<div class="flex items-center justify-between pt-2">
							<button
								type="button"
								onclick={back}
								disabled={index === 0}
								class="hover:text-ecohubs-dark px-5 py-2.5 text-[14px] text-stone-600 transition-colors disabled:pointer-events-none disabled:opacity-30"
							>
								← Back
							</button>
							<button
								type="button"
								onclick={next}
								disabled={!selected}
								class="enabled:bg-ecohubs-dark enabled:hover:bg-ecohubs-deep rounded-full px-6 py-3 text-[14.5px] font-medium transition-all enabled:text-white disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-400"
							>
								{isLast ? 'See my result' : 'Next'} →
							</button>
						</div>
					</div>
				{:else}
					<!-- ── Result ─────────────────────────────────────────── -->
					<div class="fade-in p-7 md:p-10">
						<div class="mb-2 text-center">
							<div class="kicker mb-3 text-emerald-700">Your directional preview</div>
							<h3 class="text-ecohubs-deep font-serif text-[28px] leading-[1.2] md:text-[36px]">
								{tierInfo.name}
							</h3>
						</div>

						<div class="mt-8 mb-10 grid items-center gap-8 md:grid-cols-2 md:gap-10">
							<div class="flex flex-col items-center">
								<svg viewBox="0 0 42 42" class="h-44 w-44 -rotate-90 md:h-52 md:w-52">
									<circle
										cx="21"
										cy="21"
										r="15.915"
										fill="#fff"
										stroke="#f5f2ea"
										stroke-width="8"
									/>
									{#each pieSlices as s}
										<circle
											cx="21"
											cy="21"
											r="15.915"
											fill="transparent"
											stroke={s.color}
											stroke-width="8"
											stroke-dasharray={s.dasharray}
											stroke-dashoffset={s.dashoffset}
										/>
									{/each}
								</svg>
								<div
									class="mt-5 w-full max-w-[200px] space-y-1.5 font-mono text-[12.5px] text-stone-600"
								>
									<div class="flex items-center justify-between">
										<span class="flex items-center gap-2"
											><span class="h-3 w-3 rounded-full" style="background:#064e3b"></span> Explicit</span
										>
										<span class="text-ecohubs-deep font-medium"
											>{counts.explicit} · {pct(counts.explicit)}%</span
										>
									</div>
									<div class="flex items-center justify-between">
										<span class="flex items-center gap-2"
											><span class="h-3 w-3 rounded-full" style="background:#d97706"></span> Partial</span
										>
										<span class="text-ecohubs-deep font-medium"
											>{counts.partial} · {pct(counts.partial)}%</span
										>
									</div>
									<div class="flex items-center justify-between">
										<span class="flex items-center gap-2"
											><span class="h-3 w-3 rounded-full" style="background:#a8a29e"></span> Missing</span
										>
										<span class="text-ecohubs-deep font-medium"
											>{counts.missing} · {pct(counts.missing)}%</span
										>
									</div>
								</div>
							</div>

							<div>
								<p class="font-serif text-[18px] leading-[1.5] text-stone-700 md:text-[20px]">
									{tierInfo.body}
								</p>
								<button
									type="button"
									onclick={restart}
									class="hover:text-ecohubs-dark font-story mt-6 text-[13px] text-stone-500 underline-offset-4 italic transition-colors hover:underline"
								>
									← change my answers
								</button>
							</div>
						</div>

						<!-- ── Email-gated form ──────────────────────────── -->
						<div class="rounded-3xl border border-stone-200/70 bg-[#f5f2ea] p-7 md:p-9">
							{#if !quizFormDone}
								<div class="kicker mb-3 text-emerald-700">Want the full personalized report?</div>
								<h4
									class="text-ecohubs-deep font-serif text-[22px] leading-snug mb-3 md:text-[26px]"
								>
									Our team will read your community's actual agreements and send back a complete map
									of your gaps, with prioritized recommendations.
								</h4>
								<p class="mb-6 text-[14.5px] leading-relaxed text-stone-600">
									Free. In your inbox within five business days.
								</p>

								<form
									autocomplete="off"
									onsubmit={onQuizFormSubmit}
									onfocusin={() => quizSpamCheck?.prepare()}
								>
									<label class="block">
										<span class="sr-only">Email address</span>
										<input
											type="email"
											required
											bind:value={quizEmail}
											placeholder="your@email.com"
											class="field"
										/>
									</label>

									{#if extrasOpen}
										<div class="fade-in mt-5 space-y-4">
											<p class="font-story text-[15px] text-stone-600 italic">
												Want a more tailored report? Tell us a little about your community
												(optional).
											</p>
											<div class="grid gap-3 sm:grid-cols-2">
												<input
													type="text"
													bind:value={communityName}
													placeholder="Community name"
													class="field"
												/>
												<input
													type="url"
													bind:value={communityWebsite}
													placeholder="Community website"
													class="field"
												/>
												<input
													type="text"
													bind:value={communityLocation}
													placeholder="Country / location"
													class="field sm:col-span-2"
												/>
											</div>
											<div>
												<div
													class="mb-2 font-mono text-[11px] tracking-widest text-stone-500 uppercase"
												>
													Community size
												</div>
												<div class="flex flex-wrap gap-2">
													{#each ['5-10', '10-50', '50-100', '150+'] as size}
														<button
															type="button"
															class="seg-btn"
															class:selected={communitySize === size}
															onclick={() => (communitySize = size)}
														>
															{size.replace('-', '–')}
														</button>
													{/each}
												</div>
											</div>
										</div>
									{/if}

									<button
										type="submit"
										disabled={quizSubmitting}
										class="bg-ecohubs-dark hover:bg-ecohubs-deep group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-[15px] font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
									>
										{quizSubmitting ? 'Sending…' : "Show me my community's gaps"}
										{#if !quizSubmitting}
											<span class="transition-transform group-hover:translate-x-0.5">→</span>
										{/if}
									</button>
									<SpamCheck bind:this={quizSpamCheck} />
									{#if quizError}
										<p class="mt-3 text-[13px] text-red-700">{quizError}</p>
									{/if}
									<p class="mt-5 max-w-xl text-[13px] leading-relaxed font-light text-stone-600">
										Free, and there is nothing to buy afterwards. We read your agreements, write the
										report, then delete the documents.
										<a
											href="/privacy"
											target="_blank"
											rel="noopener noreferrer"
											class="text-ecohubs-dark hover:text-ecohubs-deep underline underline-offset-2"
											>How we handle your data</a
										>
									</p>
								</form>
							{:else}
								<div class="fade-in rounded-2xl border border-emerald-200/60 bg-white p-6">
									<div class="kicker mb-2 text-emerald-700">Thank you</div>
									<p class="text-ecohubs-deep font-serif text-[20px] leading-snug">
										Check your inbox in the next few minutes.
										<em class="font-story text-stone-600 italic">
											We'll ask for your community's agreements there.
										</em>
									</p>
								</div>
							{/if}
						</div>

						<!-- Walkthrough video — deliberately at the foot of the
						     result card, below the email form, so the directional
						     result and the email field keep the focus. A calm,
						     opt-in extra (click to play, never autoplayed, so no
						     motion competes for attention) for anyone who wants to
						     understand the self-diagnosis before sending their
						     community's agreements. -->
						<div class="mt-8 border-t border-stone-200/70 pt-8">
							<div class="mb-3 flex items-center justify-between gap-4">
								<div class="kicker text-emerald-700">Watch · the self-diagnosis explained</div>
								<span class="font-mono text-[11px] tracking-widest text-stone-500">4:40</span>
							</div>
							<div class="soft-shadow overflow-hidden rounded-3xl border border-stone-200/70">
								<!-- svelte-ignore a11y_media_has_caption -->
								<!-- Hosted on Vercel Blob (not in the repo — see /static/videos/
								     in .gitignore). Absolute, cross-origin URL served from
								     Vercel's CDN with range support for seeking. -->
								<video
									class="block aspect-video w-full bg-stone-900"
									controls
									preload="metadata"
									playsinline
								>
									<source
										src="https://yytwzszjiiklc6xa.public.blob.vercel-storage.com/rcos-self-diagnosis-compact.mp4"
										type="video/mp4"
									/>
									Your browser doesn't support embedded video.
								</video>
							</div>
						</div>
					</div>
				{/if}
			</div>

			<p class="font-story mt-6 text-center text-[13px] text-stone-500 italic">
				There are no grades. You see what's defined and what isn't.
			</p>
		</div>
	</section>

	<!-- ═══════════════════════════════════════════════════════════════
		4 · WHAT YOU'LL RECEIVE
		═══════════════════════════════════════════════════════════════ -->
	<section id="how" class="bg-[#fbfbf9] py-24 md:py-32">
		<div class="mx-auto max-w-7xl px-6 lg:px-8">
			<div class="mb-14 max-w-3xl">
				<div class="kicker mb-4 text-emerald-700">What lands in your inbox</div>
				<h2 class="text-ecohubs-deep font-serif text-4xl leading-tight md:text-5xl">
					A report written by a person,<br />
					<em class="font-story font-normal text-stone-500 italic">within five business days.</em>
				</h2>
				<p class="mt-5 text-lg leading-relaxed font-light text-stone-700">
					After the quiz, we ask you to send your community's agreements: a constitution, house
					rules, meeting notes, whatever you have. Someone on our team reads them and writes back.
				</p>
			</div>

			<div class="grid gap-5 md:grid-cols-3">
				<article class="flex flex-col rounded-3xl border border-stone-200/70 bg-[#f5f2ea] p-7">
					<div class="kicker mb-4 text-emerald-700">01 · The picture</div>
					<h3 class="text-ecohubs-deep font-serif mb-2 text-xl leading-snug">
						A clear pie chart of your gaps.
					</h3>
					<p class="mb-6 text-[14.5px] leading-relaxed text-stone-700">
						What percentage of your community's rules are explicit, partly defined or missing, in
						one chart.
					</p>
					<div class="mt-auto flex items-center gap-4 pt-4">
						<svg viewBox="0 0 42 42" class="h-20 w-20 -rotate-90">
							<circle cx="21" cy="21" r="15.915" fill="#fff" stroke="#e7e5e4" stroke-width="6" />
							<circle
								cx="21"
								cy="21"
								r="15.915"
								fill="transparent"
								stroke="#064e3b"
								stroke-width="6"
								stroke-dasharray="22 78"
							/>
							<circle
								cx="21"
								cy="21"
								r="15.915"
								fill="transparent"
								stroke="#d97706"
								stroke-width="6"
								stroke-dasharray="44 56"
								stroke-dashoffset="-22"
							/>
							<circle
								cx="21"
								cy="21"
								r="15.915"
								fill="transparent"
								stroke="#a8a29e"
								stroke-width="6"
								stroke-dasharray="34 66"
								stroke-dashoffset="-66"
							/>
						</svg>
						<div class="font-mono text-[12px] leading-snug text-stone-600">
							<div class="flex items-center gap-2">
								<span class="bg-ecohubs-dark h-2 w-2 rounded-full"></span> Explicit
							</div>
							<div class="mt-1 flex items-center gap-2">
								<span class="h-2 w-2 rounded-full bg-amber-600"></span> Partial
							</div>
							<div class="mt-1 flex items-center gap-2">
								<span class="h-2 w-2 rounded-full bg-stone-400"></span> Missing
							</div>
						</div>
					</div>
				</article>

				<article class="flex flex-col rounded-3xl border border-stone-200/70 bg-[#f5f2ea] p-7">
					<div class="kicker mb-4 text-emerald-700">02 · The map</div>
					<h3 class="text-ecohubs-deep font-serif mb-2 text-xl leading-snug">
						A table of every category we checked.
					</h3>
					<p class="mb-6 text-[14.5px] leading-relaxed text-stone-700">
						For each area (decision-making, membership, money, conflict, accountability), what's
						defined, what's vague, and what's missing in your documents.
					</p>
					<div
						class="mt-auto rounded-2xl border border-stone-200/80 bg-white p-4 pt-4 font-mono text-[11.5px] leading-[2] text-stone-600"
					>
						<div class="flex justify-between">
							<span>decision-making</span><span class="text-emerald-700">✅ explicit</span>
						</div>
						<div class="flex justify-between">
							<span>joining</span><span class="text-amber-700">🟡 partial</span>
						</div>
						<div class="flex justify-between">
							<span>leaving</span><span class="text-stone-500">⚪ missing</span>
						</div>
						<div class="flex justify-between">
							<span>finances</span><span class="text-amber-700">🟡 partial</span>
						</div>
						<div class="flex justify-between">
							<span>accountability</span><span class="text-stone-500">⚪ missing</span>
						</div>
					</div>
				</article>

				<article class="flex flex-col rounded-3xl border border-stone-200/70 bg-[#f5f2ea] p-7">
					<div class="kicker mb-4 text-emerald-700">03 · The path</div>
					<h3 class="text-ecohubs-deep font-serif mb-2 text-xl leading-snug">
						Three things to define, in order.
					</h3>
					<p class="mb-6 text-[14.5px] leading-relaxed text-stone-700">
						A prioritized action list of the gaps that, in our experience, tend to cause the most
						damage if they remain undefined. It tells you what to write down first, second, and
						third.
					</p>
					<div class="mt-auto space-y-2.5 pt-4">
						<div class="flex items-start gap-3 text-[13px] text-stone-700">
							<span class="font-story text-ecohubs-primary w-6 shrink-0 text-lg italic">01</span>
							<span>Define what happens when a member leaves.</span>
						</div>
						<div class="flex items-start gap-3 text-[13px] text-stone-700">
							<span class="font-story text-ecohubs-primary w-6 shrink-0 text-lg italic">02</span>
							<span>Write down your accountability process.</span>
						</div>
						<div class="flex items-start gap-3 text-[13px] text-stone-700">
							<span class="font-story text-ecohubs-primary w-6 shrink-0 text-lg italic">03</span>
							<span>Make your decision-making process explicit.</span>
						</div>
					</div>
				</article>
			</div>

			<div
				class="bg-ecohubs-deep mt-10 flex flex-col gap-6 rounded-3xl p-6 text-stone-200/90 md:flex-row md:items-center md:gap-10 md:p-7"
			>
				<div class="flex shrink-0 items-center gap-3">
					<span
						class="pulse-dot relative inline-block h-2 w-2 rounded-full bg-emerald-300 text-emerald-300"
					></span>
					<span class="kicker text-emerald-300/80">Who reads it</span>
				</div>
				<p class="text-[15px] leading-relaxed font-light">
					A person on our team reads your documents, thinks about your community's situation and
					writes the report.
					<em class="font-story text-stone-100 italic"
						>That's why it takes up to five business days.</em
					>
				</p>
			</div>
		</div>
	</section>

	<!-- ═══════════════════════════════════════════════════════════════
		5 · FRUITHAVEN PILOT — trust signal
		═══════════════════════════════════════════════════════════════ -->
	<section class="relative overflow-hidden bg-[#f5f2ea] py-24 md:py-32">
		<div class="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
			<div class="relative lg:col-span-5">
				<div class="soft-shadow relative aspect-[4/5] overflow-hidden rounded-[32px]">
					<img
						src={fruithavenTeam}
						alt="FruitHaven community in Ecuador"
						class="h-full w-full object-cover"
						loading="lazy"
					/>
					<div
						class="absolute bottom-4 left-4 rounded font-mono text-[11px] tracking-widest text-[#4b5b51] uppercase"
						style="background:rgba(255,255,255,0.85); padding:4px 9px;"
					>
						FruitHaven · Ecuador
					</div>
				</div>
				<div
					class="soft-shadow absolute -right-2 -bottom-6 rounded-2xl border border-stone-200 bg-white px-5 py-4 md:-right-6"
				>
					<div
						class="mb-1 flex items-center gap-2 text-xs tracking-widest text-emerald-700 uppercase"
					>
						<span
							class="pulse-dot relative inline-block h-2 w-2 rounded-full bg-emerald-600 text-emerald-600"
						></span>
						First pilot
					</div>
					<div class="text-ecohubs-deep font-serif text-lg">FruitHaven</div>
					<div class="mt-1 text-xs text-stone-500">Intentional community · Ecuador</div>
				</div>
			</div>

			<div class="lg:col-span-7">
				<div class="kicker mb-4 text-emerald-700">Where this began</div>
				<h2 class="text-ecohubs-deep font-serif mb-6 text-4xl leading-tight md:text-5xl">
					We piloted this with FruitHaven,
					<em class="font-story font-normal text-stone-500 italic">
						an intentional community in Ecuador.
					</em>
				</h2>
				<p class="mb-8 max-w-xl text-lg leading-relaxed font-light text-stone-700">
					They were the first community to let us read everything they had written down, mark what
					was missing and tell them where the gaps were.
				</p>
				<blockquote class="max-w-xl border-l-2 border-emerald-700/40 pl-6">
					<p class="font-story text-ecohubs-deep text-xl leading-snug italic md:text-[22px]">
						"It really touches points in us. We can feel it. We're excited for the first time in a
						long time."
					</p>
					<p class="mt-3 text-sm text-stone-500">A member of FruitHaven</p>
				</blockquote>
			</div>
		</div>
	</section>

	<!-- ═══════════════════════════════════════════════════════════════
		6 · IS THIS FOR US? — objection handling
		═══════════════════════════════════════════════════════════════ -->
	<section class="bg-[#fbfbf9] py-24 md:py-32">
		<div class="mx-auto max-w-4xl px-6 lg:px-8">
			<div class="mb-12">
				<div class="kicker mb-4 text-emerald-700">Is this for us?</div>
				<h2 class="text-ecohubs-deep font-serif text-4xl leading-tight md:text-5xl">
					What people ask
					<em class="font-story font-normal text-stone-500 italic">before they start.</em>
				</h2>
			</div>

			<div class="space-y-4">
				<details class="group rounded-3xl border border-stone-200/80 bg-white p-7 md:p-8" open>
					<summary class="flex items-start justify-between gap-6">
						<div>
							<div class="kicker mb-3 text-stone-500">Worry #1</div>
							<h3 class="text-ecohubs-deep font-serif text-xl leading-snug md:text-2xl">
								"Our community is small or informal."
							</h3>
						</div>
						<span
							class="obj-arrow text-ecohubs-dark flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-300 text-xl"
							>+</span
						>
					</summary>
					<p class="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-stone-700">
						Yes. It is for any intentional community, new or long-established. It is most useful
						once about five people share a space, but one person preparing a future community can
						take it too. Small and informal communities often have the most implicit rules, and the
						most to gain from making them explicit.
					</p>
				</details>

				<details class="group rounded-3xl border border-stone-200/80 bg-white p-7 md:p-8">
					<summary class="flex items-start justify-between gap-6">
						<div>
							<div class="kicker mb-3 text-stone-500">Worry #2</div>
							<h3 class="text-ecohubs-deep font-serif text-xl leading-snug md:text-2xl">
								"We've been around for years. Aren't we past this?"
							</h3>
						</div>
						<span
							class="obj-arrow text-ecohubs-dark flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-300 text-xl"
							>+</span
						>
					</summary>
					<p class="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-stone-700">
						Established communities often discover the deepest gaps. The longer something has worked
						informally, the more painful it tends to be when the informal version breaks.
					</p>
				</details>

				<details class="group rounded-3xl border border-stone-200/80 bg-white p-7 md:p-8">
					<summary class="flex items-start justify-between gap-6">
						<div>
							<div class="kicker mb-3 text-stone-500">Worry #3</div>
							<h3 class="text-ecohubs-deep font-serif text-xl leading-snug md:text-2xl">
								"We don't want to be judged."
							</h3>
						</div>
						<span
							class="obj-arrow text-ecohubs-dark flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-300 text-xl"
							>+</span
						>
					</summary>
					<p class="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-stone-700">
						There is no score and no pass or fail. The report shows what's defined and what isn't,
						so you can decide what to do next.
					</p>
				</details>
			</div>
		</div>
	</section>

	<!-- ═══════════════════════════════════════════════════════════════
		7 · FINAL CTA
		═══════════════════════════════════════════════════════════════ -->
	<section
		class="relative bg-ecohubs-deep overflow-hidden py-24 md:py-36"
		style="background-image: radial-gradient(circle at 30% 20%, rgba(16,185,129,0.2), transparent 50%), radial-gradient(circle at 80% 80%, rgba(217,119,6,0.15), transparent 55%);"
	>
		<div class="absolute inset-0 -z-10 bg-linear-to-b from-[#0b2e24] to-[#2a2e2d]"></div>
		<div
			class="absolute inset-0 -z-10 opacity-30"
			style="background-image: radial-gradient(circle at 30% 30%, rgba(16,185,129,0.25), transparent 50%);"
		></div>

		<div class="mx-auto max-w-3xl px-6 text-center lg:px-8">
			<div class="kicker mb-6 text-emerald-300/80">Before you go</div>
			<h2
				class="font-serif text-4xl leading-[1.08] tracking-tight text-[#f5f2ea] md:text-5xl lg:text-6xl"
			>
				In our pilots, <span class="text-emerald-300">40–50%</span> of important rules weren't
				written down.
				<em class="font-story font-normal text-stone-300 italic"
					>Where does your community stand?</em
				>
			</h2>
			<p class="mx-auto mt-7 max-w-xl text-lg leading-relaxed font-light text-stone-300/85">
				Leave your email and we'll ask for your community's agreements. We read them and send you a
				written report within five business days. It's free.
			</p>

			{#if !form2Done}
				<form
					autocomplete="off"
					onsubmit={onForm2Submit}
					onfocusin={() => form2SpamCheck?.prepare()}
					class="mx-auto mt-12 max-w-[550px]"
				>
					<div
						class="flex flex-col gap-3 rounded-full border border-white/10 bg-white/5 p-2 backdrop-blur sm:flex-row"
					>
						<input
							type="email"
							required
							bind:value={form2Email}
							placeholder="your@email.com"
							class="flex-1 bg-transparent px-5 py-3.5 border-0 text-[15px] text-[#f5f2ea] placeholder-stone-400 focus:outline-none"
						/>
						<button
							type="submit"
							disabled={form2Submitting}
							class="text-ecohubs-deep rounded-full bg-emerald-400 px-6 py-3.5 text-[15px] font-medium whitespace-nowrap transition-colors cursor-pointer hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
						>
							{form2Submitting ? 'Sending…' : 'Send me my resilience report →'}
						</button>
					</div>
					<SpamCheck bind:this={form2SpamCheck} theme="dark" />
					{#if form2Error}
						<p class="mt-3 text-[13px] text-red-300">{form2Error}</p>
					{/if}
					<p class="mt-5 text-[13px] leading-relaxed font-light text-stone-400/90">
						Free, and there is nothing to buy afterwards. We read your agreements, write the report,
						then delete the documents.
						<a
							href="/privacy"
							target="_blank"
							rel="noopener noreferrer"
							class="text-emerald-300/90 underline underline-offset-2 hover:text-[#f5f2ea]"
							>How we handle your data</a
						>
					</p>
				</form>
			{:else}
				<div
					class="fade-in mx-auto mt-12 max-w-lg rounded-3xl border border-emerald-300/20 bg-white/5 p-7 text-left"
				>
					<div class="kicker mb-3 text-emerald-300/90">You're in.</div>
					<p class="font-serif text-[22px] leading-snug text-[#f5f2ea]">
						Check your inbox in the next few minutes.
						<em class="font-story text-emerald-300 italic"
							>We'll ask for your community's agreements there.</em
						>
					</p>
				</div>
			{/if}

			<!-- Footer mark — a single discreet link home, giving this otherwise
			     link-free landing page a place in the site's crawl graph. -->
			<div class="mt-20 flex flex-col items-center gap-3 border-t border-white/10 pt-10 opacity-70">
				<img src={LogoOnDark} width="60" alt="EcoHubs" />
				<a href="/" class="font-serif text-[15px] text-stone-300/80 hover:text-ecohubs-ivory"
					>EcoHubs.community</a
				>
			</div>
		</div>
	</section>
</div>

<style>
	/* Page-scoped styles. Reusable utilities (.kicker, .hairline, .grain,
	   .pulse-dot, .soft-shadow, .font-story, .font-mono) live in
	   src/routes/layout.css and are inherited via this route's +layout.svelte. */

	.landing-root {
		/* Make sure body bg shows through even though there's no global
		   layout wrapper for this route. */
		background: #fbfbf9;
		color: #1c1917;
		overflow-x: hidden;
	}

	.q-card {
		background: #ffffff;
		border: 1px solid rgb(231 229 228 / 0.7);
		border-radius: 28px;
	}

	/* Radio option pills */
	.opt {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 14px 18px;
		border: 1px solid rgb(231 229 228);
		border-radius: 9999px;
		background: #fbfbf9;
		cursor: pointer;
		transition:
			border-color 0.15s,
			background 0.15s,
			transform 0.1s;
		font-size: 15px;
		color: #292524;
		position: relative;
	}
	.opt:hover {
		border-color: #064e3b;
		background: #f5f2ea;
	}
	.opt input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}
	.opt .dot {
		width: 22px;
		height: 22px;
		border-radius: 9999px;
		border: 1.5px solid #d6d3d1;
		background: #fff;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}
	.opt .dot::after {
		content: '';
		width: 10px;
		height: 10px;
		border-radius: 9999px;
		background: #064e3b;
		transform: scale(0);
		transition: transform 0.15s;
	}
	.opt.selected {
		border-color: #064e3b;
		background: #ecfdf5;
	}
	.opt.selected .dot {
		border-color: #064e3b;
	}
	.opt.selected .dot::after {
		transform: scale(1);
	}
	.opt .glyph {
		width: 28px;
		height: 28px;
		border-radius: 9999px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-size: 14px;
		flex-shrink: 0;
	}

	/* Progress dots above each question */
	.q-nav-dot {
		width: 8px;
		height: 8px;
		border-radius: 9999px;
		background: #e7e5e4;
		transition: all 0.2s;
	}
	.q-nav-dot.done {
		background: #064e3b;
	}
	.q-nav-dot.current {
		background: #059669;
		width: 24px;
	}

	/* Form fields */
	.field {
		width: 100%;
		padding: 16px 20px;
		border: 1px solid rgb(231 229 228);
		border-radius: 9999px;
		background: #fff;
		font-size: 16px;
		transition: border-color 0.15s;
		font-family: inherit;
	}
	.field:focus {
		outline: none;
		border-color: #064e3b;
	}

	/* Community-size segmented buttons */
	.seg-btn {
		padding: 10px 14px;
		border: 1px solid rgb(231 229 228);
		border-radius: 9999px;
		background: #fff;
		font-size: 13.5px;
		color: #44403c;
		cursor: pointer;
		transition: all 0.15s;
		font-family: inherit;
	}
	.seg-btn:hover {
		border-color: #064e3b;
	}
	.seg-btn.selected {
		background: #064e3b;
		border-color: #064e3b;
		color: #fbfbf9;
	}

	/* Native <details> accordion polish */
	details > summary {
		list-style: none;
		cursor: pointer;
	}
	details > summary::-webkit-details-marker {
		display: none;
	}
	details[open] :global(.obj-arrow) {
		transform: rotate(45deg);
	}
	.obj-arrow,
	:global(.obj-arrow) {
		transition: transform 0.2s;
	}

	/* Fade-in for result / success states */
	.fade-in {
		animation: fadeIn 0.4s ease-out both;
	}
	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
</style>
