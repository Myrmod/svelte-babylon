<script lang="ts">
	import degreeToRadians from '#lib/utils/Math/degreeToRadians'
	import { Color3 } from '@babylonjs/core/Maths/math.color'
	import { Vector3 } from '@babylonjs/core/Maths/math.vector'
	import type { Mesh } from '@babylonjs/core/Meshes/mesh.js'
	import StandardMaterial from 'svelte-babylon/components/Materials/StandardMaterial/index.svelte'
	import Box from 'svelte-babylon/components/Objects/Box/index.svelte'
	import Cylinder from 'svelte-babylon/components/Objects/Cylinder/index.svelte'
	import Plane from 'svelte-babylon/components/Objects/Plane/index.svelte'
	import type { Snippet } from 'svelte'
	import type { Writable } from 'svelte/store'

	interface Props {
		platform?: Writable<Mesh>
		screen?: Writable<Mesh>
		position?: Vector3
		name?: string
		/**
		 * rotation in degree
		 */
		rotation?: number
		children?: Snippet
		screenContent?: Snippet
		screenMaterial?: Snippet
	}

	let {
		platform = $bindable(),
		screen = $bindable(),
		position = Vector3.Zero(),
		name = 'Platform',
		rotation = 0,
		children,
		screenContent,
		screenMaterial,
	}: Props = $props()
</script>

<Cylinder
	bind:object={platform}
	{position}
	rotation={new Vector3(0, degreeToRadians(rotation), 0)}
	{name}
	options={{
		height: 1,
		diameterBottom: 10,
		diameterTop: 8,
	}}
	checkCollisions
	receiveShadows
>
	{#if children}
		{@render children()}
	{:else}
		<Box
			name={`${name}-Screen`}
			position={new Vector3(1, 3, 1)}
			rotation={new Vector3(0, Math.PI / 4, 0)}
			options={{
				width: 16 / 5,
				height: 9 / 5,
				depth: 0.25,
			}}
			bind:object={screen}
			checkCollisions
		>
			<StandardMaterial diffuseColor={Color3.Black()} />
			{#if screenContent}
				{@render screenContent()}
			{:else}
				<Plane
					options={{
						width: 16 / 5.2,
						height: 9 / 5.2,
					}}
					position={new Vector3(0, 0, -0.13)}
					checkCollisions
				>
					{@render screenMaterial?.()}
				</Plane>
			{/if}
		</Box>
	{/if}
</Cylinder>
