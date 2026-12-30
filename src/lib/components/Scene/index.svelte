<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import type { Engine } from '@babylonjs/core/Engines/engine.js'
	import { Color3, Color4 } from '@babylonjs/core/Maths/math.color'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { AmmoJSPlugin as AmmoJSPluginType } from '@babylonjs/core/Physics/Plugins/ammoJSPlugin'
	import type { CannonJSPlugin as CannonJSPluginType } from '@babylonjs/core/Physics/Plugins/cannonJSPlugin'
	import type { OimoJSPlugin as OimoJSPluginType } from '@babylonjs/core/Physics/Plugins/oimoJSPlugin'
	import { Scene, type SceneOptions } from '@babylonjs/core/scene.js'
	import { getContext, onMount } from 'svelte'
	import { get, type Writable } from 'svelte/store'

	
	

	const engine = getContext<Writable<Engine>>('engine')
	interface Props {
		// settings
		sceneOptions?: SceneOptions;
		clearColor?: Color4 | Color3;
		enablePointerLockOnClick?: boolean;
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
		children?: import('svelte').Snippet;
	}

	let {
		sceneOptions = undefined,
		clearColor = new Color4(0, 0, 0),
		enablePointerLockOnClick = false,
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

	run(() => {
		if ($scene) {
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

	let pointerDownHandlerSet = false
	run(() => {
		if ($scene && enablePointerLockOnClick && !pointerDownHandlerSet) {
			pointerDownHandlerSet = true
			$scene.onPointerDown = e => {
				if (e.button === 0) get(engine).enterPointerlock()
			}
		}
	});

	function renderFunction() {
		if ($scene.activeCamera) {
			$scene.render(updateCameras, ignoreAnimations)
		}
	}
	run(() => {
		if ($engine) {
			inactive ? $engine.stopRenderLoop(renderFunction) : $engine.runRenderLoop(renderFunction)
		}
	});
</script>

{#if $scene}
	{@render children?.()}
{/if}
