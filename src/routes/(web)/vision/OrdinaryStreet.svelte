<script lang="ts">
	/**
	 * The /vision opening illustration: an ordinary street of houses and
	 * apartment blocks, with a small regenerative community in the middle of it,
	 * drawn in green. Geometry follows the vision page design.
	 */
	const GROUND = 212;

	// Apartment blocks: windows sit on a 16 × 18 grid inside the outline.
	const blocks = [
		{ x: 30, y: 94, w: 74, cols: 4, rows: 6 },
		{ x: 304, y: 120, w: 58, cols: 3, rows: 4 },
		{ x: 1092, y: 108, w: 64, cols: 3, rows: 5 }
	];

	// Pitched-roof houses: `eave` and `peak` are y values; window and door scale with width.
	const streetHouses = [
		{ x: 122, w: 52, eave: 154, peak: 128 },
		{ x: 222, w: 64, eave: 142, peak: 112 },
		{ x: 380, w: 46, eave: 162, peak: 140 },
		{ x: 468, w: 58, eave: 148, peak: 120 },
		{ x: 1016, w: 58, eave: 146, peak: 118 }
	];
	const communityHouses = [
		{ x: 612, w: 44, eave: 166, peak: 144 },
		{ x: 664, w: 52, eave: 156, peak: 130 },
		{ x: 842, w: 52, eave: 156, peak: 130 },
		{ x: 902, w: 44, eave: 166, peak: 144 }
	];

	const streetTrees = [
		{ x: 196, top: 182, cy: 173, r: 13 },
		{ x: 446, top: 186, cy: 179, r: 11 },
		{ x: 544, top: 178, cy: 167, r: 15 },
		{ x: 992, top: 184, cy: 176, r: 12 },
		{ x: 1176, top: 180, cy: 170, r: 14 }
	];

	const crops = Array.from({ length: 8 }, (_, i) => 744 + i * 10);

	type House = (typeof streetHouses)[number];

	const outline = (h: House) =>
		`M${h.x} ${GROUND} V${h.eave} L${h.x + h.w / 2} ${h.peak} L${h.x + h.w} ${h.eave} V${GROUND}`;
	const roofline = (h: House) =>
		`M${h.x - 3} ${h.eave + 2} L${h.x + h.w / 2} ${h.peak} L${h.x + h.w + 3} ${h.eave + 2}`;
</script>

{#snippet house(h: House, community: boolean)}
	{@const stroke = community ? 'stroke-ecohubs-primary' : 'stroke-stone-400'}
	<path
		d={outline(h)}
		stroke-width="1.5"
		stroke-linejoin="round"
		class="{community ? 'fill-white' : 'fill-ecohubs-base'} {stroke}"
	/>
	{#if community}
		<path
			d={roofline(h)}
			fill="none"
			stroke-width="3"
			stroke-linejoin="round"
			stroke-linecap="round"
			class="stroke-ecohubs-dark"
		/>
	{/if}
	<rect
		x={h.x + 0.2 * h.w}
		y={h.eave + 0.28 * h.w}
		width={0.18 * h.w}
		height={0.18 * h.w}
		fill="none"
		stroke-width="1.2"
		class={stroke}
	/>
	<rect
		x={h.x + 0.58 * h.w}
		y={h.eave + 0.5 * h.w}
		width={0.2 * h.w}
		height={GROUND - h.eave - 0.5 * h.w}
		fill="none"
		stroke-width="1.2"
		class={stroke}
	/>
{/snippet}

<svg
	role="img"
	aria-label="A row of ordinary town houses and apartment blocks. In the middle of them, a small cluster of houses around a shared tree and garden, drawn in green."
	viewBox="0 0 1200 230"
	class="block h-auto w-full"
>
	<path
		d="M0 150 C 140 118, 260 128, 380 140 S 620 108, 760 124 S 1020 96, 1200 128 V212 H0 Z"
		class="fill-ecohubs-ivory"
	/>

	{#each blocks as b (b.x)}
		<rect
			x={b.x}
			y={b.y}
			width={b.w}
			height={GROUND - b.y}
			stroke-width="1.5"
			class="fill-ecohubs-base stroke-stone-400"
		/>
		{#each { length: b.rows }, row (row)}
			{#each { length: b.cols }, col (col)}
				<rect
					x={b.x + 10 + col * 16}
					y={b.y + 12 + row * 18}
					width="7"
					height="9"
					fill="none"
					stroke-width="1"
					class="stroke-stone-400"
				/>
			{/each}
		{/each}
	{/each}

	{#each streetHouses as h (h.x)}
		{@render house(h, false)}
	{/each}

	{#each streetTrees as t (t.x)}
		<line x1={t.x} y1={GROUND} x2={t.x} y2={t.top} stroke-width="1.5" class="stroke-stone-400" />
		<circle cx={t.x} cy={t.cy} r={t.r} fill="none" stroke-width="1.5" class="stroke-stone-400" />
	{/each}

	<!-- The community: a shared garden, a shared tree, four houses. -->
	<path d="M600 212 C 640 196, 900 196, 960 212 Z" fill-opacity="0.55" class="fill-ecohubs-light" />
	{#each crops as x (x)}
		<line
			x1={x}
			y1="208"
			x2={x + 6}
			y2="198"
			stroke-width="1.4"
			stroke-linecap="round"
			class="stroke-ecohubs-primary"
		/>
	{/each}
	{#each communityHouses as h (h.x)}
		{@render house(h, true)}
	{/each}
	<line x1="728" y1={GROUND} x2="728" y2="172" stroke-width="1.5" class="stroke-ecohubs-primary" />
	<circle
		cx="728"
		cy="150"
		r="26"
		stroke-width="1.5"
		class="fill-ecohubs-light stroke-ecohubs-primary"
	/>

	<text x="560" y="92" font-size="11" letter-spacing="1.8" class="font-mono fill-emerald-700"
		>A REGENERATIVE COMMUNITY</text
	>
	<path
		d="M640 100 C 650 112, 670 118, 684 124"
		fill="none"
		stroke-width="1"
		stroke-dasharray="2 3"
		class="stroke-ecohubs-primary"
	/>

	<line x1="0" y1={GROUND} x2="1200" y2={GROUND} stroke-width="1.5" class="stroke-stone-500" />
</svg>
