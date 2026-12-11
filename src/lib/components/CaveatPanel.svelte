<script lang="ts">
	/**
	 * The dark "here is what we don't know" panel that closes an honesty section:
	 * a light emerald kicker, a list of question marks, and a closing note.
	 *
	 * Used on `/csi` ("what we haven't checked"), `/votecast` ("what no setting
	 * fixes"), `/seeking` ("what we can't know for you") and `/compass` (what
	 * the pilot means). It renders only the panel; the parent decides where it
	 * sits, so it works both as one column of a grid (`columns={1}`) and as a
	 * full-width band under one (`columns={2}`).
	 */
	interface Props {
		kicker: string;
		items: string[];
		/** Closing paragraph under the list. */
		note: string;
		/** `1` for the narrow in-grid card, `2` for the wide band. Drives padding and type size. */
		columns?: 1 | 2;
		/** The mark before each item. `?` for unknowns; the /compass pilot panel uses `→`. */
		marker?: string;
		class?: string;
		/** Scroll-reveal hooks (`data-scroll-animate`) pass through to the panel itself. */
		[key: string]: unknown;
	}

	let {
		kicker,
		items,
		note,
		columns = 1,
		marker = '?',
		class: className = '',
		...rest
	}: Props = $props();

	const wide = $derived(columns === 2);
</script>

<div
	{...rest}
	class="bg-ecohubs-deep text-ecohubs-ivory rounded-[28px] {wide
		? 'p-8 md:p-11'
		: 'p-7 md:p-8'} {className}"
>
	<div class="kicker text-ecohubs-light mb-5">{kicker}</div>

	<ul class={wide ? 'grid gap-x-10 gap-y-3.5 md:grid-cols-2' : 'space-y-3.5'}>
		{#each items as item (item)}
			<li class="flex items-baseline gap-3.5">
				<span aria-hidden="true" class="font-story text-ecohubs-light shrink-0 italic"
					>{marker}</span
				>
				<span class="leading-relaxed text-stone-200 {wide ? 'text-[17px]' : 'text-[15px]'}"
					>{item}</span
				>
			</li>
		{/each}
	</ul>

	<p class="mt-7 leading-relaxed text-stone-300/75 {wide ? 'max-w-2xl text-base' : 'text-sm'}">
		{note}
	</p>
</div>
