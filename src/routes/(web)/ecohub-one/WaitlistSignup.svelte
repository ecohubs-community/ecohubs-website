<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
	import SpamCheck, { SpamCheckError } from '$lib/components/SpamCheck.svelte';
	import { getMauticContactId } from '$lib/utils/mautic';

	/**
	 * EcoHub One waitlist, step 1: the email capture.
	 *
	 * Same request as the old /join-the-waitlist form: it POSTs
	 * `{ step: 'create', fields: { email }, mtcId, turnstileToken }` to /api/waitlist, which
	 * creates the Mautic contact and subscribes the address in Listmonk. On
	 * success it calls `onsuccess(email)` so the page can open the optional
	 * profile modal (step 2, `WaitlistProfileModal`).
	 *
	 * `variant` matches the surface: `light` in the hero, `dark` in the closing
	 * section. `id` keeps the two copies' labels and inputs distinct.
	 */
	interface Props {
		id: string;
		variant?: 'light' | 'dark';
		onsuccess?: (email: string) => void;
	}

	let { id, variant = 'light', onsuccess }: Props = $props();

	const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	let email = $state('');
	let submitting = $state(false);
	let done = $state(false);
	let error = $state('');
	let spamCheck = $state<SpamCheck>();

	const dark = $derived(variant === 'dark');

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const value = email.trim();
		if (!EMAIL_RE.test(value)) {
			error = "Hmm, that doesn't look like an email. Mind checking it?";
			return;
		}
		if (submitting) return;
		error = '';
		submitting = true;
		try {
			const res = await fetch('/api/waitlist', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					step: 'create',
					fields: { email: value },
					mtcId: getMauticContactId(),
					turnstileToken: await spamCheck?.getToken()
				})
			});
			const data = (await res.json().catch(() => null)) as {
				success?: boolean;
				message?: string;
			} | null;
			if (!res.ok || !data?.success) {
				error = data?.message || 'Something went wrong. Please try again.';
				return;
			}
			done = true;
			onsuccess?.(value);
		} catch (err) {
			error =
				err instanceof SpamCheckError ? err.message : 'Something went wrong. Please try again.';
		} finally {
			submitting = false;
		}
	}

	function clearErrorOnInput() {
		if (error && EMAIL_RE.test(email.trim())) error = '';
	}
</script>

{#if done}
	<div
		class="flex max-w-lg items-start gap-3 rounded-2xl px-5 py-4 text-left {dark
			? 'border border-emerald-300/30 bg-emerald-50/[0.08]'
			: 'soft-shadow border border-stone-200/80 bg-white'}"
		role="status"
	>
		<span
			class="bg-ecohubs-primary mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
			aria-hidden="true"><Icon icon="tabler:check" width="14" height="14" /></span
		>
		<div>
			<p class="text-[15px] font-medium {dark ? 'text-ecohubs-ivory' : 'text-ecohubs-deep'}">
				You're on the list. Check your inbox.
			</p>
			<p class="mt-0.5 text-[13.5px] {dark ? 'text-emerald-100/75' : 'text-stone-600'}">
				We sent a note to
				<span class="font-medium {dark ? 'text-emerald-200' : 'text-ecohubs-dark'}">{email}</span>.
			</p>
		</div>
	</div>
{:else}
	<form
		class="max-w-lg text-left"
		onsubmit={handleSubmit}
		onfocusin={() => spamCheck?.prepare()}
		novalidate
	>
		<label
			for="{id}-email"
			class="mb-2 block text-sm font-medium {dark ? 'text-ecohubs-ivory/80' : 'text-stone-700'}"
			>Your email</label
		>
		<div class="flex flex-col gap-2.5 sm:flex-row">
			<input
				id="{id}-email"
				type="email"
				required
				autocomplete="email"
				placeholder="you@example.com"
				bind:value={email}
				oninput={clearErrorOnInput}
				disabled={submitting}
				aria-invalid={error ? 'true' : undefined}
				aria-describedby={error ? `${id}-error` : undefined}
				class="focus:border-ecohubs-primary focus:ring-ecohubs-primary/25 h-13 min-w-0 flex-1 rounded-full border px-5 text-base transition-shadow focus:ring-2 focus:outline-none disabled:opacity-60 {error
					? 'border-red-500 ring-2 ring-red-500/25'
					: dark
						? 'border-ecohubs-ivory/35 text-ecohubs-ivory placeholder:text-ecohubs-ivory/50 bg-white/[0.08]'
						: 'text-ecohubs-text border-stone-300 bg-white placeholder:text-stone-400'}"
			/>
			<button
				type="submit"
				disabled={submitting}
				class="h-13 shrink-0 rounded-full px-7 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 {dark
					? 'bg-ecohubs-ivory text-ecohubs-deep hover:bg-white'
					: 'bg-ecohubs-dark hover:bg-ecohubs-deep text-white'}"
			>
				{submitting ? 'Joining…' : 'Join the waitlist'}
			</button>
		</div>
		<SpamCheck bind:this={spamCheck} theme={variant} />

		{#if error}
			<p
				id="{id}-error"
				class="mt-3 w-fit rounded-xl border px-4 py-2 text-[13.5px] {dark
					? 'border-red-300/40 bg-red-900/40 text-red-100'
					: 'border-red-200 bg-red-50 text-red-700'}"
				role="alert"
			>
				{error}
			</p>
		{/if}

		<p class="mt-2.5 text-sm {dark ? 'text-ecohubs-ivory/80' : 'text-stone-700'}">
			Free, and it commits you to nothing.
		</p>
		<p class="mt-1 text-xs {dark ? 'text-ecohubs-ivory/55' : 'text-stone-500'}">
			We'll never share your email · about 2 emails a month · unsubscribe anytime ·
			<a
				href="/privacy"
				target="_blank"
				rel="noopener noreferrer"
				class="underline underline-offset-2 {dark
					? 'text-ecohubs-ivory/80 hover:text-white'
					: 'text-ecohubs-dark hover:text-ecohubs-deep'}">How we handle your data</a
			>
		</p>
	</form>
{/if}
