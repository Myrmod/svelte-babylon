<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { Vector2 } from '@babylonjs/core/Maths/math.vector'
	import type { EventState } from '@babylonjs/core/Misc/observable'
	import type { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import type { Control } from '@babylonjs/gui/2D/controls/control'
	import type { Grid } from '@babylonjs/gui/2D/controls/grid'
	import { Image } from '@babylonjs/gui/2D/controls/image.js'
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
		color?: Image['color'];
		top?: Image['top'];
		left?: Image['left'];
		/**
	 * - none: Use original size
	 * - fill: Scale the image to fill the container
	 * - uniform: Scale the image to fill the container but maintain aspect ratio (This is the default value)
	 * - extend: Scale the container to adapt to the image size
	 * - nine_patch: Scale the image using a nine patch technique. You have to either define the sliceLeft, sliceRight, sliceTop and sliceBottom properties or store data into your image (in the first and last rows and columns) and call populateNinePatchSlicesFromImage = true to read that data.
	 */
		stretch?: 'none' | 'fill' | 'uniform' | 'extend' | 'nine_patch';
		/**
	 * Scales the image control to the size of the source image
	 */
		autoScale?: boolean;
		/**
	 * url of the image to use
	 */
		src: string;
		/**
	 * x coordinate in the source image (in pixel)
	 */
		sourceLeft?: number;
		/**
	 * y coordinate in the source image (in pixel)
	 */
		sourceTop?: number;
		/**
	 * width of the source image you want to use (in pixel)
	 */
		sourceWidth?: number;
		/**
	 * height of the source image you want to use (in pixel)
	 */
		sourceHeight?: number;
		/**
	 * indicates if pointers should only be validated on pixels with alpha > 0
	 */
		detectPointerOnOpaqueOnly?: boolean;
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
		name = 'Image',
		width = 1,
		height = 1,
		color = 'white',
		top = 0,
		left = 0,
		stretch = 'uniform',
		autoScale = false,
		src,
		sourceLeft = 0,
		sourceTop = 0,
		sourceWidth = undefined,
		sourceHeight = undefined,
		detectPointerOnOpaqueOnly = false,
		row = 0,
		column = 0,
		guiElement = $bindable(new Image(name, src)),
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
			guiElement.name = name
			guiElement.width = width
			guiElement.height = height
			guiElement.top = top
			guiElement.left = left
			guiElement.autoScale = autoScale
			guiElement.sourceLeft = sourceLeft
			guiElement.sourceTop = sourceTop
			if (sourceWidth) guiElement.sourceWidth = sourceWidth
			if (sourceHeight) guiElement.sourceHeight = sourceHeight
			guiElement.detectPointerOnOpaqueOnly = detectPointerOnOpaqueOnly
		}
	});
	run(() => {
		if (guiElement) {
			switch (stretch) {
				case 'extend':
					guiElement.stretch = Image.STRETCH_EXTEND
					break
				case 'fill':
					guiElement.stretch = Image.STRETCH_FILL

					break
				case 'nine_patch':
					guiElement.stretch = Image.STRETCH_NINE_PATCH

					break
				case 'none':
					guiElement.stretch = Image.STRETCH_NONE

					break
				case 'uniform':
					guiElement.stretch = Image.STRETCH_UNIFORM

					break

				default:
					break
			}
		}
	});
</script>
