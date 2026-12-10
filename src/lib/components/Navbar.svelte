<script lang="ts">
	import { browser } from '$app/environment';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { onMount, tick } from 'svelte';
	import Logo from '$lib/components/Logo.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import {
		NAV,
		MEMBER_LOGIN_URL,
		JOIN_HREF,
		isUnder,
		type NavEntry,
		type NavLink
	} from './nav-data';

	let scrolled = $state(false);

	/* ── Desktop dropdowns ─────────────────────────────────────────── */
	/** Key of the open dropdown, or null. Only one is open at a time. */
	let openMenu = $state<string | null>(null);
	let closeTimer: ReturnType<typeof setTimeout> | undefined;
	/** When hover opened a menu, a click right after should not close it again. */
	let hoverOpenedAt = 0;
	const triggers: Record<string, HTMLButtonElement | undefined> = $state({});
	const panels: Record<string, HTMLElement | undefined> = $state({});

	/* ── Phone menu ────────────────────────────────────────────────── */
	let mobileOpen = $state(false);
	/** Which expandable groups are open in the phone menu. */
	let mobileExpanded = $state<Record<string, boolean>>({});
	let menuButton = $state<HTMLButtonElement>();
	let closeButton = $state<HTMLButtonElement>();
	let dialog = $state<HTMLElement>();

	const pathname = $derived(page.url.pathname);

	/** The menu item for the current page: the longest href that matches, so
	 *  /about/manifesto marks Manifesto and not About EcoHubs as well. */
	function currentItemHref(items: NavLink[]): string | undefined {
		return items
			.filter((item) => isUnder(pathname, item.href))
			.sort((a, b) => b.href.length - a.href.length)[0]?.href;
	}

	function isActive(entry: NavEntry): boolean {
		return entry.activePaths.some((p) => isUnder(pathname, p));
	}

	function openNow(key: string) {
		clearTimeout(closeTimer);
		openMenu = key;
	}
	function hoverOpen(key: string) {
		if (openMenu !== key) hoverOpenedAt = Date.now();
		openNow(key);
	}
	/** Mouse-out closes the menu, unless keyboard focus is on one of its links:
	 *  then it stays open and onGroupFocusOut closes it when focus leaves. */
	function scheduleClose(key: string) {
		clearTimeout(closeTimer);
		closeTimer = setTimeout(() => {
			if (openMenu === key && panels[key]?.contains(document.activeElement)) return;
			openMenu = null;
		}, 160);
	}
	function toggle(key: string) {
		clearTimeout(closeTimer);
		if (openMenu === key && Date.now() - hoverOpenedAt > 400) openMenu = null;
		else openMenu = key;
	}
	async function openAndFocusFirst(key: string) {
		openNow(key);
		await tick();
		panels[key]?.querySelector<HTMLElement>('a')?.focus();
	}
	function closeAndFocusTrigger(key: string) {
		openMenu = null;
		triggers[key]?.focus();
	}
	/** Close when focus leaves the trigger + panel pair (Tab past the last link). */
	function onGroupFocusOut(e: FocusEvent, key: string) {
		const group = e.currentTarget as HTMLElement;
		const next = e.relatedTarget as Node | null;
		if (openMenu === key && (!next || !group.contains(next))) openMenu = null;
	}
	/** Arrow keys: Down on the trigger opens the menu at its first link; inside it they move between links. */
	function onGroupKeydown(e: KeyboardEvent, key: string) {
		if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
		if (e.target === triggers[key]) {
			if (e.key === 'ArrowDown') {
				e.preventDefault();
				openAndFocusFirst(key);
			}
			return;
		}
		const links = [...(panels[key]?.querySelectorAll<HTMLElement>('a') ?? [])];
		const i = links.indexOf(document.activeElement as HTMLElement);
		if (i === -1) return;
		e.preventDefault();
		const next =
			e.key === 'ArrowDown' ? (i + 1) % links.length : (i - 1 + links.length) % links.length;
		links[next].focus();
	}

	/* ── Phone menu open / close ──────────────────────────────────── */
	async function openMobile() {
		// Open the group holding the current page, so the reader sees where they are.
		mobileExpanded = Object.fromEntries(
			NAV.filter((e) => e.kind === 'menu').map((e) => [e.label, isActive(e)])
		);
		mobileOpen = true;
		await tick();
		closeButton?.focus();
	}
	function closeMobile(returnFocus = true) {
		if (!mobileOpen) return;
		mobileOpen = false;
		if (returnFocus) menuButton?.focus();
	}
	/** Keep Tab inside the open phone menu. */
	function trapFocus(e: KeyboardEvent) {
		if (e.key !== 'Tab' || !dialog) return;
		const focusable = [
			...dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
		].filter((el) => el.offsetParent !== null);
		if (!focusable.length) return;
		const first = focusable[0];
		const last = focusable[focusable.length - 1];
		if (e.shiftKey && document.activeElement === first) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && document.activeElement === last) {
			e.preventDefault();
			first.focus();
		}
	}

	// The page behind the phone menu should not scroll.
	$effect(() => {
		if (!browser) return;
		document.body.style.overflow = mobileOpen ? 'hidden' : '';
		return () => {
			document.body.style.overflow = '';
		};
	});

	afterNavigate(() => {
		openMenu = null;
		mobileOpen = false;
	});

	onMount(() => {
		const onScroll = () => (scrolled = window.scrollY > 50);
		const onKeydown = (e: KeyboardEvent) => {
			if (e.key !== 'Escape') return;
			if (mobileOpen) closeMobile();
			else if (openMenu) closeAndFocusTrigger(openMenu);
		};
		const onPointerDown = (e: PointerEvent) => {
			if (!openMenu) return;
			const target = e.target as Node;
			if (!triggers[openMenu]?.contains(target) && !panels[openMenu]?.contains(target)) {
				openMenu = null;
			}
		};
		// Widening past the breakpoint leaves the phone menu nothing to cover.
		const wide = window.matchMedia('(min-width: 1024px)');
		const onWide = () => wide.matches && closeMobile(false);

		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('keydown', onKeydown);
		document.addEventListener('pointerdown', onPointerDown);
		wide.addEventListener('change', onWide);
		return () => {
			clearTimeout(closeTimer);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('keydown', onKeydown);
			document.removeEventListener('pointerdown', onPointerDown);
			wide.removeEventListener('change', onWide);
		};
	});

	const FOCUS =
		'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ecohubs-primary';
