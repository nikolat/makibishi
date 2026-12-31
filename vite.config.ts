import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

// https://vite.dev/config/
export default defineConfig({
	base: './',
	plugins: [svelte(), cssInjectedByJsPlugin()],
	build: {
		rollupOptions: {
			output: {
				entryFileNames: 'makibishi.js',
				format: 'iife'
			}
		}
	}
});
