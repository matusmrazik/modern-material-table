import jsEslint from '@eslint/js';
import prettier from 'eslint-plugin-prettier/recommended';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import { defineConfig, globalIgnores } from 'eslint/config';
import { version as reactVersion } from 'react/package.json';
import tsEslint from 'typescript-eslint';

export default defineConfig([
	globalIgnores(['node_modules', 'dist', 'tests/coverage']),
	{
		files: ['**/*.{ts,tsx}'],
		extends: [
			jsEslint.configs.recommended,
			...tsEslint.configs.recommended,
			reactPlugin.configs.flat.recommended,
			reactHooksPlugin.configs.flat.recommended,
			prettier,
		],
		settings: {
			react: {
				version: reactVersion,
			},
		},
		rules: {
			'no-console': 'warn',
			'eqeqeq': 'error',
			'react/react-in-jsx-scope': 'off',
			'react/no-array-index-key': 'error',
			'react/self-closing-comp': ['error', { component: true, html: true }],
			'react/prop-types': 'off',
			'@typescript-eslint/consistent-type-assertions': [
				'error',
				{ assertionStyle: 'as', objectLiteralTypeAssertions: 'never', arrayLiteralTypeAssertions: 'never' },
			],
		},
	},
]);
