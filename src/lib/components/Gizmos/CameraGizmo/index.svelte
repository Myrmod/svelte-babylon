<script lang="ts">
	import { CameraGizmo } from '@babylonjs/core/Gizmos/cameraGizmo.js'
	import type { UtilityLayerRenderer } from '@babylonjs/core/Rendering/utilityLayerRenderer'
	import { onDestroy } from 'svelte'

	interface Props {
		gizmoLayer?: UtilityLayerRenderer;
	}

	let { gizmoLayer = undefined }: Props = $props();

	export const gizmo = new CameraGizmo(gizmoLayer)

	onDestroy(() => {
		gizmo.dispose()
	})
</script>
