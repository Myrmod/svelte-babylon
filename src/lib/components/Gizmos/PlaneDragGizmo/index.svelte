<script lang="ts">
	import { PlaneDragGizmo } from '@babylonjs/core/Gizmos/planeDragGizmo.js'
	import type { PositionGizmo } from '@babylonjs/core/Gizmos/positionGizmo.js'
	import type { Color3 } from '@babylonjs/core/Maths/math.color'
	import type { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { UtilityLayerRenderer } from '@babylonjs/core/Rendering/utilityLayerRenderer'
	import { getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'

	interface Props {
		dragPlaneNormal: Vector3;
		color?: Color3;
		gizmoLayer?: UtilityLayerRenderer;
	}

	let { dragPlaneNormal, color = undefined, gizmoLayer = undefined }: Props = $props();
	const parent = getContext<Writable<PositionGizmo>>('PositionGizmo')

	export const gizmo = new PlaneDragGizmo(dragPlaneNormal, color, gizmoLayer, $parent)

	onDestroy(() => {
		gizmo.dispose()
	})
</script>
