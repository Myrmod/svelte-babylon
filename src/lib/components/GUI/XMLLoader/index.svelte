<script lang="ts">
	import { run } from 'svelte/legacy';

	import { Texture } from '@babylonjs/core/Materials/Textures/texture.js'
	import type { Scene } from '@babylonjs/core/scene.js'
	import { AdvancedDynamicTexture } from '@babylonjs/gui/2D/advancedDynamicTexture.js'
	import { XmlLoader } from '@babylonjs/gui/2D/xmlLoader.js'
	import { createEventDispatcher, getContext, onDestroy } from 'svelte'
	import type { Writable } from 'svelte/store'

	const dispatch = createEventDispatcher()

	const scene = getContext<Writable<Scene>>('scene')

	

	
	interface Props {
		name?: string;
		foreground?: boolean;
		sampling?: Parameters<typeof AdvancedDynamicTexture.CreateFullscreenUI>[3];
		adaptiveScaling?: boolean;
		/**
	 * url to the xml file
	 */
		src: string;
		/**
	 * set this to null if you don't want to attach the xml to a texture
	 */
		texture?: any;
	}

	let {
		name = 'GUI',
		foreground = true,
		sampling = Texture.BILINEAR_SAMPLINGMODE,
		adaptiveScaling = false,
		src,
		texture = AdvancedDynamicTexture.CreateFullscreenUI(
		name,
		foreground,
		$scene,
		sampling,
		adaptiveScaling,
	)
	}: Props = $props();

	// @ts-expect-error Svelte's top-level `this` has no type annotation (noImplicitThis); it is passed as the XmlLoader callback scope.
	export const xmlLoader = new XmlLoader(this)

	onDestroy(() => {
		texture.dispose()
		xmlLoader.dispose()
	})

	run(() => {
		if (xmlLoader) {
			xmlLoader.loadLayout(
				src,
				texture,
				() => dispatch('success', xmlLoader),
				() => {
					console.warn('error in XMLLoader', xmlLoader)
					dispatch('error', xmlLoader)
				},
			)
		}
	});
</script>