</script>

<!-- `glass-panel` sets backdrop-filter, which would make the fixed phone menu
     size itself to the bar instead of the viewport, so it is dropped while the
     menu is open. -->
<nav
	class="fixed w-full z-50 transition-colors duration-300 {scrolled && !mobileOpen
		? 'glass-panel'
		: ''}"
	id="navbar"
	aria-label="Main"
>
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between gap-6 h-20">
			<a href="/" class="flex-shrink-0 flex items-center mt-3 rounded-lg {FOCUS}">
				<Logo />
			</a>

			<!-- Desktop items. Four items + logo + the right-hand pair need ~860px,
			     so the bar fits from `lg` (1024px); below it the Menu button takes over. -->
			<ul class="hidden lg:flex items-center gap-7 xl:gap-[30px] text-[15.5px] whitespace-nowrap">
				{#each NAV as entry (entry.label)}
					{@const active = isActive(entry)}
					{#if entry.kind === 'link'}
						<li>
							<a
								href={entry.href}
								aria-current={isUnder(pathname, entry.href) ? 'page' : undefined}
								class="relative inline-flex items-center pt-1.5 pb-1 transition-colors rounded-sm after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:transition-colors {FOCUS} {active
									? 'text-ecohubs-dark font-medium after:bg-ecohubs-dark'
									: 'text-ecohubs-text hover:text-ecohubs-dark hover:after:bg-ecohubs-dark/30'}"
							>
								{entry.label}
							</a>
						</li>
					{:else}
						{@const open = openMenu === entry.key}
						<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
						<li
							class="relative"
							onmouseenter={() => hoverOpen(entry.key)}
							onmouseleave={() => scheduleClose(entry.key)}
							onfocusout={(e) => onGroupFocusOut(e, entry.key)}
							onkeydown={(e) => onGroupKeydown(e, entry.key)}
						>
							<button
								type="button"
								bind:this={triggers[entry.key]}
								class="nav-btn gap-1.5 relative inline-flex items-center pt-1.5 pb-1 transition-colors rounded-sm after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:transition-colors {FOCUS} {active
									? 'text-ecohubs-dark font-medium after:bg-ecohubs-dark'
									: open
										? 'text-ecohubs-dark'
										: 'text-ecohubs-text hover:text-ecohubs-dark hover:after:bg-ecohubs-dark/30'}"
								aria-expanded={open}
								aria-controls="nav-menu-{entry.key}"
								onclick={() => toggle(entry.key)}
							>
								{entry.label}
								<Icon
									icon="tabler:chevron-down"
									class="h-3 w-3 transition-transform duration-200 {open ? 'rotate-180' : ''}"
									aria-hidden="true"
								/>
							</button>

							<!-- `invisible` (visibility: hidden) keeps the closed panel's links out of
							     the tab order while leaving them in the HTML for crawlers. -->
							<div
								id="nav-menu-{entry.key}"
								bind:this={panels[entry.key]}
								class="absolute left-1/2 top-full pt-3 w-[320px] -translate-x-1/2 transition-[opacity,translate] duration-200 {open
									? 'opacity-100 visible translate-y-0'
									: 'opacity-0 invisible -translate-y-1 pointer-events-none'}"
							>
								<ul
									class="rounded-[20px] border border-stone-200/90 bg-white px-[22px] py-3.5 soft-shadow"
								>
									{#each entry.items as item (item.href)}
										{@const current = item.href === currentItemHref(entry.items)}
										<li>
											<a
												href={item.href}
												aria-current={current ? 'page' : undefined}
												class="group -mx-3 block rounded-[14px] px-3 py-2.5 transition-colors hover:bg-ecohubs-ivory {FOCUS}"
											>
												<span
													class="block font-serif text-base leading-snug {current
														? 'text-ecohubs-primary'
														: 'text-ecohubs-deep'}"
												>
													{item.label}
												</span>
												<span
													class="block text-sm leading-normal text-stone-600/85 whitespace-normal"
												>
													{item.description}
												</span>
											</a>
										</li>
									{/each}
								</ul>
							</div>
						</li>
					{/if}
				{/each}
			</ul>

			<div class="flex items-center gap-5">
				<a
					href={MEMBER_LOGIN_URL}
					class="hidden lg:inline whitespace-nowrap text-[14.5px] text-stone-600 hover:text-ecohubs-dark transition-colors rounded-sm {FOCUS}"
				>
					Member login
				</a>
				<a
					href={JOIN_HREF}
					class="hidden lg:inline-block whitespace-nowrap rounded-full bg-ecohubs-dark px-5 py-[11px] text-[15px] font-medium text-white transition-colors hover:bg-ecohubs-deep {FOCUS} focus-visible:ring-offset-2"
				>
					Join the Community
				</a>

				<button
					type="button"
					bind:this={menuButton}
					class="nav-btn lg:hidden inline-flex items-center rounded-full border border-stone-300 bg-ecohubs-base/80 px-[18px] py-2.5 text-[15px] font-medium text-stone-800 hover:border-ecohubs-dark transition-colors {FOCUS}"
					aria-expanded={mobileOpen}
					aria-controls={mobileOpen ? 'phone-menu' : undefined}
					onclick={openMobile}
				>
					Menu
				</button>
			</div>
		</div>
	</div>

	<!-- Phone menu: a full-screen sheet below 1024px. -->
	{#if mobileOpen}
		<div
			id="phone-menu"
			bind:this={dialog}
			class="lg:hidden fixed inset-0 z-[60] flex flex-col bg-ecohubs-base"
			role="dialog"
			aria-modal="true"
			aria-label="Menu"
			tabindex="-1"
			onkeydown={trapFocus}
		>
			<div
				class="flex flex-none items-center justify-between border-b border-stone-200 px-[22px] h-20"
			>
				<a
					href="/"
					class="flex items-center mt-3 rounded-lg {FOCUS}"
					onclick={() => closeMobile(false)}
				>
					<Logo />
				</a>
				<button
					type="button"
					bind:this={closeButton}
					class="nav-btn inline-flex items-center rounded-full border border-stone-300 px-4 py-[9px] text-[15px] font-medium text-stone-800 hover:border-ecohubs-dark transition-colors {FOCUS}"
					onclick={() => closeMobile()}
				>
					Close
				</button>
			</div>

			<div class="flex-1 overflow-y-auto overscroll-contain px-[22px] pt-1">
				<ul>
					{#each NAV as entry (entry.label)}
						{@const active = isActive(entry)}
						{#if entry.kind === 'link'}
							<li class="border-b border-stone-200">
								<a
									href={entry.href}
									aria-current={isUnder(pathname, entry.href) ? 'page' : undefined}
									class="flex items-center justify-between py-4 font-serif text-[22px] leading-tight rounded-sm {FOCUS} {active
										? 'text-ecohubs-primary'
										: 'text-ecohubs-deep'}"
								>
									{entry.label}
									<Icon
										icon="tabler:chevron-right"
										class="h-4 w-4 text-stone-400"
										aria-hidden="true"
									/>
								</a>
							</li>
						{:else}
							{@const expanded = !!mobileExpanded[entry.label]}
							<li class="border-b border-stone-200">
								<button
									type="button"
									class="nav-btn flex w-full items-center justify-between py-4 text-left font-serif text-[22px] leading-tight rounded-sm {FOCUS} {active
										? 'text-ecohubs-primary'
										: 'text-ecohubs-deep'}"
									aria-expanded={expanded}
									aria-controls="phone-menu-{entry.key}"
									onclick={() => (mobileExpanded[entry.label] = !expanded)}
								>
									{entry.label}
									<Icon
										icon="tabler:chevron-down"
										class="h-3 w-3 text-emerald-700 transition-transform duration-200 {expanded
											? 'rotate-180'
											: ''}"
										aria-hidden="true"
									/>
								</button>
								<ul
									id="phone-menu-{entry.key}"
									class="mb-3.5 flex flex-col gap-1.5"
									hidden={!expanded}
								>
									{#each entry.items as item (item.href)}
										{@const current = item.href === currentItemHref(entry.items)}
										<li>
											<a
												href={item.href}
												aria-current={current ? 'page' : undefined}
												class="flex min-h-11 items-center justify-between gap-3 py-2.5 rounded-sm {FOCUS}"
											>
												<span>
													<span
														class="block text-[16.5px] font-semibold leading-snug {current
															? 'text-ecohubs-primary'
															: 'text-ecohubs-deep'}"
													>
														{item.label}
													</span>
													<span class="mt-0.5 block text-sm leading-normal text-ecohubs-muted">
														{item.description}
													</span>
												</span>
												<Icon
													icon="tabler:chevron-right"
													class="h-4 w-4 flex-none text-stone-400"
													aria-hidden="true"
												/>
											</a>
										</li>
									{/each}
								</ul>
							</li>
						{/if}
					{/each}
				</ul>
			</div>

			<div
				class="flex flex-none flex-col gap-3.5 border-t border-stone-200 bg-ecohubs-ivory px-[22px] pt-5 pb-7"
			>
				<a
					href={JOIN_HREF}
					class="block rounded-full bg-ecohubs-dark px-5 py-[15px] text-center font-medium text-white transition-colors hover:bg-ecohubs-deep {FOCUS} focus-visible:ring-offset-2"
				>
					Join the Community
				</a>
				<a
					href={MEMBER_LOGIN_URL}
					class="py-2 text-center text-[15px] text-stone-600 hover:text-ecohubs-dark rounded-sm {FOCUS}"
				>
					Member login
				</a>
			</div>
		</div>
	{/if}
</nav>

<style>
	/* theme.css lifts every button on hover; the bar's controls should sit still. */
	.nav-btn:hover,
	.nav-btn:active {
		transform: none;
	}
</style>
