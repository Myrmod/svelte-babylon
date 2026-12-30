<!-- @component
An implementation of https://doc.babylonjs.com/divingDeeper/webXR/webXRExperienceHelpers
 -->
<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import type {
		AbstractMesh,
		WebXRDefaultExperience,
		WebXRDefaultExperienceOptions,
	} from '@babylonjs/core'
	import type { Engine } from '@babylonjs/core/Engines/engine.js'
	import { Color3, Color4 } from '@babylonjs/core/Maths/math.color'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { AmmoJSPlugin as AmmoJSPluginType } from '@babylonjs/core/Physics/Plugins/ammoJSPlugin'
	import type { CannonJSPlugin as CannonJSPluginType } from '@babylonjs/core/Physics/Plugins/cannonJSPlugin'
	import type { OimoJSPlugin as OimoJSPluginType } from '@babylonjs/core/Physics/Plugins/oimoJSPlugin'
	import { Scene, type SceneOptions } from '@babylonjs/core/scene.js'
	import { getContext, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	
	

	const engine = getContext<Writable<Engine>>('engine')

	interface Props {
		// settings
		sceneOptions?: SceneOptions;
		clearColor?: Color4 | Color3;
		gravity?: any;
		collisionsEnabled?: boolean;
		physicsEnabled?: boolean;
		autoClear?: boolean;
		inactive?: boolean;
		updateCameras?: boolean;
		ignoreAnimations?: boolean;
		physicsPlugin?: AmmoJSPluginType | CannonJSPluginType | OimoJSPluginType;
		/**
	 * since we're using es6 modules we have to deal with side effects. The property "animationsEnabled" is usually required if you want to use animations in your scene. Some components are able to catch the potential error though.
	 */
		animationsEnabled?: boolean;
		scene?: Writable<Scene>;
		xrHelper?: any;
		options?: WebXRDefaultExperienceOptions;
		// handle floor meshes
		floorMeshes?: Array<AbstractMesh>;
		// handle blocker meshes
		blockerMeshes?: Array<AbstractMesh>;
		// handle snap points
		snapPoints?: Array<Vector3>;
		children?: import('svelte').Snippet;
	}

	let {
		sceneOptions = undefined,
		clearColor = new Color4(0, 0, 0),
		gravity = new Vector3(0, -9.81, 0),
		collisionsEnabled = false,
		physicsEnabled = false,
		autoClear = true,
		inactive = false,
		updateCameras = true,
		ignoreAnimations = false,
		physicsPlugin = $bindable(undefined),
		animationsEnabled = false,
		scene = $bindable(),
		xrHelper = createReactiveContext<WebXRDefaultExperience>('xrHelper', undefined),
		options = undefined,
		floorMeshes = undefined,
		blockerMeshes = undefined,
		snapPoints = undefined,
		children
	}: Props = $props();

	scene ??= createReactiveContext('scene', new Scene($engine, sceneOptions))
	$scene.onBeforeRenderObservable.add((_scene, event) => {
		if (!$scene.activeCamera) {
			event.skipNextObservers = true
		}
	})
	$scene.physicsEnabled = false

	onMount(async () => {
		try {
			// polyfill
			await new Promise<void>(resolve => {
				if (navigator.xr) {
					return resolve()
				}
				if ((window as any).WebXRPolyfill) {
					new (window as any).WebXRPolyfill()
					return resolve()
				} else {
					const url = 'https://cdn.jsdelivr.net/npm/webxr-polyfill@latest/build/webxr-polyfill.js'
					const s = document.createElement('script')
					s.src = url
					document.head.appendChild(s)
					s.onload = () => {
						new (window as any).WebXRPolyfill()
						resolve()
					}
				}
			})

			await import('@babylonjs/core/Materials/Node/Blocks')
			await import('@babylonjs/core/Helpers/sceneHelpers.js')

			$xrHelper = await $scene.createDefaultXRExperienceAsync(options)

			if ($xrHelper.baseExperience) {
				await import('@babylonjs/loaders/glTF')
			}

			if (animationsEnabled) {
				await import('@babylonjs/core/Animations/animatable')
			}
			if (collisionsEnabled) {
				await import('@babylonjs/core/Collisions/collisionCoordinator')
			}
			if (physicsEnabled && !physicsPlugin) {
				const { CannonJSPlugin } = await import('@babylonjs/core/Physics/Plugins/cannonJSPlugin')
				physicsPlugin = new CannonJSPlugin(true, 10, await import('cannon'))
			}
		} catch (error) {
			console.error(error)
		}
	})

	
	export const activeFloorMeshes: Array<AbstractMesh> = []
	let floorMeshesToRemove: Array<AbstractMesh> = $state([])

	
	export const activeBlockerMeshes: Array<AbstractMesh> = []
	let blockerMeshesToRemove: Array<AbstractMesh> = $state([])

	
	export const activeSnapPoints: Array<Vector3> = []
	let snapPointsToRemove: Array<Vector3> = $state([])


	run(() => {
		if ($xrHelper?.baseExperience) {
			floorMeshes?.forEach(floorMesh => {
				if (activeFloorMeshes.includes(floorMesh)) {
					return
				}
				activeFloorMeshes.push(floorMesh)
				$xrHelper.teleportation.addFloorMesh(floorMesh)
			})
			floorMeshesToRemove = activeFloorMeshes.filter(
				activeFloorMesh => !floorMeshes?.includes(activeFloorMesh),
			)
		}
	});
	run(() => {
		if ($xrHelper?.baseExperience && floorMeshesToRemove.length) {
			floorMeshesToRemove.forEach(floorMesh => $xrHelper.teleportation.removeFloorMesh(floorMesh))
			floorMeshesToRemove = []
		}
	});
	run(() => {
		if ($xrHelper?.baseExperience) {
			blockerMeshes?.forEach(blockerMesh => {
				if (activeBlockerMeshes.includes(blockerMesh)) {
					return
				}
				activeBlockerMeshes.push(blockerMesh)
				$xrHelper.teleportation.addBlockerMesh(blockerMesh)
			})
			blockerMeshesToRemove = activeBlockerMeshes.filter(
				activeBlockerMesh => !blockerMeshes?.includes(activeBlockerMesh),
			)
		}
	});
	run(() => {
		if ($xrHelper?.baseExperience && blockerMeshesToRemove.length) {
			blockerMeshesToRemove.forEach(blockerMesh =>
				$xrHelper.teleportation.removeBlockerMesh(blockerMesh),
			)
			blockerMeshesToRemove = []
		}
	});
	run(() => {
		if ($xrHelper?.baseExperience) {
			snapPoints?.forEach(snapPoint => {
				if (activeSnapPoints.includes(snapPoint)) {
					return
				}
				activeSnapPoints.push(snapPoint)
				$xrHelper.teleportation.addSnapPoint(snapPoint)
			})
			snapPointsToRemove = activeSnapPoints.filter(
				activeBlockerMesh => !snapPoints?.includes(activeBlockerMesh),
			)
		}
	});
	run(() => {
		if ($xrHelper?.baseExperience && snapPointsToRemove.length) {
			snapPointsToRemove.forEach(snapPoint => $xrHelper.teleportation.removeSnapPoint(snapPoint))
			snapPointsToRemove = []
		}
	});
	// general stuff
	run(() => {
		if ($scene && $scene.cameras.length) {
			$scene.clearColor =
				clearColor instanceof Color3
					? new Color4(clearColor.r, clearColor.g, clearColor.b, 1)
					: clearColor
			$scene.gravity = gravity
			$scene.collisionsEnabled = collisionsEnabled
			$scene.autoClear = autoClear

			if (gravity && physicsPlugin && physicsEnabled) {
				$scene.enablePhysics($scene.gravity, physicsPlugin)
				$scene.physicsEnabled = true
			}
		}
	});
	let renderFunction = $derived(() => {
		if ($scene.activeCamera) {
			$scene.render(updateCameras, ignoreAnimations)
		}
	})
	run(() => {
		if ($engine) {
			inactive ? $engine.stopRenderLoop(renderFunction) : $engine.runRenderLoop(renderFunction)
		}
	});
</script>

{#if $scene}
	{@render children?.()}
{/if}
