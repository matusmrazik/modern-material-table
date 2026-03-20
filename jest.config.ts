import { defineConfig } from 'jest';
import { createDefaultPreset } from 'ts-jest';

export default defineConfig({
	roots: ['./tests'],
	setupFilesAfterEnv: ['./tests/setupTests.ts'],
	preset: 'ts-jest',
	testEnvironment: 'jsdom',
	transform: {
		...createDefaultPreset().transform,
	},
	testMatch: '**/*.(spec|test).ts?(x)',
	verbose: true,
	passWithNoTests: true,
	collectCoverage: true,
	collectCoverageFrom: ['./src/**/*.{ts,tsx}'],
	coverageDirectory: './tests/coverage',
	coverageReporters: ['json', 'html', 'lcov'],
	coverageThreshold: {
		global: {
			statements: 80,
		},
	},
});
