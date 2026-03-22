import typescriptPlugin from '@rollup/plugin-typescript';
import { defineConfig } from 'rollup';

export default defineConfig({
	input: './src/index.ts',
	output: [
		{
			file: './dist/index.js',
			format: 'commonjs',
			sourcemap: true,
			exports: 'named',
		},
		{
			file: './dist/index.es.js',
			format: 'esm',
			sourcemap: true,
			exports: 'named',
		},
	],
	external: [
		/^react(\/.*)?$/,
		/^react-dom(\/.*)?$/,
		/^@mui\/material(\/.*)?$/,
		/^@mui\/icons-material(\/.*)?/,
		/^@emotion\/react(\/.*)?$/,
		/^@emotion\/styled(\/.*)?$/,
	],
	plugins: [
		typescriptPlugin({
			exclude: ['**/*.config.ts', './tests/**'],
		}),
	],
});
