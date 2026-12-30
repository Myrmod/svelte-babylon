<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import type { Node } from '@babylonjs/core'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import { TransformNode } from '@babylonjs/core/Meshes/transformNode.js'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')



	interface Props {
		name?: string;
		parent?: any;
		isPure?: boolean;
		object?: any;
		position?: any;
		x?: number;
		y?: number;
		z?: number;
		rotation?: any;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'TransformNode',
		parent = getContext<Writable<Node>>('object'),
		isPure = undefined,
		object = $bindable(),
		position = Vector3.Zero(),
		x = undefined,
		y = undefined,
		z = undefined,
		rotation = Vector3.Zero(),
		children
	}: Props = $props();

	object ??= createReactiveContext('object', new TransformNode(name, $scene, isPure))

	onDestroy(() => {
		$object.dispose()
	})

	run(() => {
		if ($object) {
			$object.position.x = x || position.x
			$object.position.y = y || position.y
			$object.position.z = z || position.z
			$object.rotation = rotation
		}
	});

	run(() => {
		if ($parent) {
			$object.parent = $parent
		}
	});
</script>

{@render children?.()}
