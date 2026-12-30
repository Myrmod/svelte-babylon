<!-- @component
  Creates a Plane to with a text placed on it using the StandardMaterial and the DynamicTexture.
  Only single line texts can be rendered though.
-->
<script lang="ts">
	import { run } from 'svelte/legacy';

	import StandardMaterial from '#lib/components/Materials/StandardMaterial/index.svelte'
	import Plane from '#lib/components/Objects/Plane/index.svelte'
	import TextTexture from '#lib/components/Textures/TextTexture/index.svelte'
	import { Engine } from '@babylonjs/core/Engines/engine.js'
	import { Texture } from '@babylonjs/core/Materials/Textures/texture.js'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder.js'


	
	
	interface Props {
		name?: string;
		text?: string;
		fontFamily?: string;
		planeOptions?: Parameters<typeof MeshBuilder.CreatePlane>[1];
		textureOptions?: Record<string, unknown>;
		generateMipMaps?: boolean;
		samplingMode?: any;
		format?: any;
		invertY?: boolean;
		sizeMultiplier?: number;
		fontSizeMultiplier?: number;
		textOffsetX?: number;
		textOffsetY?: number;
		position?: any;
		x?: number;
		y?: number;
		z?: number;
		rotation?: any;
		checkCollisions?: boolean;
		/**
	 * color string eg '#000000'
	 */
		color?: string;
		/**
	 * color string eg '#ffffff'
	 */
		backgroundColor?: string;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'TextPlane',
		text = 'svelte-babylon',
		fontFamily = 'Arial',
		planeOptions = undefined,
		textureOptions = {},
		generateMipMaps = false,
		samplingMode = Texture.TRILINEAR_SAMPLINGMODE,
		format = Engine.TEXTUREFORMAT_RGBA,
		invertY = false,
		sizeMultiplier = 60,
		fontSizeMultiplier = 1,
		textOffsetX = null,
		textOffsetY = null,
		position = Vector3.Zero(),
		x = undefined,
		y = undefined,
		z = undefined,
		rotation = Vector3.Zero(),
		checkCollisions = false,
		color = '#000000',
		backgroundColor = '#ffffff',
		children
	}: Props = $props();

	let dtWidth = $state((planeOptions?.width || 1) * sizeMultiplier)
	let dtHeight = $state((planeOptions?.height || 1) * sizeMultiplier)
	run(() => {
		dtWidth = (planeOptions?.width || 1) * sizeMultiplier
	});
	run(() => {
		dtHeight = (planeOptions?.height || 1) * sizeMultiplier
	});
</script>

<Plane {name} options={planeOptions} {position} {rotation} {x} {y} {z} {checkCollisions}>
	<StandardMaterial name={`${name}-Material`}>
		<TextTexture
			name={`${name}-Texture`}
			options={{
				width: dtWidth,
				height: dtHeight,
				...textureOptions,
			}}
			{generateMipMaps}
			{samplingMode}
			{format}
			{invertY}
			{text}
			{fontFamily}
			{textOffsetX}
			{textOffsetY}
			{color}
			{backgroundColor}
			{fontSizeMultiplier}
		/>
	</StandardMaterial>
	{@render children?.()}
</Plane>
