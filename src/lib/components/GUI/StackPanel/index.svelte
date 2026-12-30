<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import type { Vector2 } from '@babylonjs/core/Maths/math.vector'
	import type { EventState } from '@babylonjs/core/Misc/observable'
	import type { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import type { Control } from '@babylonjs/gui/2D/controls/control'
	import type { Grid } from '@babylonjs/gui/2D/controls/grid'
	import { StackPanel } from '@babylonjs/gui/2D/controls/stackPanel.js'
	import type { Vector2WithInfo } from '@babylonjs/gui/2D/math2D'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'


	const parent = getContext<Writable<AdvancedDynamicTexture>>('gui')
	const grid = getContext<Writable<Grid>>('grid')
	
	


	onMount(() => {
		try {
			if (grid) {
				$grid.addControl($guiElement, row, column)
			} else {
				$parent.addControl($guiElement)
			}
		} catch (error) {
			console.error(error)
		}
	})

	onDestroy(() => {
		if (grid) {
			$grid.removeControl($guiElement)
		} else {
			$parent.removeControl($guiElement)
		}
		$guiElement.dispose()
	})

	interface Props {
		name?: string;
		fontSize?: StackPanel['fontSize'];
		fontFamily?: StackPanel['fontFamily'];
		fontStyle?: StackPanel['fontStyle'];
		fontWeight?: StackPanel['fontWeight'];
		fontSizeInPixels?: StackPanel['fontSizeInPixels'];
		fontOffset?: StackPanel['fontOffset'];
		paddingBottom?: StackPanel['paddingBottom'];
		paddingTop?: StackPanel['paddingTop'];
		paddingLeft?: StackPanel['paddingLeft'];
		paddingRight?: StackPanel['paddingRight'];
		top?: StackPanel['top'];
		left?: StackPanel['left'];
		width?: number | string;
		height?: number | string;
		isVertical?: boolean;
		/**
	 * only applicable if the parent is a Grid
	 */
		row?: number;
		/**
	 * only applicable if the parent is a Grid
	 */
		column?: number;
		guiElement?: any;
		onPointerUp?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerDown?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerClick?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerEnter?: (eventData: Control, eventState: EventState) => void;
		onPointerOut?: (eventData: Control, eventState: EventState) => void;
		onPointerMove?: (eventData: Vector2, eventState: EventState) => void;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'StackPanel',
		fontSize = 24,
		fontFamily = 'Arial',
		fontStyle = 'normal',
		fontWeight = '600',
		fontSizeInPixels = undefined,
		fontOffset = undefined,
		paddingBottom = '0px',
		paddingTop = '0px',
		paddingLeft = '0px',
		paddingRight = '0px',
		top = 0,
		left = 0,
		width = 1,
		height = 1,
		isVertical = true,
		row = 0,
		column = 0,
		guiElement = createReactiveContext('gui', new StackPanel(name)),
		onPointerUp = undefined,
		onPointerDown = undefined,
		onPointerClick = undefined,
		onPointerEnter = undefined,
		onPointerOut = undefined,
		onPointerMove = undefined,
		children
	}: Props = $props();

	run(() => {
		if (onPointerUp) {
			$guiElement.onPointerUpObservable.add(onPointerUp)
		}
	});
	run(() => {
		if (onPointerDown) {
			$guiElement.onPointerDownObservable.add(onPointerUp)
		}
	});
	run(() => {
		if (onPointerClick) {
			$guiElement.onPointerClickObservable.add(onPointerUp)
		}
	});
	run(() => {
		if (onPointerEnter) {
			$guiElement.onPointerEnterObservable.add(onPointerEnter)
		}
	});
	run(() => {
		if (onPointerOut) {
			$guiElement.onPointerOutObservable.add(onPointerOut)
		}
	});
	run(() => {
		if (onPointerMove) {
			$guiElement.onPointerMoveObservable.add(onPointerMove)
		}
	});
	run(() => {
		if ($guiElement) {
			$guiElement.fontFamily = fontFamily
			$guiElement.fontOffset = fontOffset
			$guiElement.fontSize = fontSize
			$guiElement.fontSizeInPixels = fontSizeInPixels
			$guiElement.fontStyle = fontStyle
			$guiElement.fontWeight = fontWeight
			$guiElement.name = name
			$guiElement.paddingBottom = paddingBottom
			$guiElement.paddingTop = paddingTop
			$guiElement.paddingLeft = paddingLeft
			$guiElement.paddingRight = paddingRight
			$guiElement.top = top
			$guiElement.left = left
			$guiElement.width = width
			$guiElement.height = height
			$guiElement.isVertical = isVertical
		}
	});
</script>

{@render children?.()}
