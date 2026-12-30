<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight.js'
	import { Color3 } from '@babylonjs/core/Maths/math.color'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')

	// export let excludeWithLayerMask = undefined
	
	// export let intensityMode = undefined
	// export let radius = undefined
	
	interface Props {
		name?: string;
		diffuse?: Color3;
		specular?: Color3;
		direction?: any;
		groundColor?: any;
		// export let falloffType: Light = undefined
		intensity?: number;
		// export let range = 100
		shadowEnabled?: boolean;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'HemisphericLight',
		diffuse = Color3.White(),
		specular = Color3.White(),
		direction = Vector3.Zero(),
		groundColor = Color3.Black(),
		intensity = 1,
		shadowEnabled = false,
		children
	}: Props = $props();
	export const light = createReactiveContext('light', new HemisphericLight(name, direction, $scene))

	onDestroy(() => {
		$light.dispose()
	})

	run(() => {
		if ($light) {
			$light.diffuse = diffuse
			$light.specular = specular
			$light.groundColor = groundColor

			// $light.excludeWithLayerMask = excludeWithLayerMask
			// $light.falloffType = falloffType
			$light.intensity = intensity
			// $light.intensityMode = intensityMode
			// $light.radius = radius
			// $light.range = range
			$light.shadowEnabled = shadowEnabled
		}
	});
</script>

{@render children?.()}
