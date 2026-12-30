<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { GizmoManager } from '@babylonjs/core/Gizmos/gizmoManager.js'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh.js'
	import type { UtilityLayerRenderer } from '@babylonjs/core/Rendering/utilityLayerRenderer'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const parent = getContext<Writable<Mesh>>('object')

	interface Props {
		thickness?: number;
		utilityLayer?: UtilityLayerRenderer;
		keepDepthUtilityLayer?: UtilityLayerRenderer;
		positionGizmoEnabled?: boolean;
		rotationGizmoEnabled?: boolean;
		scaleGizmoEnabled?: boolean;
		boundingBoxGizmoEnabled?: boolean;
		usePointerToAttachGizmos?: boolean;
	}

	let {
		thickness = undefined,
		utilityLayer = undefined,
		keepDepthUtilityLayer = undefined,
		positionGizmoEnabled = true,
		rotationGizmoEnabled = true,
		scaleGizmoEnabled = true,
		boundingBoxGizmoEnabled = true,
		usePointerToAttachGizmos = false
	}: Props = $props();

	export const gizmo = createReactiveContext(
		'gizmo',
		new GizmoManager($scene, thickness, utilityLayer, keepDepthUtilityLayer),
	)

	onMount(() => {
		try {
			if (!parent) {
				console.error('no parent object found')

				return
			}

			$gizmo.attachToMesh($parent)
		} catch (error) {
			console.error(error)
		}
	})

	onDestroy(() => {
		$gizmo.dispose()
	})

	run(() => {
		if ($gizmo) {
			$gizmo.positionGizmoEnabled = positionGizmoEnabled
			$gizmo.rotationGizmoEnabled = rotationGizmoEnabled
			$gizmo.scaleGizmoEnabled = scaleGizmoEnabled
			$gizmo.boundingBoxGizmoEnabled = boundingBoxGizmoEnabled
			$gizmo.usePointerToAttachGizmos = usePointerToAttachGizmos
		}
	});
</script>
