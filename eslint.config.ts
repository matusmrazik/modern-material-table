import jsEslint from '@eslint/js';
import prettier from 'eslint-plugin-prettier/recommended';
import reactPlugin from 'eslint-plugin-react';
import { defineConfig, globalIgnores } from 'eslint/config';
import { version as reactVersion } from 'react/package.json';
import tsEslint from 'typescript-eslint';

export default defineConfig([
	globalIgnores(['node_modules', 'dist']),
	{
		files: ['**/*.{ts,tsx}'],
		extends: [
			jsEslint.configs.recommended,
			...tsEslint.configs.recommended,
			reactPlugin.configs.flat.recommended,
			prettier,
		],
		settings: {
			react: {
				version: reactVersion,
			},
		},
	},
	{
		rules: {
			'no-console': 'warn',
			'react/react-in-jsx-scope': 'off',
		},
	},
]);
