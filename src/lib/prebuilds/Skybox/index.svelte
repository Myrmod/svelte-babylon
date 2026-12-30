<script lang="ts">
	import { run } from 'svelte/legacy';

	import { TextureTargets } from '#lib/types/enums/TextureTargets'
	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { StandardMaterial as SMaterial } from '@babylonjs/core/Materials/standardMaterial.js'
	import { Texture } from '@babylonjs/core/Materials/Textures/texture.js'
	import { Color3 } from '@babylonjs/core/Maths/math.color'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder.js'
	import type { Scene } from '@babylonjs/core/scene'
	import { getContext, onDestroy } from 'svelte'
	import { CubeTexture, StandardMaterial } from 'svelte-babylon'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')

	interface Props {
		name?: string;
		files?: Array<string>;
		rootUrl?: any;
		receiveShadows?: boolean;
		options?: any;
		diffuseColor?: any;
		specularColor?: any;
		scaling?: any;
		object?: any;
		position?: any;
		x?: number;
		y?: number;
		z?: number;
		checkCollisions?: boolean;
		children?: import('svelte').Snippet;
	}

	let {
		name = 'Skybox',
		files = undefined,
		rootUrl = undefined,
		receiveShadows = false,
		options = {
		size: 1000,
	} as Parameters<typeof MeshBuilder.CreateBox>[1],
		diffuseColor = new Color3(0, 0, 0),
		specularColor = new Color3(0, 0, 0),
		scaling = new Vector3(1, 1, 1),
		object = $bindable(),
		position = Vector3.Zero(),
		x = undefined,
		y = undefined,
		z = undefined,
		checkCollisions = false,
		children
	}: Props = $props();

	object ??= createReactiveContext('object', MeshBuilder.CreateBox(name, options, $scene))


	$object.material = new SMaterial(`${name}-material`, $scene)


	onDestroy(() => {
		$object.dispose()
	})

	run(() => {
		if ($object) {
			$object.position.x = x || position.x
			$object.position.y = y || position.y
			$object.position.z = z || position.z
			$object.receiveShadows = receiveShadows
			$object.checkCollisions = checkCollisions
			$object.scaling = scaling
		}
	});
</script>

<StandardMaterial backfaceCulling={false} {diffuseColor} {specularColor}>
	{#if rootUrl || files?.length}
		<CubeTexture
			textureTarget={TextureTargets.REFLECTION}
			coordinatesMode={Texture.SKYBOX_MODE}
			{files}
			{rootUrl}
		/>
	{/if}
</StandardMaterial>

{@render children?.()}
