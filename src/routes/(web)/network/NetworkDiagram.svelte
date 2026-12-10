<script lang="ts">
	/**
	 * Hero diagram for /network: the three communities that want to be part of
	 * the network (named by country only, as the copy tab decides), joined by
	 * solid lines, and dashed places for communities that have not joined yet.
	 * The empty places are not communities; they only show there is room.
	 */
	type Point = [number, number];

	const communities: { at: Point; label: string; labelAt: Point; anchor: 'start' | 'middle' }[] = [
		{ at: [130, 120], label: 'MEXICO', labelAt: [170, 124], anchor: 'start' },
		{ at: [215, 300], label: 'ECUADOR', labelAt: [255, 304], anchor: 'start' },
		{ at: [420, 345], label: 'BRAZIL', labelAt: [420, 397], anchor: 'middle' }
	];

	const links: [Point, Point][] = [
		[
			[130, 120],
			[215, 300]
		],
		[
			[215, 300],
			[420, 345]
		],
		[
			[130, 120],
			[420, 345]
		]
	];

	const openPlaces: Point[] = [
		[330, 110],
		[470, 190],
		[80, 420],
		[300, 470],
		[520, 470]
	];

	const dashedLinks: [Point, Point][] = [
		[
			[130, 120],
			[330, 110]
		],
		[
			[420, 345],
			[470, 190]
		],
		[
			[215, 300],
			[80, 420]
		],
		[
			[215, 300],
			[300, 470]
		],
		[
			[420, 345],
			[520, 470]
		],
		[
			[330, 110],
			[470, 190]
		]
	];
</script>

<svg
	role="img"
	aria-label="Diagram: three communities, in Mexico, Ecuador and Brazil, joined by solid lines. Dashed lines lead to five empty places, room for more communities."
	viewBox="20 30 560 500"
	class="block h-auto w-full"
>
	<circle cx="300" cy="290" r="250" class="fill-ecohubs-ivory stroke-stone-200" />

	{#each dashedLinks as [[x1, y1], [x2, y2]] (`${x1}-${y1}-${x2}-${y2}`)}
		<line {x1} {y1} {x2} {y2} class="stroke-stone-400" stroke-width="1.2" stroke-dasharray="3 5" />
	{/each}
	{#each links as [[x1, y1], [x2, y2]] (`${x1}-${y1}-${x2}-${y2}`)}
		<line {x1} {y1} {x2} {y2} class="stroke-ecohubs-primary" stroke-width="1.8" />
	{/each}

	{#each openPlaces as [cx, cy] (`${cx}-${cy}`)}
		<circle
			{cx}
			{cy}
			r="14"
			class="fill-ecohubs-base stroke-stone-400"
			stroke-width="1.4"
			stroke-dasharray="3 4"
		/>
	{/each}

	{#each communities as c (c.label)}
		<circle cx={c.at[0]} cy={c.at[1]} r="30" class="fill-ecohubs-light" fill-opacity="0.45" />
		<circle cx={c.at[0]} cy={c.at[1]} r="16" class="fill-ecohubs-dark" />
		<circle cx={c.at[0]} cy={c.at[1]} r="6" class="fill-ecohubs-light" />
		<text
			x={c.labelAt[0]}
			y={c.labelAt[1]}
			text-anchor={c.anchor}
			class="fill-ecohubs-dark font-mono text-[13px] tracking-[2px]">{c.label}</text
		>
	{/each}

	<text
		x="470"
		y="160"
		text-anchor="middle"
		class="fill-stone-600 font-mono text-[12px] tracking-[1.5px]">YOUR COMMUNITY?</text
	>
</svg>
