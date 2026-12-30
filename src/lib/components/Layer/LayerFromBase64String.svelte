<!-- @component
This represents a full screen 2d layer, that shows the stream from your web cam.
 -->
<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { Layer } from '@babylonjs/core/Layers/layer.js'
	import { VideoTexture } from '@babylonjs/core/Materials/Textures/videoTexture.js'
	import type { Color4 } from '@babylonjs/core/Maths/math.color'
	import type { Scene } from '@babylonjs/core/scene'
	import { createEventDispatcher, getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'

	const dispatch = createEventDispatcher()
	const scene = getContext<Writable<Scene>>('scene')
	interface Props {
		name?: string;
		isBackground?: boolean;
		color?: Color4;
		data: string;
		noMipmapOrOptions?: Parameters<typeof VideoTexture.CreateFromBase64String>[3];
		invertY?: Parameters<typeof VideoTexture.CreateFromBase64String>[4];
		samplingMode?: Parameters<typeof VideoTexture.CreateFromBase64String>[5];
		format?: Parameters<typeof VideoTexture.CreateFromBase64String>[8];
		creationFlags?: Parameters<typeof VideoTexture.CreateFromBase64String>[9];
		children?: import('svelte').Snippet;
	}

	let {
		name = 'Layer',
		isBackground = true,
		color = undefined,
		data,
		noMipmapOrOptions = undefined,
		invertY = undefined,
		samplingMode = undefined,
		format = undefined,
		creationFlags = undefined,
		children
	}: Props = $props();

	export const layer = createReactiveContext(
		'layer',
		new Layer(name, null, $scene, isBackground, color),
	)
	run(() => {
		if (layer) {
			if ($layer.texture) {
				$layer.texture.dispose()
			}
			$layer.texture = VideoTexture.CreateFromBase64String(
				data,
				`${name}-Texture`,
				$scene,
				noMipmapOrOptions,
				invertY,
				samplingMode,
				() => dispatch('load', layer),
				() => dispatch('error', layer),
				format,
				creationFlags,
			)
		}
	});

	onDestroy(() => {
		$layer.dispose()

		dispatch('dispose', name)
	})
</script>

{#if $layer}
	{@render children?.()}
{/if}
