<script lang="ts">
	import PageHeader from './PageHeader.svelte';

	let {
		title,
		updated,
		children
	}: { title: string; updated: string; children: import('svelte').Snippet } = $props();
</script>

<PageHeader eyebrow="Legal" {title} />

<section class="section">
	<div class="mx-auto max-w-3xl">
		<p class="mb-10 text-sm text-[#8b93ab]">Last updated: {updated}</p>
		<div class="rich-text">
			{@render children()}
		</div>
	</div>
</section>
