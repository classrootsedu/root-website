<script lang="ts">
	import { page } from '$app/state';
	import Logo from './Logo.svelte';
	import { NAV_LINKS } from '$lib/content/site';

	let scrolled = $state(false);
	let mobileOpen = $state(false);

	const path = $derived(page.url.pathname);

	function isActive(href: string) {
		return href === '/' ? path === '/' : path.startsWith(href);
	}
</script>

<svelte:window on:scroll={() => (scrolled = window.scrollY > 32)} />

<header
	class="fixed top-0 right-0 left-0 z-50 transition-all duration-200"
	class:bg-[rgba(6,7,13,0.86)]={scrolled || mobileOpen}
	class:backdrop-blur-xl={scrolled || mobileOpen}
	class:border-b={scrolled || mobileOpen}
	class:border-[#1b1f2e]={scrolled || mobileOpen}
>
	<nav
		class="mx-auto flex h-[var(--nav-h)] w-full max-w-[1200px] items-center justify-between px-[var(--page-gutter-x)]"
		aria-label="Main navigation"
	>
		<a href="/" class="flex items-center gap-2.5" aria-label="ClassRoots Edu home">
			<Logo class="h-9 w-9 shrink-0" variant="nav" />
			<span class="text-[1.0625rem] font-bold tracking-tight">
				ClassRoots&nbsp;<span class="gradient-text">Edu</span>
			</span>
		</a>

		<div class="hidden items-center gap-6 md:flex lg:gap-8">
			{#each NAV_LINKS as link (link.href)}
				<a
					href={link.href}
					class="text-sm font-medium transition-colors duration-150 {isActive(link.href)
						? 'text-[#2dd4bf]'
						: 'text-[#a4acc4] hover:text-white'}"
					aria-current={isActive(link.href) ? 'page' : undefined}
				>
					{link.label}
				</a>
			{/each}
			<a href="/contact" class="btn-glow !px-5 !py-2.5 text-sm">Talk to us</a>
		</div>

		<button
			class="p-2 text-white md:hidden"
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
			aria-expanded={mobileOpen}
			aria-controls="mobile-menu"
		>
			<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
				{#if mobileOpen}
					<path d="M18 6 6 18M6 6l12 12" />
				{:else}
					<path d="M3 12h18M3 6h18M3 18h18" />
				{/if}
			</svg>
		</button>
	</nav>

	{#if mobileOpen}
		<div
			id="mobile-menu"
			class="animate-fade-in max-h-[calc(100vh-var(--nav-h))] overflow-y-auto border-t border-[#1b1f2e] bg-[#0b0d16] md:hidden"
		>
			<div class="mx-auto flex w-full max-w-[1200px] flex-col gap-1 px-[var(--page-gutter-x)] py-4">
				{#each NAV_LINKS as link (link.href)}
					<a
						href={link.href}
						class="py-2.5 text-base font-medium {isActive(link.href)
							? 'text-[#2dd4bf]'
							: 'text-[#a4acc4]'}"
						onclick={() => (mobileOpen = false)}
						aria-current={isActive(link.href) ? 'page' : undefined}
					>
						{link.label}
					</a>
				{/each}
				<a href="/contact" class="btn-glow mt-3 mb-1 !py-3 text-sm" onclick={() => (mobileOpen = false)}>
					Talk to us
				</a>
			</div>
		</div>
	{/if}
</header>
