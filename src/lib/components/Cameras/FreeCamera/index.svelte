<script lang="ts">
	import { run } from 'svelte/legacy';

	import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera.js'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh.js'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy, onMount, setContext } from 'svelte'
	import { writable } from 'svelte/store'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const canvas = getContext<Writable<HTMLCanvasElement>>('canvas')

	interface Props {
		camera?: Writable<FreeCamera>;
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
		name = 'FreeCamera',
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
	camera = writable(
		new FreeCamera(name, position, $scene, setActiveOnSceneIfNoneActive),
	)
	setContext('camera', camera)

	onMount(() => { $camera.setTarget(target) })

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
