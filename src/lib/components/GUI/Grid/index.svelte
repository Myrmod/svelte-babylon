<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import type { Vector2 } from '@babylonjs/core/Maths/math.vector'
	import type { EventState } from '@babylonjs/core/Misc/observable'
	import type { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import type { Control } from '@babylonjs/gui/2D/controls/control'
	import { Grid } from '@babylonjs/gui/2D/controls/grid.js'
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
		/**
	 * Defines the color of the grid background
	 */
		background?: string;
		width?: number | string;
		height?: number | string;
		paddingBottom?: Grid['paddingBottom'];
		paddingTop?: Grid['paddingTop'];
		paddingLeft?: Grid['paddingLeft'];
		paddingRight?: Grid['paddingRight'];
		top?: Grid['top'];
		left?: Grid['left'];
		columnDefinitions: Array<number | { width: number; isPixel: boolean }>;
		rowDefinitions: Array<number | { width: number; isPixel: boolean }>;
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
		name = 'Grid',
		background = 'Black',
		width = 1,
		height = 1,
		paddingBottom = '0px',
		paddingTop = '0px',
		paddingLeft = '0px',
		paddingRight = '0px',
		top = 0,
		left = 0,
		columnDefinitions,
		rowDefinitions,
		row = 0,
		column = 0,
		guiElement = createReactiveContext('grid', new Grid(name)),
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
			$guiElement.background = background
			$guiElement.height = height
			$guiElement.left = left
			$guiElement.name = name
			$guiElement.paddingBottom = paddingBottom
			$guiElement.paddingLeft = paddingLeft
			$guiElement.paddingRight = paddingRight
			$guiElement.paddingTop = paddingTop
			$guiElement.top = top
			$guiElement.width = width
		}
	});
	run(() => {
		if ($guiElement) {
			columnDefinitions.forEach((definition, _index) => {
				// if ($guiElement.getColumnDefinition(index)) {
				//   if (typeof definition === 'number') {
				//     $guiElement.setColumnDefinition(index, definition)
				//   } else {
				//     $guiElement.setColumnDefinition(index, definition.width, definition.isPixel)
				//   }

				//   return
				// }
				if (typeof definition === 'number') {
					$guiElement.addColumnDefinition(definition)
				} else {
					$guiElement.addColumnDefinition(definition.width, definition.isPixel)
				}
			})
		}
	});
	run(() => {
		if ($guiElement) {
			rowDefinitions.forEach((definition, _index) => {
				// if ($guiElement.getRowDefinition(index)) {
				//   if (typeof definition === 'number') {
				//     $guiElement.setRowDefinition(index, definition)
				//   } else {
				//     $guiElement.setRowDefinition(index, definition.width, definition.isPixel)
				//   }

				//   return
				// }
				if (typeof definition === 'number') {
					$guiElement.addRowDefinition(definition)
				} else {
					$guiElement.addRowDefinition(definition.width, definition.isPixel)
				}
			})
		}
	});
</script>

{@render children?.()}
