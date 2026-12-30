import { sveltepress } from '@sveltepress/vite'
import path from 'path'
import { defaultTheme } from '@sveltepress/theme-default'
import adapter from '@sveltejs/adapter-static'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import navbar from './config/navbar.ts'
import sidebar from './config/sidebar.ts'

/** @type {import('vite').UserConfig} */
const config = {
	plugins: [
		sveltepress({
			theme: defaultTheme({
				navbar,
				sidebar,
				logo: '/svelte-babylon-logo.png',
				github: 'https://github.com/Myrmod/svelte-babylon',
				twitter: 'https://twitter.com/myrmod',
			}),
			siteConfig: {
				title: 'Svelte-Babylon',
				description:
					'The documentation of the npm library "svelte-babylon", which can be used to create web-based 3D applications.',
			},
			// SvelteKit 3 no longer reads svelte.config.js; its options live here.
			svelteKitOptions: {
				preprocess: vitePreprocess(),
				adapter: adapter(),
				// Babylon objects are intentionally created once from initial prop
				// values; silence the resulting non-reactive-read hints.
				onwarn: (warning, handler) => {
					if (warning.code === 'state_referenced_locally') return
					handler(warning)
				},
				prerender: {
					entries: ['*'],
				},
			},
		}),
	],
	server: {
		port: 3000,
	},
	resolve: {
		alias: {
			'svelte-babylon': path.resolve('src/lib'),
			$docs: path.resolve('src/docs'),
			$routes: path.resolve('src/routes'),
			$examples: path.resolve('src/examples'),
		},
	},
	define: {
		'process.env.VITE_BUILD_TIME': JSON.stringify(new Date().toISOString()),
	},
}

export default config
