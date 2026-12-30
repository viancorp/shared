import {sveltekit} from '@sveltejs/kit/vite';
import {defineConfig} from 'vitest/config';

// The kit app in src/routes is only the page of examples. The library is src/lib.
export default defineConfig({
	plugins: [
		sveltekit(),
	],
	build: {
		// As the README promises. vite's own default starts at Safari 16.4.
		target: ['safari15.4', 'chrome98', 'edge98', 'firefox94'],
	},
	test: {
		include: ['tests/unit/**/*.test.ts'],
		// With summer time, for the calendar
		env: {TZ: 'Europe/Rome'},
	},
});
