<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import type { Node } from '@babylonjs/core'
	import type { IAction } from '@babylonjs/core/Actions/action'
	import type { ActionEvent } from '@babylonjs/core/Actions/actionEvent'
	import { ActionManager } from '@babylonjs/core/Actions/actionManager.js'
	import type { Condition } from '@babylonjs/core/Actions/condition'
	import { ExecuteCodeAction } from '@babylonjs/core/Actions/directActions.js'
	import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial.js'
	import type { Color3 } from '@babylonjs/core/Maths/math.color'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import { CreatePolyhedron } from '@babylonjs/core/Meshes/Builders/polyhedronBuilder.js'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'
	import createGDMM from './createGDMM'
	import GDToGP from './GDToGP'

	const scene = getContext<Writable<Scene>>('scene')

	interface Props {
		name?: string;
		receiveShadows?: boolean;
		options?: any;
		parent?: any;
		object?: any;
		position?: any;
		x?: number;
		y?: number;
		z?: number;
		checkCollisions?: boolean;
		rotation?: any;
		isVisible?: boolean;
		renderOutline?: boolean;
		outlineColor?: Color3;
		outlineWidth?: number;
		// event handling
		onPick?: (evt: ActionEvent) => void;
		onPickCondition?: Condition;
		onLeftPick?: (evt: ActionEvent) => void;
		onLeftPickCondition?: Condition;
		onRightPick?: (evt: ActionEvent) => void;
		onRightPickCondition?: Condition;
		onCenterPick?: (evt: ActionEvent) => void;
		onCenterPickCondition?: Condition;
		onPickDown?: (evt: ActionEvent) => void;
		onPickDownCondition?: Condition;
		onDoublePick?: (evt: ActionEvent) => void;
		onDoublePickCondition?: Condition;
		onPickUp?: (evt: ActionEvent) => void;
		onPickUpCondition?: Condition;
		onPickOut?: (evt: ActionEvent) => void;
		onPickOutCondition?: Condition;
		onLongPress?: (evt: ActionEvent) => void;
		onLongPressCondition?: Condition;
		onPointerOver?: (evt: ActionEvent) => void;
		onPointerOverCondition?: Condition;
		onPointerOut?: (evt: ActionEvent) => void;
		onPointerOutCondition?: Condition;
		onEveryFrame?: (evt: ActionEvent) => void;
		onEveryFrameCondition?: Condition;
		onIntersectionEnter?: (evt: ActionEvent) => void;
		onIntersectionEnterCondition?: Condition;
		onIntersectionExit?: (evt: ActionEvent) => void;
		onIntersectionExitCondition?: Condition;
		onKeyDown?: (evt: ActionEvent) => void;
		onKeyDownCondition?: Condition;
		onKeyUp?: (evt: ActionEvent) => void;
		onKeyUpCondition?: Condition;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'HexSphere',
		receiveShadows = false,
		options = {} as Parameters<typeof CreatePolyhedron>[1],
		parent = getContext<Writable<Node>>('object'),
		object = $bindable(),
		position = Vector3.Zero(),
		x = undefined,
		y = undefined,
		z = undefined,
		checkCollisions = false,
		rotation = Vector3.Zero(),
		isVisible = true,
		renderOutline = false,
		outlineColor = undefined,
		outlineWidth = undefined,
		onPick = undefined,
		onPickCondition = undefined,
		onLeftPick = undefined,
		onLeftPickCondition = undefined,
		onRightPick = undefined,
		onRightPickCondition = undefined,
		onCenterPick = undefined,
		onCenterPickCondition = undefined,
		onPickDown = undefined,
		onPickDownCondition = undefined,
		onDoublePick = undefined,
		onDoublePickCondition = undefined,
		onPickUp = undefined,
		onPickUpCondition = undefined,
		onPickOut = undefined,
		onPickOutCondition = undefined,
		onLongPress = undefined,
		onLongPressCondition = undefined,
		onPointerOver = undefined,
		onPointerOverCondition = undefined,
		onPointerOut = undefined,
		onPointerOutCondition = undefined,
		onEveryFrame = undefined,
		onEveryFrameCondition = undefined,
		onIntersectionEnter = undefined,
		onIntersectionEnterCondition = undefined,
		onIntersectionExit = undefined,
		onIntersectionExitCondition = undefined,
		onKeyDown = undefined,
		onKeyDownCondition = undefined,
		onKeyUp = undefined,
		onKeyUpCondition = undefined,
		children
	}: Props = $props();

	object ??= createReactiveContext(
		'object',
		CreatePolyhedron(
			name,
			{
				custom: GDToGP(createGDMM(1, 10)),
				...options,
				size: options.size ? options.size * 0.1 : 0.1,
			},
			$scene,
		),
	)


	$object.material = new StandardMaterial(`${name}-material`, $scene)


	onDestroy(() => {
		if ($object.actionManager) {
			$object.actionManager.dispose()
		}
		$object.dispose()
	})



	
	let onPickIAction: IAction = $state()

	let onLeftPickIAction: IAction = $state()

	let onRightPickIAction: IAction = $state()

	let onCenterPickIAction: IAction = $state()

	let onPickDownIAction: IAction = $state()

	let onDoublePickIAction: IAction = $state()

	let onPickUpIAction: IAction = $state()

	let onPickOutIAction: IAction = $state()

	let onLongPressIAction: IAction = $state()

	let onPointerOverIAction: IAction = $state()

	let onPointerOutIAction: IAction = $state()

	let onEveryFrameIAction: IAction = $state()

	let onIntersectionEnterIAction: IAction = $state()

	let onIntersectionExitIAction: IAction = $state()

	let onKeyDownIAction: IAction = $state()

	let onKeyUpIAction: IAction = $state()

















	run(() => {
		if ($object) {
			$object.position.x = x || position.x
			$object.position.y = y || position.y
			$object.position.z = z || position.z
			$object.receiveShadows = receiveShadows
			$object.checkCollisions = checkCollisions

			$object.rotation = rotation
			$object.isVisible = isVisible
			$object.renderOutline = renderOutline
			if (outlineColor) $object.outlineColor = outlineColor
			if (outlineWidth) $object.outlineWidth = outlineWidth
		}
	});
	run(() => {
		if ($parent) {
			$object.parent = $parent
		}
	});
	run(() => {
		if (
			onPick ||
			onLeftPick ||
			onRightPick ||
			onCenterPick ||
			onPickDown ||
			onDoublePick ||
			onPickUp ||
			onPickOut ||
			onLongPress ||
			onPointerOver ||
			onPointerOut ||
			onEveryFrame ||
			onIntersectionEnter ||
			onIntersectionExit ||
			onKeyDown ||
			onKeyUp
		) {
			import('@babylonjs/core/Behaviors')
			$object.actionManager = new ActionManager($scene)
		} else if ($object.actionManager) {
			$object.actionManager.dispose()
		}
	});
	run(() => {
		if (onPick) {
			onPickIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPickCondition),
			)
		} else if ($object.actionManager?.actions.includes(onPickIAction)) {
			$object.actionManager.unregisterAction(onPickIAction)
			onPickIAction = null
		}
	});
	run(() => {
		if (onLeftPick) {
			onLeftPickIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onLeftPickCondition),
			)
		} else if ($object.actionManager?.actions.includes(onLeftPickIAction)) {
			$object.actionManager.unregisterAction(onLeftPickIAction)
			onLeftPickIAction = null
		}
	});
	run(() => {
		if (onRightPick) {
			onRightPickIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onRightPickCondition),
			)
		} else if ($object.actionManager?.actions.includes(onRightPickIAction)) {
			$object.actionManager.unregisterAction(onRightPickIAction)
			onRightPickIAction = null
		}
	});
	run(() => {
		if (onCenterPick) {
			onCenterPickIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onCenterPickCondition),
			)
		} else if ($object.actionManager?.actions.includes(onCenterPickIAction)) {
			$object.actionManager.unregisterAction(onCenterPickIAction)
			onCenterPickIAction = null
		}
	});
	run(() => {
		if (onPickDown) {
			onPickDownIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPickDownCondition),
			)
		} else if ($object.actionManager?.actions.includes(onPickDownIAction)) {
			$object.actionManager.unregisterAction(onPickDownIAction)
			onPickDownIAction = null
		}
	});
	run(() => {
		if (onDoublePick) {
			onDoublePickIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onDoublePickCondition),
			)
		} else if ($object.actionManager?.actions.includes(onDoublePickIAction)) {
			$object.actionManager.unregisterAction(onDoublePickIAction)
			onDoublePickIAction = null
		}
	});
	run(() => {
		if (onPickUp) {
			onPickUpIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPickUpCondition),
			)
		} else if ($object.actionManager?.actions.includes(onPickUpIAction)) {
			$object.actionManager.unregisterAction(onPickUpIAction)
			onPickUpIAction = null
		}
	});
	run(() => {
		if (onPickOut) {
			onPickOutIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPickOutCondition),
			)
		} else if ($object.actionManager?.actions.includes(onPickOutIAction)) {
			$object.actionManager.unregisterAction(onPickOutIAction)
			onPickOutIAction = null
		}
	});
	run(() => {
		if (onLongPress) {
			onLongPressIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onLongPressCondition),
			)
		} else if ($object.actionManager?.actions.includes(onLongPressIAction)) {
			$object.actionManager.unregisterAction(onLongPressIAction)
			onLongPressIAction = null
		}
	});
	run(() => {
		if (onPointerOver) {
			onPointerOverIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPointerOverCondition),
			)
		} else if ($object.actionManager?.actions.includes(onPointerOverIAction)) {
			$object.actionManager.unregisterAction(onPointerOverIAction)
			onPointerOverIAction = null
		}
	});
	run(() => {
		if (onPointerOut) {
			onPointerOutIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPointerOutCondition),
			)
		} else if ($object.actionManager?.actions.includes(onPointerOutIAction)) {
			$object.actionManager.unregisterAction(onPointerOutIAction)
			onPointerOutIAction = null
		}
	});
	run(() => {
		if (onEveryFrame) {
			onEveryFrameIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onEveryFrameCondition),
			)
		} else if ($object.actionManager?.actions.includes(onEveryFrameIAction)) {
			$object.actionManager.unregisterAction(onEveryFrameIAction)
			onEveryFrameIAction = null
		}
	});
	run(() => {
		if (onIntersectionEnter) {
			onIntersectionEnterIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onIntersectionEnterCondition),
			)
		} else if ($object.actionManager?.actions.includes(onIntersectionEnterIAction)) {
			$object.actionManager.unregisterAction(onIntersectionEnterIAction)
			onIntersectionEnterIAction = null
		}
	});
	run(() => {
		if (onIntersectionExit) {
			onIntersectionExitIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onIntersectionExitCondition),
			)
		} else if ($object.actionManager?.actions.includes(onIntersectionExitIAction)) {
			$object.actionManager.unregisterAction(onIntersectionExitIAction)
			onIntersectionExitIAction = null
		}
	});
	run(() => {
		if (onKeyDown) {
			onKeyDownIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onKeyDownCondition),
			)
		} else if ($object.actionManager?.actions.includes(onKeyDownIAction)) {
			$object.actionManager.unregisterAction(onKeyDownIAction)
			onKeyDownIAction = null
		}
	});
	run(() => {
		if (onKeyUp) {
			onKeyUpIAction = $object.actionManager.registerAction(
				new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onKeyUpCondition),
			)
		} else if ($object.actionManager?.actions.includes(onKeyUpIAction)) {
			$object.actionManager.unregisterAction(onKeyUpIAction)
			onKeyUpIAction = null
		}
	});
</script>

{@render children?.()}
