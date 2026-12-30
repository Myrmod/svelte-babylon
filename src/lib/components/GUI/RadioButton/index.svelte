<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { Vector2 } from '@babylonjs/core/Maths/math.vector'
	import type { EventState } from '@babylonjs/core/Misc/observable'
	import type { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import type { Control } from '@babylonjs/gui/2D/controls/control'
	import type { Grid } from '@babylonjs/gui/2D/controls/grid'
	import { RadioButton } from '@babylonjs/gui/2D/controls/radioButton.js'
	import type { Vector2WithInfo } from '@babylonjs/gui/2D/math2D'
	import { createEventDispatcher, getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const parent = getContext<Writable<AdvancedDynamicTexture>>('gui')
	const dispatch = createEventDispatcher()

	
	

	const grid = getContext<Writable<Grid>>('grid')
	
	


	onMount(() => {
		try {
			if (grid) {
				$grid.addControl(guiElement, row, column)
			} else {
				$parent.addControl(guiElement)
			}

			guiElement.isChecked = checked

			guiElement.onIsCheckedChangedObservable.add(value => {
				checked = value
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
		color?: RadioButton['color'];
		background?: RadioButton['background'];
		fontSize?: RadioButton['fontSize'];
		fontFamily?: RadioButton['fontFamily'];
		fontStyle?: RadioButton['fontStyle'];
		fontWeight?: RadioButton['fontWeight'];
		fontSizeInPixels?: RadioButton['fontSizeInPixels'];
		fontOffset?: RadioButton['fontOffset'];
		paddingBottom?: RadioButton['paddingBottom'];
		paddingTop?: RadioButton['paddingTop'];
		paddingLeft?: RadioButton['paddingLeft'];
		paddingRight?: RadioButton['paddingRight'];
		top?: RadioButton['top'];
		left?: RadioButton['left'];
		width?: string;
		height?: string;
		/**
	 * Define the ratio used to compute the size of the inner checkbox (0.8 by default, which means the inner check size is equal to 80% of the control itself)
	 */
		checkSizeRatio?: number;
		/**
	 * Use the group property to gather radio buttons working on the same value set
	 */
		group?: any;
		checked?: boolean;
		/**
	 * only applicable if the parent is a Grid
	 */
		row?: number;
		/**
	 * only applicable if the parent is a Grid
	 */
		column?: number;
		guiElement?: RadioButton;
		onPointerUp?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerDown?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerClick?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerEnter?: (eventData: Control, eventState: EventState) => void;
		onPointerOut?: (eventData: Control, eventState: EventState) => void;
		onPointerMove?: (eventData: Vector2, eventState: EventState) => void;
	}

	let {
		name = 'RadioButton',
		color = 'white',
		background = 'black',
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
		width = '20px',
		height = '20px',
		checkSizeRatio = 0.8,
		group = `${$parent.name}-RadioGroup`,
		checked = $bindable(false),
		row = 0,
		column = 0,
		guiElement = $bindable(new RadioButton(name)),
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
			guiElement.checkSizeRatio = checkSizeRatio
			guiElement.group = group
		}
	});
</script>
