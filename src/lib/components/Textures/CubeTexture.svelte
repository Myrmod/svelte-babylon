<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial.js'
	import { CubeTexture } from '@babylonjs/core/Materials/Textures/cubeTexture.js'
	import { Texture } from '@babylonjs/core/Materials/Textures/texture.js'
	import type { Scene } from '@babylonjs/core/scene'
	import type { Nullable } from '@babylonjs/core/types'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const parent = getContext<Writable<StandardMaterial>>('material')

	if (!($parent instanceof StandardMaterial)) {
		throw new Error('CubeTexture requires a parent of StandardMaterial')
	}


	interface Props {
		rootUrl?: string;
		textureTarget?: 
		| 'ambientTexture'
		| 'bumpTexture'
		| 'diffuseTexture'
		| 'emissiveTexture'
		| 'lightmapTexture'
		| 'opacityTexture'
		| 'reflectionTexture'
		| 'refractionTexture'
		| 'specularTexture';
		noMipmap?: boolean;
		invertZ?: boolean;
		onLoad?: Nullable<() => void>;
		onError?: Nullable<(message: string, exception: any) => void>;
		format?: number;
		extensions?: Array<string>;
		files?: Array<string>;
		prefiltered?: boolean;
		forcedExtension?: any;
		createPolynomoals?: boolean;
		lodScale?: number;
		lodOffset?: number;
		loaderOptions?: any;
		wrapR?: number;
		wrapU?: number;
		wrapV?: number;
		coordinatesMode?: number;
		children?: import('svelte').Snippet;
	}

	let {
		rootUrl = '/',
		textureTarget = 'reflectionTexture',
		noMipmap = undefined,
		invertZ = undefined,
		onLoad = undefined,
		onError = undefined,
		format = undefined,
		extensions = undefined,
		files = undefined,
		prefiltered = undefined,
		forcedExtension = undefined,
		createPolynomoals = undefined,
		lodScale = undefined,
		lodOffset = undefined,
		loaderOptions = undefined,
		wrapR = 1,
		wrapU = 1,
		wrapV = 1,
		coordinatesMode = Texture.EXPLICIT_MODE,
		children
	}: Props = $props();

	export const texture = createReactiveContext(
		'texture',
		new CubeTexture(
			rootUrl,
			$scene,
			extensions,
			noMipmap,
			files,
			onLoad,
			onError,
			format,
			prefiltered,
			forcedExtension,
			createPolynomoals,
			lodScale,
			lodOffset,
			loaderOptions,
		),
	)

	onMount(() => {
		$parent[textureTarget] = $texture
	})

	onDestroy(() => {
		$parent[textureTarget] = null
		$texture.dispose()
	})

	run(() => {
		if ($texture && $parent && $parent[textureTarget]) {
			$texture.wrapR = wrapR
			$texture.wrapU = wrapU
			$texture.wrapV = wrapV
			$texture.invertZ = invertZ
			$texture.coordinatesMode = coordinatesMode
		}
	});
</script>

{@render children?.()}
