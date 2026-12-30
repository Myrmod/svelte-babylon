<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { GizmoManager } from '@babylonjs/core/Gizmos/gizmoManager.js'
	import { LightGizmo } from '@babylonjs/core/Gizmos/lightGizmo.js'
	import type { Light } from '@babylonjs/core/Lights/light'
	import type { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh'
	import type { UtilityLayerRenderer } from '@babylonjs/core/Rendering/utilityLayerRenderer'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const parent = getContext<Writable<Light>>('light')


	const gizmoManager = $state(new GizmoManager($scene))
	interface Props {
		scaleRatio?: number;
		gizmoLayer?: UtilityLayerRenderer;
		gizmo?: any;
		positionGizmoEnabled?: boolean;
		rotationGizmoEnabled?: boolean;
		usePointerToAttachGizmos?: boolean;
	}

	let {
		scaleRatio = 1,
		gizmoLayer = undefined,
		gizmo = createReactiveContext('gizmo', new LightGizmo(gizmoLayer)),
		positionGizmoEnabled = true,
		rotationGizmoEnabled = true,
		usePointerToAttachGizmos = false
	}: Props = $props();

	onDestroy(() => {
		gizmoManager.dispose()
		$gizmo.dispose()
	})

	run(() => {
		if ($gizmo && $scene.activeCamera && $parent) {
			try {
				gizmoManager.attachToMesh($parent as unknown as AbstractMesh)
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
