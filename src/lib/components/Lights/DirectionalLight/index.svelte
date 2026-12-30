<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight.js'
	import { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator.js'
	import { Color3 } from '@babylonjs/core/Maths/math.color'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh.js'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')


	

	
	
	
	interface Props {
		name?: string;
		direction?: any;
		intensity?: number;
		diffuse?: Color3;
		specular?: Color3;
		position?: any;
		x?: number;
		y?: number;
		z?: number;
		shadowMaxZ?: any;
		shadowMinZ?: any;
		// shadow
		castShadowOf?: Array<Mesh | AbstractMesh>;
		/**
	 * @link https://doc.babylonjs.com/divingDeeper/lights/shadows#exponential-shadow-map
	 */
		useExponentialShadowMap?: boolean;
		/**
	 * @link https://doc.babylonjs.com/divingDeeper/lights/shadows#poisson-sampling
	 */
		usePoissonSampling?: boolean;
		/**
	 * @link https://doc.babylonjs.com/divingDeeper/lights/shadows#blur-exponential-shadow-map
	 */
		useBlurExponentialShadowMap?: boolean;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'DirectionalLight',
		direction = Vector3.Zero(),
		intensity = 1,
		diffuse = Color3.White(),
		specular = Color3.White(),
		position = Vector3.Zero(),
		x = undefined,
		y = undefined,
		z = undefined,
		shadowMaxZ = undefined,
		shadowMinZ = undefined,
		castShadowOf = undefined,
		useExponentialShadowMap = false,
		usePoissonSampling = false,
		useBlurExponentialShadowMap = false,
		children
	}: Props = $props();

	export const light = createReactiveContext('light', new DirectionalLight(name, direction, $scene))

	onDestroy(() => {
		$light.dispose()

		if (shadowGenerator) {
			shadowGenerator.dispose()
		}
	})


	let shadowGenerator: ShadowGenerator

	async function initShadows(meshes: Array<Mesh | AbstractMesh>) {
		try {
			if (!meshes?.length) return
			await import('@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent')

			if (!shadowGenerator) {
				shadowGenerator = new ShadowGenerator(1024, $light)
			}
			if (shadowGenerator) {
				castShadowOf
					.filter(i => i)
					.forEach(mesh => {
						shadowGenerator?.addShadowCaster(mesh)
					})

				shadowGenerator.useExponentialShadowMap = useExponentialShadowMap
				shadowGenerator.usePoissonSampling = usePoissonSampling
				shadowGenerator.useBlurExponentialShadowMap = useBlurExponentialShadowMap
			}
		} catch (error) {
			console.error(error)
		}
	}
	run(() => {
		if ($light) {
			$light.shadowEnabled = !!castShadowOf?.length
			$light.intensity = intensity
			$light.diffuse = diffuse
			$light.specular = specular
			$light.position.x = x || position.x
			$light.position.y = y || position.y
			$light.position.z = z || position.z
			$light.shadowMaxZ = shadowMaxZ
			$light.shadowMinZ = shadowMinZ
		}
	});
	run(() => {
		initShadows(castShadowOf)
	});
</script>

{@render children?.()}
