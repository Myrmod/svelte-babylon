<!-- @component
The TextTexture can be used to write text on an object.
It is used in the TextPlane component.
-->
<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { Engine } from '@babylonjs/core/Engines/engine.js'
	import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial.js'
	import { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture.js'
	import { Texture } from '@babylonjs/core/Materials/Textures/texture.js'
	import type { Scene } from '@babylonjs/core/scene'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const parent = getContext<Writable<StandardMaterial>>('material')

	if (!($parent instanceof StandardMaterial)) {
		throw new Error('StandardTexture requires a parent of StandardMaterial')
	}

	
	
	interface Props {
		name?: string;
		options?: {
		width: number
		height?: number
	};
		generateMipMaps?: boolean;
		samplingMode?: any;
		format?: any;
		invertY?: boolean;
		text?: string;
		fontFamily?: string;
		textOffsetX?: number;
		textOffsetY?: number;
		/**
	 * color string eg '#000000'
	 */
		color?: string;
		/**
	 * color string eg '#ffffff'
	 */
		backgroundColor?: string;
		fontSizeMultiplier?: number;
		textureTarget?: 
		| 'ambientTexture'
		| 'bumpTexture'
		| 'diffuseTexture'
		| 'emissiveTexture'
		| 'lightmapTexture'
		| 'opacityTexture'
		| 'reflectionTexture'
		| 'refractionTexture'
		| 'specularTexture';
		children?: import('svelte').Snippet;
	}

	let {
		name = 'DynamicTexture',
		options = {
		width: 1,
	},
		generateMipMaps = false,
		samplingMode = Texture.TRILINEAR_SAMPLINGMODE,
		format = Engine.TEXTUREFORMAT_RGBA,
		invertY = false,
		text = 'No Text',
		fontFamily = 'Arial',
		textOffsetX = null,
		textOffsetY = null,
		color = '#000000',
		backgroundColor = '#ffffff',
		fontSizeMultiplier = 1,
		textureTarget = 'diffuseTexture',
		children
	}: Props = $props();

	export const texture = createReactiveContext(
		'texture',
		new DynamicTexture(
			`${name}-Texture`,
			options as { width: number; height: number },
			$scene,
			generateMipMaps,
			samplingMode,
			format,
			invertY,
		),
	)

	onMount(() => {
		$parent[textureTarget] = $texture
	})

	onDestroy(() => {
		$parent[textureTarget] = null
		$texture.dispose()
	})

	// draws the text
	let invalidated = $state(true)
	run(() => {
		if (invalidated && $parent[textureTarget]) {
			const dtContext = $texture.getContext()
			const size = 12
			dtContext.font = `${size}px ${fontFamily}`
			const textWidth = dtContext.measureText(text).width
			const ratio = textWidth / size
			const fontSize = Math.floor(options.width / (ratio * fontSizeMultiplier))
			const font = `${fontSize}px ${fontFamily}`

			$texture.drawText(text, textOffsetX, textOffsetY, font, color, backgroundColor, true)
			invalidated = false
		}
	});
</script>

{@render children?.()}
