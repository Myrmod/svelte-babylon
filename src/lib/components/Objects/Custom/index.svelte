<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import type { Color3, Node } from '@babylonjs/core'
	import type { IAction } from '@babylonjs/core/Actions/action'
	import type { ActionEvent } from '@babylonjs/core/Actions/actionEvent'
	import { ActionManager } from '@babylonjs/core/Actions/actionManager.js'
	import type { Condition } from '@babylonjs/core/Actions/condition'
	import { ExecuteCodeAction } from '@babylonjs/core/Actions/directActions.js'
	import type {
		ISceneLoaderAsyncResult,
		ISceneLoaderProgressEvent,
	} from '@babylonjs/core/Loading/sceneLoader.js'
	import { SceneLoader } from '@babylonjs/core/Loading/sceneLoader.js'
	import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh'
	import type { Scene } from '@babylonjs/core/scene'
	import '@babylonjs/loaders'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')

	interface Props {
		object?: Writable<AbstractMesh>;
		parent?: any;
		meshesNames?: Array<string> | string;
		url: string;
		pluginExtension?: string;
		onProgress?: (event: ISceneLoaderProgressEvent) => void;
		receiveShadows?: boolean;
		/**
	 * @todo Setting this can cause the model to not handle collisions correctly, that's obviously bad
	 */
		scaling?: Vector3;
		position?: any;
		x?: number;
		y?: number;
		z?: number;
		rotation?: any;
		isVisible?: boolean;
		renderOutline?: boolean;
		outlineColor?: Color3;
		outlineWidth?: number;
		rotationQuaternion?: Quaternion;
		imports?: ISceneLoaderAsyncResult;
		animationGroups?: (typeof imports)['animationGroups'];
		geometries?: (typeof imports)['geometries'];
		lights?: (typeof imports)['lights'];
		meshes?: (typeof imports)['meshes'];
		particleSystems?: (typeof imports)['particleSystems'];
		skeletons?: (typeof imports)['skeletons'];
		transformNodes?: (typeof imports)['transformNodes'];
		checkCollisions?: boolean;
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
		object = $bindable(),
		parent = getContext<Writable<Node>>('object'),
		meshesNames = '',
		url,
		pluginExtension = undefined,
		onProgress = undefined,
		receiveShadows = false,
		scaling = undefined,
		position = Vector3.Zero(),
		x = undefined,
		y = undefined,
		z = undefined,
		rotation = Vector3.Zero(),
		isVisible = true,
		renderOutline = false,
		outlineColor = undefined,
		outlineWidth = undefined,
		rotationQuaternion = null,
		imports = $bindable(undefined),
		animationGroups = $bindable(undefined),
		geometries = $bindable(undefined),
		lights = $bindable(undefined),
		meshes = $bindable(undefined),
		particleSystems = $bindable(undefined),
		skeletons = $bindable(undefined),
		transformNodes = $bindable(undefined),
		checkCollisions = false,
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

	let fileName: string = $state()
	let rootUrl: string = $state()
	

	let __root__: AbstractMesh = undefined
	object = createReactiveContext('object', __root__)


	onMount(async () => {
		try {
			imports = {
				animationGroups,
				geometries,
				lights,
				meshes,
				particleSystems,
				skeletons,
				transformNodes,
			} = await SceneLoader.ImportMeshAsync(
				meshesNames,
				rootUrl,
				fileName,
				$scene,
				onProgress,
				pluginExtension,
			)

			$object = meshes.find(mesh => mesh.id === '__root__')
		} catch (error) {
			console.error(error)
		}
	})

	onDestroy(() => {
		meshes?.forEach(mesh => {
			if (mesh.actionManager) {
				mesh.actionManager?.dispose()
			}
			mesh.dispose()
		})
		$object?.dispose()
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
		fileName = url.substring(url.lastIndexOf('/') + 1)
		rootUrl = url.substring(0, url.lastIndexOf('/') + 1)
	});
	run(() => {
		if ($object) {
			$object.position.x = x || position.x
			$object.position.y = y || position.y
			$object.position.z = z || position.z
			$object.receiveShadows = receiveShadows
			$object.rotationQuaternion = rotationQuaternion
			$object.rotation = rotation
			$object.isVisible = isVisible
			$object.renderOutline = renderOutline
			if (outlineColor) $object.outlineColor = outlineColor
			if (outlineWidth) $object.outlineWidth = outlineWidth
		}
	});
	run(() => {
		if (meshes) {
			meshes.forEach(mesh => {
				mesh.checkCollisions = checkCollisions
				if (scaling) mesh.scaling = scaling
			})
		}
	});
	run(() => {
		if ($parent && $object) {
			$object.parent = $parent
		}
	});
	run(() => {
		if (meshes) {
			meshes.forEach(mesh => {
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
					mesh.actionManager = new ActionManager($scene)
				} else if (mesh?.actionManager) {
					mesh.actionManager.dispose()
				}

				if (onPick) {
					onPickIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPickCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onPickIAction)) {
					mesh.actionManager.unregisterAction(onPickIAction)
					onPickIAction = null
				}

				if (onLeftPick) {
					onLeftPickIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onLeftPickCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onLeftPickIAction)) {
					mesh.actionManager.unregisterAction(onLeftPickIAction)
					onLeftPickIAction = null
				}

				if (onRightPick) {
					onRightPickIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onRightPickCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onRightPickIAction)) {
					mesh.actionManager.unregisterAction(onRightPickIAction)
					onRightPickIAction = null
				}

				if (onCenterPick) {
					onCenterPickIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onCenterPickCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onCenterPickIAction)) {
					mesh.actionManager.unregisterAction(onCenterPickIAction)
					onCenterPickIAction = null
				}

				if (onPickDown) {
					onPickDownIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPickDownCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onPickDownIAction)) {
					mesh.actionManager.unregisterAction(onPickDownIAction)
					onPickDownIAction = null
				}

				if (onDoublePick) {
					onDoublePickIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onDoublePickCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onDoublePickIAction)) {
					mesh.actionManager.unregisterAction(onDoublePickIAction)
					onDoublePickIAction = null
				}

				if (onPickUp) {
					onPickUpIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPickUpCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onPickUpIAction)) {
					mesh.actionManager.unregisterAction(onPickUpIAction)
					onPickUpIAction = null
				}

				if (onPickOut) {
					onPickOutIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPickOutCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onPickOutIAction)) {
					mesh.actionManager.unregisterAction(onPickOutIAction)
					onPickOutIAction = null
				}

				if (onLongPress) {
					onLongPressIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onLongPressCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onLongPressIAction)) {
					mesh.actionManager.unregisterAction(onLongPressIAction)
					onLongPressIAction = null
				}

				if (onPointerOver) {
					onPointerOverIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPointerOverCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onPointerOverIAction)) {
					mesh.actionManager.unregisterAction(onPointerOverIAction)
					onPointerOverIAction = null
				}

				if (onPointerOut) {
					onPointerOutIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onPointerOutCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onPointerOutIAction)) {
					mesh.actionManager.unregisterAction(onPointerOutIAction)
					onPointerOutIAction = null
				}

				if (onEveryFrame) {
					onEveryFrameIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onEveryFrameCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onEveryFrameIAction)) {
					mesh.actionManager.unregisterAction(onEveryFrameIAction)
					onEveryFrameIAction = null
				}

				if (onIntersectionEnter) {
					onIntersectionEnterIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onIntersectionEnterCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onIntersectionEnterIAction)) {
					mesh.actionManager.unregisterAction(onIntersectionEnterIAction)
					onIntersectionEnterIAction = null
				}

				if (onIntersectionExit) {
					onIntersectionExitIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onIntersectionExitCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onIntersectionExitIAction)) {
					mesh.actionManager.unregisterAction(onIntersectionExitIAction)
					onIntersectionExitIAction = null
				}

				if (onKeyDown) {
					onKeyDownIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onKeyDownCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onKeyDownIAction)) {
					mesh.actionManager.unregisterAction(onKeyDownIAction)
					onKeyDownIAction = null
				}

				if (onKeyUp) {
					onKeyUpIAction = mesh.actionManager.registerAction(
						new ExecuteCodeAction(ActionManager.OnPickTrigger, onPick, onKeyUpCondition),
					)
				} else if (mesh?.actionManager?.actions.includes(onKeyUpIAction)) {
					mesh.actionManager.unregisterAction(onKeyUpIAction)
					onKeyUpIAction = null
				}
			})
		}
	});
</script>

{@render children?.()}
