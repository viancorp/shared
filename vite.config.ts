import {sveltekit} from '@sveltejs/kit/vite';
import {defineConfig} from 'vitest/config';

// The kit app in src/routes is only the page of examples. The library is src/lib.
export default defineConfig({
	plugins: [
		sveltekit(),
	],
	build: {
		// Also the staff's older iPads: vite's own default starts at Safari 16.4.
		target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
	},
	test: {
		include: ['tests/unit/**/*.test.ts'],
		// With summer time, for the calendar
		env: {TZ: 'Europe/Rome'},
	},
});
