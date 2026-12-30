<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import type { MultiMaterial } from '@babylonjs/core/Materials/multiMaterial.js'
	import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial.js'
	import type { Color3 } from '@babylonjs/core/Maths/math.color'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')

	interface Props {
		name?: string;
		ambientColor?: Color3;
		emissiveColor?: Color3;
		diffuseColor?: Color3;
		specularColor?: Color3;
		roughness?: number;
		separateCullingPass?: boolean;
		invertNormalMapX?: boolean;
		invertNormalMapY?: boolean;
		invertRefractionY?: boolean;
		backfaceCulling?: boolean;
		disableLighting?: boolean;
		disableColorWrite?: boolean;
		disableDepthWrite?: boolean;
		alpha?: number;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'StandardMaterial',
		ambientColor = undefined,
		emissiveColor = undefined,
		diffuseColor = undefined,
		specularColor = undefined,
		roughness = 1,
		separateCullingPass = false,
		invertNormalMapX = false,
		invertNormalMapY = false,
		invertRefractionY = false,
		backfaceCulling = false,
		disableLighting = false,
		disableColorWrite = false,
		disableDepthWrite = false,
		alpha = undefined,
		children
	}: Props = $props();

	export const material = createReactiveContext('material', new StandardMaterial(name, $scene))

	const parent = getContext<Writable<Mesh>>('object')
	const multiMaterial = getContext<Writable<MultiMaterial>>('MultiMaterial')

	onMount(() => {
		try {
			if ($multiMaterial) {
				$multiMaterial.subMaterials = [...$multiMaterial.subMaterials, $material]

				return
			}
		} catch (error) {
			console.error(error)
		}
	})

	onMount(() => {
		if (!$multiMaterial && $parent) {
			$parent.material = $material
		}
	})

	onDestroy(() => {
		$material.dispose()
	})

	run(() => {
		if ($material) {
			$material.roughness = roughness
			$material.separateCullingPass = separateCullingPass
			$material.invertNormalMapX = invertNormalMapX
			$material.invertNormalMapY = invertNormalMapY
			$material.invertRefractionY = invertRefractionY
			$material.backFaceCulling = backfaceCulling
			$material.disableLighting = disableLighting
			$material.disableColorWrite = disableColorWrite
			$material.disableDepthWrite = disableDepthWrite
			if (alpha) $material.alpha = alpha
			if (specularColor) $material.specularColor = specularColor
			if (ambientColor) $material.ambientColor = ambientColor
			if (diffuseColor) $material.diffuseColor = diffuseColor
			if (emissiveColor) $material.emissiveColor = emissiveColor
		}
	});
</script>

{@render children?.()}
