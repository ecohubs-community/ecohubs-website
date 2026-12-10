<script lang="ts">
	// An honest placeholder: striped, with a caption saying which photo goes
	// here. Replaced by a real photo when there is one, never by stock or AI.
	let { label, class: className = '' }: { label?: string; class?: string } = $props();
</script>

<div class="photo-slot flex items-end p-3.5 {className}">
	{#if label}
		<span
			class="rounded-full bg-ecohubs-base px-2.5 py-1 font-mono text-xs leading-snug text-stone-600"
		>
			{label}
		</span>
	{/if}
</div>

<style>
	.photo-slot {
		background: repeating-linear-gradient(
			135deg,
			rgba(139, 111, 71, 0.1) 0 10px,
			rgba(139, 111, 71, 0.03) 10px 20px
		);
		background-color: var(--color-ecohubs-ivory);
	}
</style>
