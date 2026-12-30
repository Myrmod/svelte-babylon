<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { Engine } from '@babylonjs/core/Engines/engine.js'
	import type { EngineOptions } from '@babylonjs/core/Engines/thinEngine'
	import type { Writable } from 'svelte/store'

	

	let wrapper: HTMLElement = $state()
	interface Props {
		// settings
		antialiasing?: boolean;
		engineOptions?: EngineOptions;
		displayLoadingUI?: boolean;
		canvas?: HTMLCanvasElement;
		engine?: Writable<Engine>;
		children?: import('svelte').Snippet;
	}

	let {
		antialiasing = false,
		engineOptions = undefined,
		displayLoadingUI = false,
		canvas = $bindable(undefined),
		engine = $bindable(undefined),
		children
	}: Props = $props();
	run(() => {
		if (canvas && !engine) {
			engine = createReactiveContext('engine', new Engine(canvas, antialiasing, engineOptions))
		}
	});

	run(() => {
		if ($engine) {
			if (displayLoadingUI) {
				$engine.displayLoadingUI()
			} else {
				$engine.hideLoadingUI()
			}
		}
	});

	let pixelRatio = $derived(typeof devicePixelRatio !== 'undefined' ? devicePixelRatio : 1)

	function resize() {
		canvas.width = wrapper.clientWidth / pixelRatio
		canvas.height = wrapper.clientHeight / pixelRatio
	}
</script>

<svelte:window onresize={resize} />

<div bind:this={wrapper}>
	<canvas bind:this={canvas}></canvas>

	{#if $engine}
		{@render children?.()}
	{/if}
</div>

<style>
	div,
	canvas {
		position: absolute;
		width: 100%;
		height: 100%;
		left: 0;
		top: 0;
	}
</style>
