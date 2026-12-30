<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { Vector2 } from '@babylonjs/core/Maths/math.vector'
	import type { EventState } from '@babylonjs/core/Misc/observable'
	import type { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import type { Control } from '@babylonjs/gui/2D/controls/control'
	import { DisplayGrid } from '@babylonjs/gui/2D/controls/displayGrid.js'
	import type { Grid } from '@babylonjs/gui/2D/controls/grid'
	import type { Vector2WithInfo } from '@babylonjs/gui/2D/math2D'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	
	
	
	
	
	
	
	

	const parent = getContext<Writable<AdvancedDynamicTexture>>('gui')
	const grid = getContext<Writable<Grid>>('grid')
	
	


	onMount(() => {
		try {
			if (grid) {
				$grid.addControl(guiElement, row, column)
			} else {
				$parent.addControl(guiElement)
			}
		} catch (error) {
			console.error(error)
		}
	})

	onDestroy(() => {
		if (grid) {
			$grid.removeControl(guiElement)
		} else {
			$parent.removeControl(guiElement)
		}
		guiElement.dispose()
	})

	interface Props {
		name?: string;
		/**
	 * Defines the color of the grid background
	 */
		background?: string;
		/**
	 * Defines the width of each cell
	 */
		cellWidth?: number;
		/**
	 * Defines the height of each cell
	 */
		cellHeight?: number;
		/**
	 * Defines the tickness of minor lines
	 */
		minorLineTickness?: number;
		/**
	 * Defines the color of the minor lines
	 */
		minorLineColor?: string;
		/**
	 * Defines the tickness of major lines
	 */
		majorLineTickness?: number;
		/**
	 * Defines the color of the major lines
	 */
		majorLineColor?: string;
		/**
	 * Defines the frequency of major lines
	 */
		majorLineFrequency?: number;
		width?: number | string;
		height?: number | string;
		paddingBottom?: DisplayGrid['paddingBottom'];
		paddingTop?: DisplayGrid['paddingTop'];
		paddingLeft?: DisplayGrid['paddingLeft'];
		paddingRight?: DisplayGrid['paddingRight'];
		top?: DisplayGrid['top'];
		left?: DisplayGrid['left'];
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
	}

	let {
		name = 'DisplayGrid',
		background = 'Black',
		cellWidth = 20,
		cellHeight = 20,
		minorLineTickness = 1,
		minorLineColor = 'DarkGray',
		majorLineTickness = 2,
		majorLineColor = 'White',
		majorLineFrequency = 5,
		width = 1,
		height = 1,
		paddingBottom = '0px',
		paddingTop = '0px',
		paddingLeft = '0px',
		paddingRight = '0px',
		top = 0,
		left = 0,
		row = 0,
		column = 0,
		guiElement = $bindable(new DisplayGrid(name)),
		onPointerUp = undefined,
		onPointerDown = undefined,
		onPointerClick = undefined,
		onPointerEnter = undefined,
		onPointerOut = undefined,
		onPointerMove = undefined
	}: Props = $props();

	run(() => {
		if (onPointerUp) {
			guiElement.onPointerUpObservable.add(onPointerUp)
		}
	});
	run(() => {
		if (onPointerDown) {
			guiElement.onPointerDownObservable.add(onPointerUp)
		}
	});
	run(() => {
		if (onPointerClick) {
			guiElement.onPointerClickObservable.add(onPointerUp)
		}
	});
	run(() => {
		if (onPointerEnter) {
			guiElement.onPointerEnterObservable.add(onPointerEnter)
		}
	});
	run(() => {
		if (onPointerOut) {
			guiElement.onPointerOutObservable.add(onPointerOut)
		}
	});
	run(() => {
		if (onPointerMove) {
			guiElement.onPointerMoveObservable.add(onPointerMove)
		}
	});
	run(() => {
		if (guiElement) {
			guiElement.background = background
			guiElement.cellHeight = cellHeight
			guiElement.cellWidth = cellWidth
			guiElement.height = height
			guiElement.left = left
			guiElement.majorLineColor = majorLineColor
			guiElement.majorLineFrequency = majorLineFrequency
			guiElement.majorLineTickness = majorLineTickness
			guiElement.minorLineColor = minorLineColor
			guiElement.minorLineTickness = minorLineTickness
			guiElement.name = name
			guiElement.paddingBottom = paddingBottom
			guiElement.paddingLeft = paddingLeft
			guiElement.paddingRight = paddingRight
			guiElement.paddingTop = paddingTop
			guiElement.top = top
			guiElement.width = width
		}
	});
</script>
