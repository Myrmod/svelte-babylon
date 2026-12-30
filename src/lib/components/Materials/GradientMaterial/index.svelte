<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import type { MultiMaterial } from '@babylonjs/core/Materials/multiMaterial.js'
	import { Color3 } from '@babylonjs/core/Maths/math.color'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh'
	import type { Scene } from '@babylonjs/core/scene'
	import { GradientMaterial } from '@babylonjs/materials/gradient/gradientMaterial.js'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')

	const parent = getContext<Writable<Mesh>>('object')

	interface Props {
		name?: string;
		separateCullingPass?: boolean;
		backfaceCulling?: boolean;
		topColor?: any;
		topColorAlpha?: number;
		bottomColor?: any;
		bottomColorAlpha?: number;
		offset?: number;
		smoothness?: number;
		disableLighting?: boolean;
		disableColorWrite?: boolean;
		disableDepthWrite?: boolean;
		multiMaterial?: any;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'GradientMaterial',
		separateCullingPass = false,
		backfaceCulling = false,
		topColor = Color3.Black(),
		topColorAlpha = 1,
		bottomColor = Color3.White(),
		bottomColorAlpha = 1,
		offset = 0.5,
		smoothness = 1,
		disableLighting = false,
		disableColorWrite = false,
		disableDepthWrite = false,
		multiMaterial = getContext<Writable<MultiMaterial>>('MultiMaterial'),
		children
	}: Props = $props();

	export const material = createReactiveContext('material', new GradientMaterial(name, $scene))

	onMount(() => {
		try {
			if ($multiMaterial) {
				$multiMaterial.subMaterials = [...$multiMaterial.subMaterials, $material]

				return
			}

			$parent.material = $material
		} catch (error) {
			console.error(error)
		}
	})

	onDestroy(() => {
		$material.dispose()
		$parent.material = null
	})

	run(() => {
		if ($material) {
			$material.separateCullingPass = separateCullingPass
			$material.backFaceCulling = backfaceCulling
			$material.topColor = topColor
			$material.topColorAlpha = topColorAlpha
			$material.bottomColor = bottomColor
			$material.bottomColorAlpha = bottomColorAlpha
			$material.offset = offset
			$material.smoothness = smoothness
			$material.disableLighting = disableLighting
			$material.disableColorWrite = disableColorWrite
			$material.disableDepthWrite = disableDepthWrite
		}
	});
</script>

{@render children?.()}
