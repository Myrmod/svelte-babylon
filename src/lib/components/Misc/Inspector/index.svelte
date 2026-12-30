<!-- @component
allows you to create a debug layer on top of your scene
 -->
<script lang="ts">
	import { run } from 'svelte/legacy';

	import { Scene, type IInspectorOptions } from '@babylonjs/core'
	import '@babylonjs/core/Debug/debugLayer.js'
	import '@babylonjs/core/Meshes/instancedMesh.js'
	import { getContext, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	if (!($scene instanceof Scene)) {
		throw new Error('Inspector requires a parent of Scene')
	}


	let initialized = $state(false)
	onMount(async () => {
		await import('@babylonjs/inspector')
		initialized = true
	})

	interface Props {
		options?: IInspectorOptions;
		inactive?: boolean;
	}

	let { options = {
		embedMode: true,
	}, inactive = false }: Props = $props();

	run(() => {
		if (!inactive && $scene && initialized) {
			$scene.debugLayer.show(options)
		}
	});
</script>
