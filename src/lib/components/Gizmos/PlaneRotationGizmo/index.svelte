<script lang="ts">
	import { PlaneRotationGizmo } from '@babylonjs/core/Gizmos/planeRotationGizmo.js'
	import type { RotationGizmo } from '@babylonjs/core/Gizmos/rotationGizmo.js'
	import type { Color3 } from '@babylonjs/core/Maths/math.color'
	import type { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { UtilityLayerRenderer } from '@babylonjs/core/Rendering/utilityLayerRenderer'
	import { getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'

	const parent = getContext<Writable<RotationGizmo>>('RotationGizmo')

	interface Props {
		planeNormal: Vector3;
		color?: Color3;
		gizmoLayer?: UtilityLayerRenderer;
		tessellation?: number;
		useEulerRotation?: boolean;
		thickness?: number;
	}

	let {
		planeNormal,
		color = undefined,
		gizmoLayer = undefined,
		tessellation = undefined,
		useEulerRotation = undefined,
		thickness = undefined
	}: Props = $props();

	export const gizmo = new PlaneRotationGizmo(
		planeNormal,
		color,
		gizmoLayer,
		tessellation,
		$parent,
		useEulerRotation,
		thickness,
	)

	onDestroy(() => {
		gizmo.dispose()
	})
</script>
