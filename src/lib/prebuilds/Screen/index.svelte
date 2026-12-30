<!--
  @component
  The Screen component allows you to create a flying static screen on which, via a separate camera, a part of the scene is being rendered. It is recommended to use this component after the main camera.
 -->
<script lang="ts">
	import { run } from 'svelte/legacy';

	import { ArcRotateCamera } from '@babylonjs/core/Cameras/arcRotateCamera.js'
	import type { Camera } from '@babylonjs/core/Cameras/camera'
	import type { Engine } from '@babylonjs/core/Engines/engine'
	import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial.js'
	import { RenderTargetTexture } from '@babylonjs/core/Materials/Textures/renderTargetTexture.js'
	import { Color3 } from '@babylonjs/core/Maths/math.color'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh.js'
	import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder.js'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const engine = getContext<Writable<Engine>>('engine')

	let monitor: Mesh = $state()
	const parent: Camera = $scene.activeCamera

	/**
	 * Camera for texture creation. We need one to create a texture from.
	 */
	let screenCamera: ArcRotateCamera = $state()
	run(() => {
		if (parent) {
			screenCamera = new ArcRotateCamera(
				'ScreenCamera',
				0,
				Math.PI / 4,
				10,
				Vector3.Zero(),
				$scene,
				false,
			)
		}
	});
	onDestroy(() => {
		screenCamera.dispose()
	})

	/**
	 * Texture that we want to apply to the material. It is generated using a camera.
	 */
	let screenTexture: RenderTargetTexture = $state()
	interface Props {
		size?: 
		| number
		| {
				width: number
				height: number
				layers?: number
		  }
		| {
				ratio: number
		  };
		generateMipMaps?: boolean;
		doNotChangeAspectRatio?: boolean;
	}

	let { size = {
		width: 1024,
		height: 1024,
	}, generateMipMaps = true, doNotChangeAspectRatio = true }: Props = $props();

	onMount(() => {
		screenTexture = new RenderTargetTexture(
			'ScreenTexture',
			size,
			$scene,
			generateMipMaps,
			doNotChangeAspectRatio,
		)
		$scene.customRenderTargets.push(screenTexture)
	})
	run(() => {
		if (screenTexture) {
			screenTexture.activeCamera = screenCamera
			screenTexture.renderList = $scene.meshes
		}
	});
	onDestroy(() => {
		screenTexture.dispose()
	})

	/**
	 * Material we want to apply to the plane. The materials texture is created using a camera.
	 */
	let screenMaterial: StandardMaterial = $state()

	onMount(() => {
		screenMaterial = new StandardMaterial('screenMaterial', $scene)
		screenMaterial.diffuseColor = new Color3(1, 1, 1)
		screenMaterial.diffuseTexture = screenTexture
		screenMaterial.specularColor = Color3.Black()
		screenMaterial.diffuseTexture.level = 1.2
		screenMaterial.emissiveColor = new Color3(1, 1, 1)
	})
	run(() => {
		if (screenMaterial && monitor) {
			monitor.material = screenMaterial
		}
	});

	onDestroy(() => {
		screenMaterial.dispose()
	})

	/**
	 * Plane which uses a material created by a camera texture to create a screen/monitor.
	 */
	onMount(() => {
		monitor = MeshBuilder.CreatePlane(
			'Monitor',
			{
				width: 0.5,
				height: 0.5,
			},
			$scene,
		)
	})
	onDestroy(() => {
		monitor.dispose()
	})

	run(() => {
		if (parent && monitor && $engine.getRenderingCanvas()) {
			monitor.position = new Vector3(
				$engine.getRenderingCanvas().clientWidth / 2000,
				$engine.getRenderingCanvas().clientHeight / 2000,
				1.5,
			)
			monitor.parent = parent
		}
	});
</script>
