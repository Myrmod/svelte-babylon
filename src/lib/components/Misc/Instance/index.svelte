<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { InstancedMesh, Mesh } from '@babylonjs/core'
	import '@babylonjs/core/Meshes/instancedMesh.js'
	import { BROWSER } from 'esm-env'
	import { getContext } from 'svelte'
	import type { Writable } from 'svelte/store'

	const object = getContext<Writable<Mesh>>('object')
	interface Props {
		number?: number;
		onCreated?: (instance: InstancedMesh, index: number) => void;
		instances?: Array<InstancedMesh>;
	}

	let { number = 1, onCreated = undefined, instances = $bindable([]) }: Props = $props();

	run(() => {
		if ($object && number && BROWSER) {
			for (let i = 0; i < number; i++) {
				instances[i] = $object.createInstance(`${$object.name}-${i}`)
				onCreated(instances[i], i)
			}
		}
	});
</script>
