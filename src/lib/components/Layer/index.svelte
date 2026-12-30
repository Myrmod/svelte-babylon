<!-- @component
This represents a full screen 2d layer. This can be useful to display a picture in the background of your scene for instance.
 -->
<script lang="ts">
	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { Layer } from '@babylonjs/core/Layers/layer.js'
	import type { Color4 } from '@babylonjs/core/Maths/math.color'
	import type { Scene } from '@babylonjs/core/scene'
	import { createEventDispatcher, getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	interface Props {
		name?: string;
		img: string;
		isBackground?: boolean;
		color?: Color4;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'Layer',
		img,
		isBackground = true,
		color = undefined,
		children
	}: Props = $props();

	export const layer = createReactiveContext(
		'layer',
		new Layer(name, img, $scene, isBackground, color),
	)

	onDestroy(() => {
		$layer.dispose()

		createEventDispatcher()('dispose', name)
	})
</script>

{#if $layer}
	{@render children?.()}
{/if}
