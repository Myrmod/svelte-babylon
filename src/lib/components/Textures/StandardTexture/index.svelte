<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createReactiveContext } from '#lib/utils/createReactiveContext'
	import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial.js'
	import { Texture } from '@babylonjs/core/Materials/Textures/texture.js'
	import type { Scene } from '@babylonjs/core/scene'
	import type { Nullable } from '@babylonjs/core/types'
	import { getContext, onDestroy, onMount } from 'svelte'
	import type { Writable } from 'svelte/store'

	const scene = getContext<Writable<Scene>>('scene')
	const parent = getContext<Writable<StandardMaterial>>('material')

	if (!($parent instanceof StandardMaterial)) {
		throw new Error('StandardTexture requires a parent of StandardMaterial')
	}


	interface Props {
		url: string;
		textureTarget: 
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
		invertY?: boolean;
		invertZ?: boolean;
		samplingMode?: number;
		onLoad?: Nullable<() => void>;
		onError?: Nullable<(message: string, exception: any) => void>;
		buffer?: Nullable<
		string | ArrayBuffer | ArrayBufferView | HTMLImageElement | Blob | ImageBitmap
	>;
		deleteBuffer?: boolean;
		format?: number;
		mimeType?: string;
		loaderOptions?: any;
		uAng?: number;
		uOffset?: number;
		uRotationCenter?: number;
		uScale?: number;
		vAng?: number;
		vOffset?: number;
		vRotationCenter?: number;
		vScale?: number;
		wAng?: number;
		wRotationCenter?: number;
		wrapR?: number;
		wrapU?: number;
		wrapV?: number;
		coordinatesMode?: number;
		children?: import('svelte').Snippet;
	}

	let {
		url,
		textureTarget,
		noMipmap = undefined,
		invertY = undefined,
		invertZ = undefined,
		samplingMode = undefined,
		onLoad = undefined,
		onError = undefined,
		buffer = undefined,
		deleteBuffer = undefined,
		format = undefined,
		mimeType = undefined,
		loaderOptions = undefined,
		uAng = 0,
		uOffset = 0,
		uRotationCenter = 0,
		uScale = 1,
		vAng = 0,
		vOffset = 0,
		vRotationCenter = 0,
		vScale = 1,
		wAng = 0,
		wRotationCenter = 0,
		wrapR = 1,
		wrapU = 1,
		wrapV = 1,
		coordinatesMode = Texture.EXPLICIT_MODE,
		children
	}: Props = $props();

	export const texture = createReactiveContext(
		'texture',
		new Texture(
			url,
			$scene,
			noMipmap,
			invertY,
			samplingMode,
			onLoad,
			onError,
			buffer,
			deleteBuffer,
			format,
			mimeType,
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
			$texture.uAng = uAng
			$texture.uOffset = uOffset
			$texture.uRotationCenter = uRotationCenter
			$texture.uScale = uScale
			$texture.vAng = vAng
			$texture.vOffset = vOffset
			$texture.vRotationCenter = vRotationCenter
			$texture.vScale = vScale
			$texture.wAng = wAng
			$texture.wRotationCenter = wRotationCenter
			$texture.wrapR = wrapR
			$texture.wrapU = wrapU
			$texture.wrapV = wrapV
			$texture.invertZ = invertZ
			$texture.coordinatesMode = coordinatesMode
		}
	});
</script>

{@render children?.()}
