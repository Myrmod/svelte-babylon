<script lang="ts">
	import { run } from 'svelte/legacy';

	import ArcRotateCamera from '#lib/components/Cameras/ArcRotateCamera/index.svelte'
	import Canvas from '#lib/components/Canvas/index.svelte'
	import GUI from '#lib/components/GUI/index.svelte'
	import InputText from '#lib/components/GUI/InputText/index.svelte'
	import Scene from '#lib/components/Scene/index.svelte'

	let value = $state('')
	run(() => {
		if (value) {
			console.log(value)
		}
	});
</script>

<Canvas>
	<Scene>
		<ArcRotateCamera />
		<GUI>
			<InputText bind:value width="100px" height="30px" />
		</GUI>
	</Scene>
</Canvas>
