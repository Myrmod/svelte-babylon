<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { Mesh } from '@babylonjs/core'
	import { TargetCamera } from '@babylonjs/core/Cameras/targetCamera.js'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import { Viewport } from '@babylonjs/core/Maths/math.viewport'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy, setContext } from 'svelte'
	import { writable, type Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const canvas = getContext<Writable<HTMLCanvasElement>>('canvas')

	const parent = getContext<Writable<Mesh>>('object')
	interface Props {
		camera?: Writable<TargetCamera>;
		name?: string;
		position?: any;
		setActiveOnSceneIfNoneActive?: boolean;
		minZ?: number;
		viewport?: Viewport;
		disableControl?: boolean;
		target?: any;
	}

	let {
		camera = $bindable(),
		name = 'TargetCamera',
		position = Vector3.Zero(),
		setActiveOnSceneIfNoneActive = true,
		minZ = 0.45,
		viewport = new Viewport(0, 0, 1, 0.5),
		disableControl = false,
		target = Vector3.Zero()
	}: Props = $props();

	export const getFacingDirection = () =>
		Vector3.Normalize($camera.target.subtract($camera.position))
	camera = writable(
		new TargetCamera(name, position, $scene, setActiveOnSceneIfNoneActive),
	)
	setContext('camera', camera)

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

			$camera.minZ = minZ
			$camera.parent = $parent
			$camera.viewport = viewport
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
