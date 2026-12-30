<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { Vector2 } from '@babylonjs/core/Maths/math.vector'
	import type { EventState } from '@babylonjs/core/Misc/observable'
	import type { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import type { Control } from '@babylonjs/gui/2D/controls/control'
	import type { Grid } from '@babylonjs/gui/2D/controls/grid'
	import { InputPassword } from '@babylonjs/gui/2D/controls/inputPassword.js'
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
			if (value) {
				guiElement.text = value
			}
			guiElement.onTextChangedObservable.add(input => {
				value = input.text
				dispatch('change', value)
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
		text?: string;
		color?: InputPassword['color'];
		fontSize?: InputPassword['fontSize'];
		fontFamily?: InputPassword['fontFamily'];
		fontStyle?: InputPassword['fontStyle'];
		fontWeight?: InputPassword['fontWeight'];
		fontSizeInPixels?: InputPassword['fontSizeInPixels'];
		fontOffset?: InputPassword['fontOffset'];
		paddingBottom?: InputPassword['paddingBottom'];
		paddingTop?: InputPassword['paddingTop'];
		paddingLeft?: InputPassword['paddingLeft'];
		paddingRight?: InputPassword['paddingRight'];
		top?: InputPassword['top'];
		left?: InputPassword['left'];
		maxWidth?: number | string;
		width?: number | string;
		height?: number | string;
		value?: string;
		/**
	 * only applicable if the parent is a Grid
	 */
		row?: number;
		/**
	 * only applicable if the parent is a Grid
	 */
		column?: number;
		guiElement?: InputPassword;
		onPointerUp?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerDown?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerClick?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerEnter?: (eventData: Control, eventState: EventState) => void;
		onPointerOut?: (eventData: Control, eventState: EventState) => void;
		onPointerMove?: (eventData: Vector2, eventState: EventState) => void;
	}

	let {
		name = 'InputPassword',
		text = '',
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
		maxWidth = undefined,
		width = undefined,
		height = undefined,
		value = $bindable(''),
		row = 0,
		column = 0,
		guiElement = $bindable(new InputPassword(name, text)),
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
			guiElement.text = text
			guiElement.paddingBottom = paddingBottom
			guiElement.paddingTop = paddingTop
			guiElement.paddingLeft = paddingLeft
			guiElement.paddingRight = paddingRight
			guiElement.top = top
			guiElement.left = left
			if (maxWidth) guiElement.maxWidth = maxWidth
			if (width) guiElement.width = width
			if (height) guiElement.height = height
		}
	});
</script>
