<script lang="ts">
	import Logo from '$lib/components/Logo.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import SpamCheck from '$lib/components/SpamCheck.svelte';
	import { SOCIAL_LINKS } from '$lib/config/social';
	import { CONSENT_REOPEN_EVENT } from '$lib/utils/consent';
	import { FOOTER_COLUMNS } from './nav-data';

	const currentYear = new Date().getFullYear();
	const githubUrl =
		SOCIAL_LINKS.find((l) => l.label === 'GitHub')?.href ?? 'https://github.com/ecohubs-community';

	let email = $state('');
	let isSubmitting = $state(false);
	let submitStatus = $state<'idle' | 'success' | 'error'>('idle');
	let errorMessage = $state('');
	let spamCheck = $state<SpamCheck>();

	async function handleSubmit(event: Event) {
		event.preventDefault();

		if (!email || !email.includes('@')) {
			errorMessage = 'Please enter a valid email address';
			submitStatus = 'error';
			return;
		}

		isSubmitting = true;
		submitStatus = 'idle';
		errorMessage = '';

		try {
			const response = await fetch('/api/newsletter', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, turnstileToken: await spamCheck?.getToken() })
			});

			const contentType = response.headers.get('content-type');
			const responseText = await response.text();
			let data: { success?: boolean; message?: string } = {};

			if (contentType && contentType.includes('application/json')) {
				try {
					data = JSON.parse(responseText);
				} catch {
					throw new Error('Invalid response from server. Please try again later.');
				}
			} else {
				throw new Error('Server error. Please try again later.');
			}

			if (!response.ok) {
				throw new Error(data.message || 'Failed to subscribe');
			}

			submitStatus = 'success';
			email = '';
			// The newsletter popup checks this flag, so a new subscriber is not asked again.
			try {
				localStorage.setItem('newsletter_subscribed', '1');
			} catch {
				/* private mode: the popup may ask once more, which is harmless */
			}
		} catch (error) {
			submitStatus = 'error';
			errorMessage =
				error instanceof Error ? error.message : 'Something went wrong. Please try again.';
		} finally {
			isSubmitting = false;
		}
	}

	const FOCUS =
		'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ecohubs-light focus-visible:ring-offset-2 focus-visible:ring-offset-ecohubs-deep';
	const LINK = `rounded-sm text-[15px] text-ecohubs-ivory/85 transition-colors hover:text-white ${FOCUS}`;
</script>

