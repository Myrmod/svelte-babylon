<script lang="ts">
	import { BoundingBoxGizmo } from '@babylonjs/core/Gizmos/boundingBoxGizmo.js'
	import type { Color3 } from '@babylonjs/core/Maths/math.color'
	import type { UtilityLayerRenderer } from '@babylonjs/core/Rendering/utilityLayerRenderer'
	import { onDestroy } from 'svelte'

	interface Props {
		color?: Color3;
		gizmoLayer?: UtilityLayerRenderer;
	}

	let { color = undefined, gizmoLayer = undefined }: Props = $props();

	export const gizmo = new BoundingBoxGizmo(color, gizmoLayer)

	onDestroy(() => {
		gizmo.dispose()
	})
</script>
