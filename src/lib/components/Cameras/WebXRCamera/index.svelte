<script lang="ts">
	import { run } from 'svelte/legacy';

	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh.js'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { WebXRCamera } from '@babylonjs/core/XR/webXRCamera.js'
	import type { WebXRSessionManager } from '@babylonjs/core/XR/webXRSessionManager'
	import { getContext, onDestroy, setContext } from 'svelte'
	import { writable } from 'svelte/store'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const sessionManager = getContext<Writable<WebXRSessionManager>>('WebXRSessionManager')
	const canvas = getContext<Writable<HTMLCanvasElement>>('canvas')

	interface Props {
		camera?: Writable<WebXRCamera>;
		name?: string;
		position?: any;
		target?: any;
		setActiveOnSceneIfNoneActive?: boolean;
		speed?: number;
		disableControl?: boolean;
		applyGravity?: boolean;
		checkCollisions?: boolean;
		ellipsoid?: Vector3;
		minZ?: number;
		angularSensibility?: number;
	}

	let {
		camera = $bindable(),
		name = 'WebXRCamera',
		position = Vector3.Zero(),
		target = Vector3.Zero(),
		setActiveOnSceneIfNoneActive = true,
		speed = 0.75,
		disableControl = false,
		applyGravity = false,
		checkCollisions = false,
		ellipsoid = undefined,
		minZ = 0.45,
		angularSensibility = 3000
	}: Props = $props();
	const parent: Mesh = undefined

	export const getFacingDirection = () =>
		Vector3.Normalize($camera.target.subtract($camera.position))
	camera = writable(new WebXRCamera(name, $scene, $sessionManager))
	setContext('camera', camera)

	onDestroy(() => {
		$camera.dispose()
	})

	run(() => {
		if ($camera) {
			$camera.speed = speed

			if (disableControl) {
				$camera.detachControl()
			} else {
				$camera.attachControl()
			}

			$camera.applyGravity = applyGravity
			$camera.checkCollisions = checkCollisions
			$camera.ellipsoid = ellipsoid
			$camera.minZ = minZ
			$camera.angularSensibility = angularSensibility
			$camera.parent = parent
			$camera.target = target
			$camera.position = position
		}
	});

	run(() => {
		if ($camera === $scene.activeCamera) {
			$camera.attachControl($canvas, false)
		}
	});

	if (setActiveOnSceneIfNoneActive) {
		$scene.activeCamera = $camera
	}
</script>
