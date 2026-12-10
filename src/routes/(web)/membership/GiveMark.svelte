<script lang="ts">
	import type { GiveMarkName } from './data';

	// The small line drawings that mark the four "gives" on /membership: a call,
	// a speech bubble, a ballot and a ledger. They are illustrations drawn for
	// this page (to the Illustrations tab), not icons, so they are hand-written
	// SVG rather than tabler glyphs. Strokes follow `currentColor`; one stroke in
	// each carries the emerald accent.
	let { name, class: className = '' }: { name: GiveMarkName; class?: string } = $props();

	const ACCENT = 'stroke-ecohubs-primary';
</script>

<svg
	aria-hidden="true"
	viewBox="0 0 44 44"
	fill="none"
	stroke="currentColor"
	stroke-width="1.5"
	stroke-linecap="round"
	stroke-linejoin="round"
	class={className}
>
	{#if name === 'call'}
		<rect x="5" y="9" width="34" height="24" rx="4" />
		<rect x="10" y="14" width="11" height="7" rx="1.5" />
		<rect x="23" y="14" width="11" height="7" rx="1.5" class={ACCENT} />
		<rect x="10" y="23" width="11" height="5" rx="1.5" />
		<rect x="23" y="23" width="11" height="5" rx="1.5" />
		<path d="M16 37h12" />
	{:else if name === 'bubble'}
		<path d="M7 11a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H19l-7 6v-6h-1a4 4 0 0 1-4-4z" />
		<path d="M13 15h18" />
		<path d="M13 21h11" class={ACCENT} />
	{:else if name === 'ballot'}
		<path d="M8 22h28v15H8z" />
		<path d="M14 22V8h16v14" />
		<path d="M18 14l3 3 6-6" class={ACCENT} />
		<path d="M13 29h18" />
	{:else}
		<rect x="9" y="6" width="26" height="32" rx="3" />
		<path d="M15 14h14M15 20h14M15 26h8" />
		<circle cx="29" cy="31" r="3" class={ACCENT} />
	{/if}
</svg>