<footer class="bg-ecohubs-deep text-stone-200">
	<div class="max-w-7xl mx-auto px-6 lg:px-8 pt-16 md:pt-[72px]">
		<!-- Newsletter strip -->
		<div class="flex flex-wrap items-end gap-x-16 gap-y-8 border-b border-ecohubs-ivory/15 pb-14">
			<div class="min-w-0 flex-[1_1_420px]">
				<p class="mb-3 font-mono text-xs tracking-[0.16em] text-ecohubs-light">THE NEWSLETTER</p>
				<h2
					class="font-serif text-[28px] md:text-[34px] lg:text-[38px] leading-tight text-ecohubs-base"
				>
					We write when <em class="font-story italic font-normal text-ecohubs-light"
						>something changes.</em
					>
				</h2>
				<p class="mt-3.5 max-w-[520px] text-[16.5px] leading-relaxed text-ecohubs-ivory/80">
					A new layer of the RCOS Standard, news from the FruitHaven pilot, an invitation to the
					next workshop. About once a month.
				</p>
			</div>

			<div class="min-w-0 max-w-[480px] flex-[1_1_380px]">
				<form
					onsubmit={handleSubmit}
					onfocusin={() => spamCheck?.prepare()}
					aria-label="Newsletter subscription"
				>
					<label for="footer-newsletter-email" class="mb-2 block text-sm text-ecohubs-ivory/80">
						Your email address
					</label>
					<div class="flex flex-wrap gap-2.5">
						<input
							id="footer-newsletter-email"
							type="email"
							autocomplete="email"
							bind:value={email}
							required
							placeholder="your@email.com"
							disabled={isSubmitting || submitStatus === 'success'}
							class="h-[50px] min-w-0 flex-[1_1_220px] rounded-full border border-ecohubs-ivory/25 bg-white/5 px-5 text-[15px] text-ecohubs-base placeholder:text-ecohubs-ivory/45 focus:border-ecohubs-light/70 focus:outline-none disabled:opacity-50"
						/>
						<button
							type="submit"
							disabled={isSubmitting || submitStatus === 'success'}
							class="footer-btn inline-flex h-[50px] flex-none items-center justify-center gap-2 rounded-full bg-ecohubs-ivory px-6 text-[15px] font-medium text-ecohubs-deep transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 {FOCUS}"
						>
							{#if isSubmitting}
								<Icon icon="tabler:loader-2" class="h-4 w-4 animate-spin" aria-hidden="true" />
								Subscribing…
							{:else if submitStatus === 'success'}
								<Icon icon="tabler:check" class="h-4 w-4" aria-hidden="true" />
								Thank you
							{:else}
								Subscribe
							{/if}
						</button>
					</div>
					<SpamCheck bind:this={spamCheck} theme="dark" />
				</form>
				{#if submitStatus === 'success'}
					<p class="mt-2.5 text-[13px] text-ecohubs-light" role="status">
						Thanks! Please check your email to confirm your subscription.
					</p>
				{:else if submitStatus === 'error' && errorMessage}
					<p class="mt-2.5 text-[13px] text-red-300" role="alert">{errorMessage}</p>
				{/if}
				<p class="mt-2.5 text-[13px] text-ecohubs-ivory/65">
					We never pass your address on.
					<!-- New tab, so a half-typed address is not lost. -->
					<a
						href="/privacy"
						target="_blank"
						rel="noopener noreferrer"
						class="rounded-sm text-ecohubs-ivory/85 underline underline-offset-2 hover:text-white {FOCUS}"
						>How we handle your data</a
					>
				</p>
			</div>
		</div>

		<!-- Brand + columns -->
		<div class="flex flex-wrap gap-x-16 gap-y-12 py-14">
			<div class="min-w-0 max-w-[340px] flex-[1_1_280px]">
				<a href="/" class="inline-block rounded-lg {FOCUS}">
					<Logo surface="dark" />
				</a>
				<p class="mt-1 text-[15.5px] leading-relaxed text-ecohubs-ivory/80">
					EcoHubs works to make regenerative communities accessible, resilient, replicable and
					ordinary.
				</p>
				<ul class="mt-6 flex flex-wrap items-center gap-2.5" aria-label="EcoHubs elsewhere">
					{#each SOCIAL_LINKS as link (link.label)}
						<li>
							<a
								href={link.href}
								class="group flex h-9 w-9 items-center justify-center rounded-full border border-ecohubs-ivory/20 transition-colors hover:border-ecohubs-light/60 hover:bg-white/5 {FOCUS}"
								aria-label="EcoHubs on {link.label}"
								target="_blank"
								rel="noopener noreferrer"
							>
								<img
									src={link.icon}
									alt=""
									width="16"
									height="16"
									class="h-4 w-4 opacity-70 invert transition-opacity group-hover:opacity-100"
								/>
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<nav
				aria-label="Footer"
				class="grid min-w-0 flex-[999_1_560px] grid-cols-2 gap-x-7 gap-y-9 sm:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]"
			>
				{#each FOOTER_COLUMNS as column (column.title)}
					<div>
						<p class="mb-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ecohubs-light">
							{column.title}
						</p>
						<ul class="flex flex-col gap-[9px]">
							{#each column.links as link (link.label)}
								<li>
									<a
										href={link.href}
										target={link.external ? '_blank' : undefined}
										rel={link.external ? 'noopener noreferrer' : undefined}
										class="no-external-decoration {LINK}"
									>
										{link.label}
									</a>
								</li>
							{/each}
							{#if column.title === 'Help'}
								<li>
									<button
										type="button"
										onclick={() => window.dispatchEvent(new Event(CONSENT_REOPEN_EVENT))}
										class="footer-btn text-left {LINK}"
									>
										Cookie settings
									</button>
								</li>
							{/if}
						</ul>
					</div>
				{/each}
			</nav>
		</div>

		<!-- Bottom line -->
		<div
			class="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-ecohubs-ivory/15 pt-[22px] pb-7 text-[13.5px] text-ecohubs-ivory/65"
		>
			<span>&copy; {currentYear} EcoHubs</span>
			<span>
				Built in the open:
				<a
					href={githubUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="no-external-decoration rounded-sm text-ecohubs-ivory/85 underline underline-offset-2 hover:text-white {FOCUS}"
					>the code is on GitHub →</a
				>
			</span>
		</div>
	</div>
</footer>

<style>
	/* theme.css lifts every button on hover; footer controls should sit still. */
	.footer-btn:hover,
	.footer-btn:active {
		transform: none;
	}
</style>
