<script lang="ts">
	import { run } from 'svelte/legacy';

	import { PhotoDome } from '@babylonjs/core/Helpers/photoDome.js'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh.js'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { createEventDispatcher, getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const dispatch = createEventDispatcher()

	const scene = getContext<Writable<Scene>>('scene')



	interface Props {
		name?: string;
		options?: any;
		position?: any;
		x?: number;
		y?: number;
		z?: number;
		rotation?: any;
		url: string | string[] | HTMLVideoElement;
		object?: any;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'PhotoDome',
		options = {} as {
		resolution?: number
		clickToPlay?: boolean
		autoPlay?: boolean
		loop?: boolean
		size?: number
		poster?: string
		faceForward?: boolean
		useDirectMapping?: boolean
		halfDomeMode?: boolean
		crossEyeMode?: boolean
		generateMipMaps?: boolean
		mesh?: Mesh
	},
		position = Vector3.Zero(),
		x = undefined,
		y = undefined,
		z = undefined,
		rotation = Vector3.Zero(),
		url,
		object = $bindable(new PhotoDome(name, url, options, $scene, (message, exception) => {
		dispatch('error', { message, exception })
	})),
		children
	}: Props = $props();

	onMount(() => {
		try {
		} catch (error) {
			console.error(error)
		}
	})

	onDestroy(() => {
		object.dispose()
	})

	run(() => {
		if (object) {
			object.rotation = rotation
			object.position.x = x || position.x
			object.position.y = y || position.y
			object.position.z = z || position.z
			object.rotation = rotation
		}
	});
</script>

{@render children?.()}
