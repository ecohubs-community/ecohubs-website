<script lang="ts">
	// "Happening now": the next event as a large card, the latest posts beside
	// it. Both fill themselves in: the event from the workshop config, the
	// posts from Ghost (an empty list when Ghost is unreachable, and then the
	// column is simply left out).
	import WorkshopImage from '$lib/assets/rcos-workshop/writing-the-rules.webp?enhanced';
	import {
		rcosWorkshop,
		recordedCount,
		sessions,
		sessionState,
		formatSessionTime,
		type WorkshopSession
	} from '$lib/config/rcos-workshop';
	import PhotoSlot from './PhotoSlot.svelte';

	interface Post {
		slug: string;
		title: string;
		date: string;
		image?: string;
		readingTime?: number;
	}

	let { next, now, posts }: { next: WorkshopSession | null; now: Date; posts: Post[] } = $props();

	// With nothing scheduled, the card points at the newest recording rather
	// than Part 1, as the old homepage strip did.
	const lastRecorded = sessions.filter((s) => s.videoId).at(-1);

	const event = $derived(
		next?.startsAt
			? sessionState(next, now) === 'live'
				? {
						href: `${rcosWorkshop.path}#part-${next.part}`,
						kicker: 'Live now · online · free',
						title: `${rcosWorkshop.name}, Part ${next.part}`,
						when: formatSessionTime(next.startsAt),
						cta: 'Join now →'
					}
				: {
						href: `${rcosWorkshop.path}#part-${next.part}`,
						kicker: 'Next event · online · free',
						title: `${rcosWorkshop.name}, Part ${next.part}`,
						when: formatSessionTime(next.startsAt),
						cta: 'Save a seat →'
					}
			: {
					href: `${rcosWorkshop.path}#part-${lastRecorded?.part ?? 1}`,
					kicker: `Free online workshop · ${sessions.length} parts`,
					title: rcosWorkshop.name,
					when: `${recordedCount()} of ${sessions.length} recorded`,
					cta: lastRecorded ? `Watch Part ${lastRecorded.part} →` : 'See the eight sessions →'
				}
	);
</script>

<section class="border-y border-stone-200/80 bg-ecohubs-ivory">
	<div class="mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-8">
		<div class="mb-8 flex flex-wrap items-baseline justify-between gap-3">
			<h2 class="font-serif text-3xl text-ecohubs-deep md:text-4xl">Happening now</h2>
			<p class="flex gap-6 text-[15px] font-medium">
				<a href="/events" class="text-ecohubs-dark hover:text-ecohubs-deep">All events →</a>
				<a href="/blog" class="text-ecohubs-dark hover:text-ecohubs-deep">All posts →</a>
			</p>
		</div>

		<div class="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
			<a
				href={event.href}
				class="group flex flex-col overflow-hidden rounded-3xl border border-stone-200/80 bg-white transition-colors hover:border-ecohubs-primary/50"
			>
				<enhanced:img
					src={WorkshopImage}
					alt="Illustration: a group sits on the grass above the sea and writes their community's rules together on a large sheet"
					sizes="(min-width: 1024px) 480px, 100vw"
					loading="lazy"
					class="h-60 w-full object-cover"
				/>
				<span class="flex flex-col gap-2 px-7 pt-6 pb-7">
					<span class="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-500">
						{event.kicker}
					</span>
					<span class="font-serif text-[28px] leading-tight text-ecohubs-deep">{event.title}</span>
					<span class="text-base text-stone-600">{event.when}</span>
					<span class="mt-2 font-medium text-ecohubs-dark">{event.cta}</span>
				</span>
			</a>

			{#if posts.length}
				<div class="flex min-w-0 flex-col gap-3.5">
					<p class="mb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-stone-500">
						From the blog
					</p>
					{#each posts as post (post.slug)}
						<a
							href="/blog/{post.slug}"
							class="flex items-center gap-4 rounded-2xl border border-stone-200/80 bg-white p-3 transition-colors hover:border-ecohubs-primary/50 sm:gap-5"
						>
							{#if post.image}
								<img
									src={post.image}
									alt=""
									loading="lazy"
									class="h-[72px] w-24 shrink-0 rounded-xl object-cover sm:h-[90px] sm:w-[120px]"
								/>
							{:else}
								<PhotoSlot class="h-[72px] w-24 shrink-0 rounded-xl sm:h-[90px] sm:w-[120px]" />
							{/if}
							<span class="flex min-w-0 flex-col gap-1">
								<span class="font-mono text-[11px] uppercase tracking-[0.12em] text-stone-500">
									{[post.date, post.readingTime ? `${post.readingTime} min read` : '']
										.filter(Boolean)
										.join(' · ')}
								</span>
								<span class="font-serif text-lg leading-snug text-ecohubs-deep sm:text-xl">
									{post.title}
								</span>
							</span>
						</a>
					{/each}
				</div>
			{/if}
		</div>
	</div>
</section>
