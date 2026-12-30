<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { Vector2 } from '@babylonjs/core/Maths/math.vector'
	import type { EventState } from '@babylonjs/core/Misc/observable'
	import type { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import type { Control } from '@babylonjs/gui/2D/controls/control'
	import type { Grid } from '@babylonjs/gui/2D/controls/grid'
	import { Slider } from '@babylonjs/gui/2D/controls/sliders/slider.js'
	import type { Vector2WithInfo } from '@babylonjs/gui/2D/math2D'
	import { createEventDispatcher, getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const dispatch = createEventDispatcher()


	const parent = getContext<Writable<AdvancedDynamicTexture>>('gui')
	const grid = getContext<Writable<Grid>>('grid')
	
	


	onMount(() => {
		try {
			if (grid) {
				$grid.addControl(guiElement, row, column)
			} else {
				$parent.addControl(guiElement)
			}
			guiElement.value = value
			guiElement.onValueChangedObservable.add(v => {
				value = v
				dispatch('change', v)
			})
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
		color?: Slider['color'];
		fontSize?: Slider['fontSize'];
		fontFamily?: Slider['fontFamily'];
		fontStyle?: Slider['fontStyle'];
		fontWeight?: Slider['fontWeight'];
		fontSizeInPixels?: Slider['fontSizeInPixels'];
		fontOffset?: Slider['fontOffset'];
		paddingBottom?: Slider['paddingBottom'];
		paddingTop?: Slider['paddingTop'];
		paddingLeft?: Slider['paddingLeft'];
		paddingRight?: Slider['paddingRight'];
		top?: Slider['top'];
		left?: Slider['left'];
		width?: number | string;
		height?: number | string;
		value?: number;
		minimum?: number;
		maximum?: number;
		step?: number;
		/**
	 * only applicable if the parent is a Grid
	 */
		row?: number;
		/**
	 * only applicable if the parent is a Grid
	 */
		column?: number;
		guiElement?: Slider;
		onPointerUp?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerDown?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerClick?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerEnter?: (eventData: Control, eventState: EventState) => void;
		onPointerOut?: (eventData: Control, eventState: EventState) => void;
		onPointerMove?: (eventData: Vector2, eventState: EventState) => void;
	}

	let {
		name = 'Slider',
		color = 'white',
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
		width = undefined,
		height = undefined,
		value = $bindable(0),
		minimum = 0,
		maximum = 100,
		step = 0,
		row = 0,
		column = 0,
		guiElement = $bindable(new Slider(name)),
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
			guiElement.fontFamily = fontFamily
			guiElement.fontOffset = fontOffset
			guiElement.fontSize = fontSize
			guiElement.fontSizeInPixels = fontSizeInPixels
			guiElement.fontStyle = fontStyle
			guiElement.fontWeight = fontWeight
			guiElement.name = name
			guiElement.paddingBottom = paddingBottom
			guiElement.paddingTop = paddingTop
			guiElement.paddingLeft = paddingLeft
			guiElement.paddingRight = paddingRight
			guiElement.top = top
			guiElement.left = left
			guiElement.minimum = minimum
			guiElement.maximum = maximum
			guiElement.step = step
			if (width) guiElement.width = width
			if (height) guiElement.height = height
		}
	});
</script>
