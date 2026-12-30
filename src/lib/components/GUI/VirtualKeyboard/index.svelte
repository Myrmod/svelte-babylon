<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { Vector2 } from '@babylonjs/core/Maths/math.vector'
	import type { EventState } from '@babylonjs/core/Misc/observable'
	import type { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import type { Control } from '@babylonjs/gui/2D/controls/control'
	import type { Grid } from '@babylonjs/gui/2D/controls/grid'
	import {
		VirtualKeyboard,
		type KeyPropertySet,
	} from '@babylonjs/gui/2D/controls/virtualKeyboard.js'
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

			keyRows?.forEach(row => {
				if (typeof (row as Array<string>)[0] !== 'string') {
					const casted = row as { vals: Array<string>; propertySets?: Array<KeyPropertySet> }

					guiElement.addKeysRow(casted.vals, casted.propertySets)
					return
				}

				const casted = row as Array<string>

				guiElement.addKeysRow(casted)
			})

			guiElement.onKeyPressObservable.add(value => {
				onkeyPress?.(value)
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
		onkeyPress?: (value: string) => void;
		name?: string;
		fontSize?: VirtualKeyboard['fontSize'];
		fontFamily?: VirtualKeyboard['fontFamily'];
		fontStyle?: VirtualKeyboard['fontStyle'];
		fontWeight?: VirtualKeyboard['fontWeight'];
		fontSizeInPixels?: VirtualKeyboard['fontSizeInPixels'];
		fontOffset?: VirtualKeyboard['fontOffset'];
		paddingBottom?: VirtualKeyboard['paddingBottom'];
		paddingTop?: VirtualKeyboard['paddingTop'];
		paddingLeft?: VirtualKeyboard['paddingLeft'];
		paddingRight?: VirtualKeyboard['paddingRight'];
		top?: VirtualKeyboard['top'];
		left?: VirtualKeyboard['left'];
		width?: number | string;
		height?: number | string;
		isVertical?: boolean;
		defaultButtonWidth?: string;
		defaultButtonHeight?: string;
		defaultButtonPaddingLeft?: string;
		defaultButtonPaddingRight?: string;
		defaultButtonPaddingTop?: string;
		defaultButtonPaddingBottom?: string;
		defaultButtonColor?: string;
		defaultButtonBackground?: string;
		keyRows?: Array<
		Array<string> | { vals: Array<string>; propertySets?: Array<KeyPropertySet> }
	>;
		/**
	 * only applicable if the parent is a Grid
	 */
		row?: number;
		/**
	 * only applicable if the parent is a Grid
	 */
		column?: number;
		guiElement?: VirtualKeyboard;
		onPointerUp?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerDown?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerClick?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerEnter?: (eventData: Control, eventState: EventState) => void;
		onPointerOut?: (eventData: Control, eventState: EventState) => void;
		onPointerMove?: (eventData: Vector2, eventState: EventState) => void;
	}

	let {
		onkeyPress = undefined,
		name = 'VirtualKeyboard',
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
		defaultButtonWidth = '40px',
		defaultButtonHeight = '40px',
		defaultButtonPaddingLeft = '2px',
		defaultButtonPaddingRight = '2px',
		defaultButtonPaddingTop = '2px',
		defaultButtonPaddingBottom = '2px',
		defaultButtonColor = '#DDD',
		defaultButtonBackground = '#070707',
		keyRows = undefined,
		row = 0,
		column = 0,
		guiElement = $bindable(new VirtualKeyboard(name)),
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
			guiElement.width = width
			guiElement.height = height
			guiElement.isVertical = isVertical
			guiElement.defaultButtonWidth = defaultButtonWidth
			guiElement.defaultButtonHeight = defaultButtonHeight
			guiElement.defaultButtonPaddingLeft = defaultButtonPaddingLeft
			guiElement.defaultButtonPaddingRight = defaultButtonPaddingRight
			guiElement.defaultButtonPaddingTop = defaultButtonPaddingTop
			guiElement.defaultButtonPaddingBottom = defaultButtonPaddingBottom
			guiElement.defaultButtonColor = defaultButtonColor
			guiElement.defaultButtonBackground = defaultButtonBackground
		}
	});
</script>
