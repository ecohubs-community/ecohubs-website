<script lang="ts">
	import SpamCheck from '$lib/components/SpamCheck.svelte';

	// The homepage's "Get the newsletter" row. Posts to the same endpoint as
	// the footer strip, and sets the flag the newsletter modal checks so a new
	// subscriber is not asked again.
	let email = $state('');
	let status = $state<'idle' | 'sending' | 'success' | 'error'>('idle');
	let errorMessage = $state('');
	let spamCheck = $state<SpamCheck>();

	async function subscribe(event: SubmitEvent) {
		event.preventDefault();
		if (!email.includes('@')) {
			status = 'error';
			errorMessage = 'Please enter a valid email address.';
			return;
		}
		status = 'sending';
		errorMessage = '';
		try {
			const response = await fetch('/api/newsletter', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, turnstileToken: await spamCheck?.getToken() })
			});
			const data = (await response.json().catch(() => ({}))) as {
				success?: boolean;
				message?: string;
			};
			if (!response.ok || !data.success) throw new Error(data.message || 'Failed to subscribe');
			status = 'success';
			email = '';
			try {
				localStorage.setItem('newsletter_subscribed', '1');
			} catch {
				/* private mode: the modal may ask once more, which is harmless */
			}
		} catch (error) {
			status = 'error';
			errorMessage =
				error instanceof Error ? error.message : 'Something went wrong. Please try again.';
		}
	}
</script>

<form
	onsubmit={subscribe}
	onfocusin={() => spamCheck?.prepare()}
	aria-label="Newsletter subscription"
	class="flex flex-wrap gap-2.5"
>
	<label for="home-newsletter-email" class="sr-only">Email address</label>
	<input
		id="home-newsletter-email"
		type="email"
		bind:value={email}
		required
		autocomplete="email"
		placeholder="you@example.com"
		disabled={status === 'sending' || status === 'success'}
		class="min-w-0 flex-[1_1_200px] rounded-full border border-stone-300 bg-white px-5 py-3 text-[15px] text-stone-900
           placeholder:text-stone-400 focus:border-ecohubs-dark focus:outline-none disabled:opacity-60"
	/>
	<button
		type="submit"
		disabled={status === 'sending' || status === 'success'}
		class="rounded-full border border-stone-300 bg-transparent px-6 py-3 text-[15px] font-medium text-stone-800
           transition-colors hover:border-ecohubs-dark disabled:cursor-not-allowed disabled:opacity-60"
	>
		{status === 'sending' ? 'Subscribing…' : 'Subscribe'}
	</button>
	<SpamCheck bind:this={spamCheck} />
</form>
{#if status === 'success'}
	<p class="mt-3 text-sm text-emerald-800" role="status">
		Thanks. Please check your email to confirm your subscription.
	</p>
{:else if status === 'error' && errorMessage}
	<p class="mt-3 text-sm text-red-700" role="alert">{errorMessage}</p>
{/if}
