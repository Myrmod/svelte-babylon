<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { Vector2 } from '@babylonjs/core/Maths/math.vector'
	import type { EventState } from '@babylonjs/core/Misc/observable'
	import type { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import type { Control } from '@babylonjs/gui/2D/controls/control'
	import type { Grid } from '@babylonjs/gui/2D/controls/grid'
	import { Rectangle } from '@babylonjs/gui/2D/controls/rectangle.js'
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
		width?: number | string;
		height?: number | string;
		background?: Rectangle['background'];
		color?: Rectangle['color'];
		/**
	 * Thickness of the border
	 */
		thickness?: number;
		/**
	 * Size in pixel of each corner. Used to create rounded rectangles
	 */
		cornerRadius?: number;
		paddingBottom?: Rectangle['paddingBottom'];
		paddingTop?: Rectangle['paddingTop'];
		paddingLeft?: Rectangle['paddingLeft'];
		paddingRight?: Rectangle['paddingRight'];
		top?: Rectangle['top'];
		left?: Rectangle['left'];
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
		name = 'Rectangle',
		width = 1,
		height = 1,
		background = 'black',
		color = 'white',
		thickness = 1,
		cornerRadius = 0,
		paddingBottom = '0px',
		paddingTop = '0px',
		paddingLeft = '0px',
		paddingRight = '0px',
		top = 0,
		left = 0,
		row = 0,
		column = 0,
		guiElement = $bindable(new Rectangle(name)),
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
			guiElement.color = color
			guiElement.background = background
			guiElement.name = name
			guiElement.width = width
			guiElement.height = height
			guiElement.paddingBottom = paddingBottom
			guiElement.paddingTop = paddingTop
			guiElement.paddingLeft = paddingLeft
			guiElement.paddingRight = paddingRight
			guiElement.top = top
			guiElement.left = left
			guiElement.thickness = thickness
			guiElement.cornerRadius = cornerRadius
		}
	});
</script>
