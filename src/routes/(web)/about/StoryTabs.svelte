<script lang="ts">
	import type { Story } from './data';

	let { stories }: { stories: Story[] } = $props();

	/** A story id, or 'you' for the "Your story" invitation. */
	let active = $state('stefan');
	const story = $derived(stories.find((s) => s.id === active));

	/** Tab order: every story, then the "Your story" invitation. */
	const ids = $derived([...stories.map((s) => s.id), 'you']);
	let tabEls = $state<Record<string, HTMLButtonElement>>({});

	/** ARIA tabs keyboard pattern: arrows move and select, Home and End jump. */
	function onTabKeydown(e: KeyboardEvent) {
		const i = ids.indexOf(active);
		let next = -1;
		if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % ids.length;
		else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + ids.length) % ids.length;
		else if (e.key === 'Home') next = 0;
		else if (e.key === 'End') next = ids.length - 1;
		if (next === -1) return;
		e.preventDefault();
		active = ids[next];
		tabEls[active]?.focus();
	}

	const TAB =
		'flex items-center gap-3.5 rounded-2xl border py-3.5 pr-5 pl-3.5 text-left transition-colors';
</script>

<div role="tablist" aria-label="Choose a story" class="mt-9 flex flex-wrap gap-2.5">
	{#each stories as s (s.id)}
		<button
			type="button"
			role="tab"
			id="story-tab-{s.id}"
			bind:this={tabEls[s.id]}
			aria-selected={active === s.id}
			aria-controls="story-panel"
			tabindex={active === s.id ? 0 : -1}
			onclick={() => (active = s.id)}
			onkeydown={onTabKeydown}
			class="{TAB} {active === s.id
				? 'border-ecohubs-primary bg-white shadow-sm'
				: 'border-stone-200 bg-white/60 hover:border-stone-300 hover:bg-white'}"
		>
			<img src={s.img} alt="" class="h-12 w-12 shrink-0 rounded-full object-cover" />
			<span>
				<span class="font-story block text-[21px] leading-tight text-ecohubs-deep italic">
					{s.keyword}
				</span>
				<span class="mt-0.5 block text-[13px] text-stone-600">
					{s.name} · {s.role} · {s.location}
				</span>
			</span>
		</button>
	{/each}
	<button
		type="button"
		role="tab"
		id="story-tab-you"
		bind:this={tabEls.you}
		aria-selected={active === 'you'}
		aria-controls="story-panel"
		tabindex={active === 'you' ? 0 : -1}
		onclick={() => (active = 'you')}
		onkeydown={onTabKeydown}
		class="{TAB} {active === 'you'
			? 'border-ecohubs-primary bg-white shadow-sm'
			: 'border-dashed border-stone-300 bg-white/60 hover:border-emerald-400'}"
	>
		<span
			aria-hidden="true"
			class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-dashed border-emerald-400 bg-emerald-50 text-2xl text-emerald-600 select-none"
		>
			+
		</span>
		<span>
			<span class="font-story block text-[21px] leading-tight text-emerald-700 italic">
				Your story
			</span>
			<span class="mt-0.5 block text-[13px] text-emerald-700">Still to be written</span>
		</span>
	</button>
</div>

