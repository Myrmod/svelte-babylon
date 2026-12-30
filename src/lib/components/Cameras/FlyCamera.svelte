<script lang="ts">
	import { run } from 'svelte/legacy';

	import { FlyCamera } from '@babylonjs/core/Cameras/flyCamera.js'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy, onMount, setContext } from 'svelte'
	import { writable, type Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')

	interface Props {
		camera?: Writable<FlyCamera>;
		name?: string;
		position?: any;
		target?: any;
		setActiveOnSceneIfNoneActive?: boolean;
		speed?: number;
		disableControl?: boolean;
	}

	let {
		camera = $bindable(),
		name = 'FlyCamera',
		position = Vector3.Zero(),
		target = Vector3.Zero(),
		setActiveOnSceneIfNoneActive = true,
		speed = 1,
		disableControl = false
	}: Props = $props();
	export const getFacingDirection = () =>
		Vector3.Normalize($camera.target.subtract($camera.position))
	camera = writable(
		new FlyCamera(name, position, $scene, setActiveOnSceneIfNoneActive),
	)
	setContext('camera', camera)

	onMount(() => {
		try {
			if (!$scene.activeCamera) {
				$camera.attachControl(false)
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
			$camera.setTarget(target)
		}
	});

	run(() => {
		if ($camera === $scene.activeCamera) {
			$camera.attachControl(false)
		}
	});

	if (setActiveOnSceneIfNoneActive) {
		$scene.activeCamera = $camera
	}
</script>
