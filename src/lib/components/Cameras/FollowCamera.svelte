<script lang="ts">
	import { run } from 'svelte/legacy';

	import { FollowCamera } from '@babylonjs/core/Cameras/followCamera.js'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh.js'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy, onMount, setContext } from 'svelte'
	import { writable, type Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const parent = getContext<Writable<AbstractMesh>>('object')

	if (!($parent instanceof AbstractMesh)) {
		throw new Error('FollowCamera requires a parent of AbstractMesh')
	}

	interface Props {
		camera?: Writable<FollowCamera>;
		name?: string;
		position?: any;
		speed?: number;
		setActiveOnSceneIfNoneActive?: boolean;
		disableControl?: boolean;
	}

	let {
		camera = $bindable(),
		name = 'FollowCamera',
		position = Vector3.Zero(),
		speed = 1,
		setActiveOnSceneIfNoneActive = true,
		disableControl = false
	}: Props = $props();
	export const getFacingDirection = () =>
		Vector3.Normalize($camera.target.subtract($camera.position))
	camera = writable(new FollowCamera(name, position, $scene, $parent))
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