<div id="story-panel" role="tabpanel" aria-labelledby="story-tab-{active}">
	{#if story}
		<div class="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
			<!-- Portrait and chapter list: right on desktop, first on a phone. -->
			<aside class="self-start lg:sticky lg:top-28 lg:order-2 lg:col-span-4">
				<div class="relative max-w-sm">
					<div class="soft-shadow aspect-[4/5] overflow-hidden rounded-[32px]">
						<img
							src={story.img}
							alt="Portrait of {story.name}"
							class="h-full w-full object-cover"
						/>
					</div>
					<div
						class="absolute right-6 -bottom-5 left-6 rounded-2xl border border-stone-200 bg-ecohubs-base px-5 py-4 shadow-sm"
					>
						<div class="text-[11px] tracking-[0.18em] text-stone-600 uppercase">{story.role}</div>
						<div class="font-serif text-xl text-ecohubs-deep">{story.name}</div>
						<div class="text-sm text-stone-600">{story.location}</div>
					</div>
				</div>

				<div class="mt-14 pl-1">
					<div class="kicker mb-3 text-stone-600">Chapters</div>
					<ol class="space-y-2 text-sm text-stone-600">
						{#each story.beats as beat (beat.number)}
							<li class="flex gap-3">
								<span class="font-story shrink-0 text-ecohubs-dark italic">{beat.number}</span>
								{beat.title}
							</li>
						{/each}
					</ol>
				</div>
			</aside>

			<!-- The story, beat by beat, on a thin timeline rule. -->
			<div class="relative space-y-16 lg:order-1 lg:col-span-8">
				<span aria-hidden="true" class="absolute top-2.5 bottom-0 left-0 w-px bg-emerald-900/15"
				></span>
				{#each story.beats as beat, bi (beat.number)}
					<article class="relative pl-8">
						<span
							aria-hidden="true"
							class="absolute top-1 -left-[5px] h-2.5 w-2.5 rounded-full bg-ecohubs-primary"
						></span>
						<div class="kicker mb-3.5 text-stone-600">{beat.number} · {beat.title}</div>

						{#if beat.pullQuote}
							<blockquote
								class="relative rounded-[28px] border border-stone-200/80 bg-white p-8 md:p-11"
							>
								<span
									aria-hidden="true"
									class="font-story absolute -top-4 left-8 text-7xl leading-none text-ecohubs-primary/30 italic"
									>“</span
								>
								<p
									class="font-story text-2xl leading-[1.4] text-ecohubs-deep italic md:text-[26px]"
								>
									{@html beat.pullQuote}
								</p>
							</blockquote>
							{#each beat.content ?? [] as para}
								<p class="mt-5 max-w-xl text-lg leading-relaxed text-stone-700">{@html para}</p>
							{/each}
						{:else if beat.image}
							<div class="grid items-start gap-6 md:grid-cols-5">
								<div class="md:col-span-3">
									{#each beat.content ?? [] as para, pi}
										<p
											class={pi === 0
												? 'font-story text-xl leading-[1.55] text-stone-800 italic'
												: 'mt-4 text-lg leading-relaxed text-stone-700'}
										>
											{@html para}
										</p>
									{/each}
								</div>
								<div class="md:col-span-2">
									<div class="soft-shadow aspect-[4/5] max-w-xs overflow-hidden rounded-2xl">
										<img
											src={beat.image}
											alt=""
											loading="lazy"
											class="h-full w-full object-cover"
										/>
									</div>
								</div>
							</div>
						{:else}
							{#each beat.content ?? [] as para, pi}
								<p
									class={pi === 0
										? 'font-story drop-cap text-2xl leading-[1.38] text-ecohubs-deep italic md:text-[27px]'
										: 'mt-5 max-w-xl text-lg leading-relaxed text-stone-700'}
								>
									{@html para}
								</p>
							{/each}
						{/if}

						{#if bi === story.beats.length - 1}
							<p class="font-story mt-6 text-base text-stone-600 italic">
								{story.name}, {story.location}
							</p>
						{/if}
					</article>
				{/each}
			</div>
		</div>
	{:else}
		<div
			class="mx-auto mt-14 max-w-2xl rounded-[28px] border-[1.5px] border-dashed border-emerald-400/60 bg-white/60 px-8 py-12 text-center md:px-10"
		>
			<span
				aria-hidden="true"
				class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-emerald-400 bg-emerald-50 text-3xl text-emerald-600 select-none"
			>
				+
			</span>
			<p class="font-serif text-2xl leading-snug text-ecohubs-deep md:text-[28px]">
				If something in these stories felt familiar, we would like to hear yours. Write to us, and
				we will help you put it into words.
			</p>
			<a
				href="/contact"
				class="mt-8 inline-block rounded-full bg-ecohubs-dark px-7 py-3.5 font-medium text-white transition-colors hover:bg-ecohubs-deep"
			>
				Share your story
			</a>
		</div>
	{/if}
</div>
