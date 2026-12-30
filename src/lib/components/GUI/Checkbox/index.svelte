<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { Vector2 } from '@babylonjs/core/Maths/math.vector'
	import type { EventState } from '@babylonjs/core/Misc/observable'
	import type { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import { Checkbox } from '@babylonjs/gui/2D/controls/checkbox.js'
	import type { Control } from '@babylonjs/gui/2D/controls/control'
	import type { Grid } from '@babylonjs/gui/2D/controls/grid'
	import type { Vector2WithInfo } from '@babylonjs/gui/2D/math2D'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const parent = getContext<Writable<AdvancedDynamicTexture>>('gui')
	const grid = getContext<Writable<Grid>>('grid')
	
	


	onMount(() => {
		try {
			guiElement.onIsCheckedChangedObservable.add(value => {
				onchange?.(value)
			})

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
		onchange?: (value: boolean) => void;
		name?: string;
		color?: Checkbox['color'];
		top?: Checkbox['top'];
		left?: Checkbox['left'];
		width?: string;
		height?: string;
		isChecked?: boolean;
		/**
	 * only applicable if the parent is a Grid
	 */
		row?: number;
		/**
	 * only applicable if the parent is a Grid
	 */
		column?: number;
		guiElement?: Checkbox;
		onPointerUp?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerDown?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerClick?: (eventData: Vector2WithInfo, eventState: EventState) => void;
		onPointerEnter?: (eventData: Control, eventState: EventState) => void;
		onPointerOut?: (eventData: Control, eventState: EventState) => void;
		onPointerMove?: (eventData: Vector2, eventState: EventState) => void;
	}

	let {
		onchange = undefined,
		name = 'Checkbox',
		color = 'white',
		top = 0,
		left = 0,
		width = '20px',
		height = '20px',
		isChecked = false,
		row = 0,
		column = 0,
		guiElement = $bindable(new Checkbox(name)),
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
			guiElement.top = top
			guiElement.left = left
			guiElement.width = width
			guiElement.height = height
			guiElement.isChecked = isChecked
		}
	});
</script>
