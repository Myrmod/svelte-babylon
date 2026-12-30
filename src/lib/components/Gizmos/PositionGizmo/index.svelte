<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { GizmoManager } from '@babylonjs/core/Gizmos/gizmoManager.js'
	import { PositionGizmo } from '@babylonjs/core/Gizmos/positionGizmo.js'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh'
	import type { UtilityLayerRenderer } from '@babylonjs/core/Rendering/utilityLayerRenderer'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const parent = getContext<Writable<Mesh>>('object')

	interface Props {
		gizmoLayer?: UtilityLayerRenderer;
		thickness?: number;
		positionGizmoEnabled?: boolean;
		rotationGizmoEnabled?: boolean;
		usePointerToAttachGizmos?: boolean;
		scaleRatio?: number;
	}

	let {
		gizmoLayer = undefined,
		thickness = undefined,
		positionGizmoEnabled = true,
		rotationGizmoEnabled = true,
		usePointerToAttachGizmos = false,
		scaleRatio = 1
	}: Props = $props();
	export const gizmoManager = $state(new GizmoManager($scene))

	export const gizmo = createReactiveContext(
		'PositionGizmo',
		new PositionGizmo(gizmoLayer, thickness, gizmoManager),
	)

	onDestroy(() => {
		gizmoManager.dispose()
		$gizmo.dispose()
	})

	run(() => {
		if ($gizmo && $scene.activeCamera && $parent) {
			try {
				gizmoManager.attachToMesh($parent)
				$gizmo.scaleRatio = scaleRatio
				gizmoManager.positionGizmoEnabled = positionGizmoEnabled
				gizmoManager.rotationGizmoEnabled = rotationGizmoEnabled
				gizmoManager.usePointerToAttachGizmos = usePointerToAttachGizmos
			} catch (error) {
				console.warn(error)
			}
		}
	});
</script>
