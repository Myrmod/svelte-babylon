<script lang="ts">
	let showExample = $state(false)
	interface Props {
		text?: string;
		id?: string;
		children?: import('svelte').Snippet;
	}

	let { text = 'Click to see example!', id = undefined, children }: Props = $props();

	function setShowExample() {
		showExample = true
	}
</script>

<div
	{id}
	class="example-wrapper"
	onclick={setShowExample}
	onkeyup={setShowExample}
	tabindex="0"
	role="button"
>
	{#if showExample}
		{#if children}{@render children()}{:else}No Components added{/if}
	{:else}
		{text}
	{/if}
</div>

<style>
	.example-wrapper {
		position: relative;
		width: 48rem;
		height: 48rem;
		max-width: 100%;
		aspect-ratio: 1;
		margin: 0 auto;
		display: flex;
		justify-content: center;
		align-items: center;
		background-color: #666;
		color: #fff;
	}
</style>
