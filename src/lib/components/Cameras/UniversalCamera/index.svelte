<script lang="ts">
	import { run } from 'svelte/legacy';

	import { UniversalCamera } from '@babylonjs/core/Cameras/universalCamera.js'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector.js'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh.js'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy, onMount, setContext } from 'svelte'
	import { writable } from 'svelte/store'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const canvas = getContext<Writable<HTMLCanvasElement>>('canvas')

	const parent: Mesh = undefined
	interface Props {
		camera?: Writable<UniversalCamera>;
		name?: string;
		position?: any;
		target?: any;
		speed?: number;
		disableControl?: boolean;
		applyGravity?: boolean;
		checkCollisions?: boolean;
		ellipsoid?: Vector3;
		minZ?: number;
		angularSensibility?: number;
		setActiveOnSceneIfNoneActive?: boolean;
	}

	let {
		camera = $bindable(),
		name = 'UniversalCamera',
		position = Vector3.Zero(),
		target = Vector3.Zero(),
		speed = 0.75,
		disableControl = false,
		applyGravity = false,
		checkCollisions = false,
		ellipsoid = undefined,
		minZ = 0.45,
		angularSensibility = 3000,
		setActiveOnSceneIfNoneActive = true
	}: Props = $props();

	export const getFacingDirection = () =>
		Vector3.Normalize($camera.target.subtract($camera.position))
	camera = writable(new UniversalCamera(name, position, $scene))
	setContext('camera', camera)

	onMount(() => {
		try {
			if (!$scene.activeCamera) {
				$camera.attachControl($canvas, false)
			}
		} catch (error) {
			console.error(error)
		}
	})

	onDestroy(() => {
		$camera.dispose()
	})

	run(() => {
		if ($camera) {
			if (disableControl) {
				$camera.detachControl()
			} else {
				$camera.attachControl()
			}

			$camera.speed = speed
			$camera.applyGravity = applyGravity
			$camera.checkCollisions = checkCollisions
			$camera.ellipsoid = ellipsoid
			$camera.minZ = minZ
			$camera.angularSensibility = angularSensibility
			$camera.parent = parent
			$camera.setTarget(target)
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
