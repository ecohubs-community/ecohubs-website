<script lang="ts">
	/**
	 * Hero diagram for /organization: the Stewards at the center of the Online
	 * Community, and the two steps from outside to inside. The dots are not
	 * people; they only show that the Community is larger than the group.
	 */
	const members = [
		[159, 169],
		[224, 130],
		[333, 96],
		[406, 94],
		[413, 179],
		[454, 234],
		[405, 293],
		[377, 366],
		[290, 340],
		[221, 357],
		[189, 284],
		[135, 226],
		[165, 125],
		[419, 137],
		[401, 257],
		[325, 363],
		[192, 249]
	];
</script>

<svg
	role="img"
	aria-label="Diagram: the Stewards sit at the center of the EcoHubs Online Community. People apply to join the Online Community, then talk to a Steward to join the Stewards."
	viewBox="0 0 560 440"
	class="block h-auto w-full"
>
	<circle
		cx="300"
		cy="220"
		r="196"
		class="fill-ecohubs-ivory stroke-stone-300"
		stroke-width="1.5"
	/>
	<text
		x="300"
		y="50"
		text-anchor="middle"
		class="fill-stone-600 font-mono text-[11px] tracking-[0.16em]">ONLINE COMMUNITY</text
	>
	{#each members as [cx, cy] (`${cx}-${cy}`)}
		<circle {cx} {cy} r="6" class="fill-ecohubs-base stroke-ecohubs-primary" stroke-width="1.5" />
	{/each}

	<circle cx="300" cy="220" r="74" class="fill-ecohubs-deep" />
	<text
		x="300"
		y="198"
		text-anchor="middle"
		class="fill-ecohubs-light font-mono text-[11px] tracking-[0.16em]">STEWARDS</text
	>
	<circle cx="284" cy="234" r="8" class="fill-ecohubs-light" />
	<circle cx="316" cy="234" r="8" class="fill-ecohubs-light" />

	<!-- 1 · apply: from outside into the Community -->
	<path
		d="M 22 392 C 60 380, 92 362, 116 342"
		fill="none"
		class="stroke-ecohubs-primary"
		stroke-width="1.5"
		stroke-dasharray="4 5"
	/>
	<path
		d="M 108 340 L 117 341 L 115 350"
		fill="none"
		class="stroke-ecohubs-primary"
		stroke-width="1.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
	<circle cx="16" cy="396" r="6" class="fill-ecohubs-base stroke-stone-500" stroke-width="1.5" />
	<text x="4" y="424" class="fill-stone-600 font-mono text-[11px] tracking-[0.14em]">1 · APPLY</text
	>

	<!-- 2 · talk to a Steward: from the Community to the Stewards -->
	<path
		d="M 196 280 C 212 268, 226 258, 240 252"
		fill="none"
		class="stroke-ecohubs-primary"
		stroke-width="1.5"
		stroke-dasharray="4 5"
	/>
	<path
		d="M 232 249 L 241 252 L 236 260"
		fill="none"
		class="stroke-ecohubs-primary"
		stroke-width="1.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
	<text x="128" y="318" class="fill-emerald-700 font-mono text-[11px] tracking-[0.14em]"
		>2 · TALK TO A STEWARD</text
	>
</svg>
