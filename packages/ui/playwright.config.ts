import {defineConfig, devices} from '@playwright/test';

const PORT = 3011;

// Against the built page of examples. `CHROMIUM=/usr/bin/chromium` takes a browser that is already there.
export default defineConfig({
	testDir: 'tests/browser',
	outputDir: 'test-results',
	workers: 1,
	reporter: 'list',
	use: {
		baseURL: `http://127.0.0.1:${PORT}`,
		launchOptions: {executablePath: process.env.CHROMIUM},
		timezoneId: 'Europe/Rome',
	},
	projects: [
		{name: 'desktop', use: {viewport: {width: 1280, height: 900}}, testIgnore: ['**/phone*.test.ts', '**/places.test.ts']},
		// With scrollbars that take room, as on Windows
		{name: 'scrollbars', use: {launchOptions: {executablePath: process.env.CHROMIUM, ignoreDefaultArgs: ['--hide-scrollbars']}}, testMatch: '**/places.test.ts'},
		{name: 'phone', use: {...devices['Pixel 7'], viewport: {width: 360, height: 740}}, testMatch: ['**/phone*.test.ts', '**/modals.test.ts', '**/floating.test.ts']},
	],
	webServer: {
		command: `vite build --logLevel error && vite preview --port ${PORT} --strictPort --host 127.0.0.1`,
		port: PORT,
		reuseExistingServer: false,
	},
});
