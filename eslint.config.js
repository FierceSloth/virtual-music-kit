import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      globals: globals.browser,
      ecmaVersion: 2024,
      sourceType: 'module',
    },
    plugins: {
      prettier: prettierPlugin,
    },
    extends: [js.configs.recommended, prettier],
    rules: {
      'prettier/prettier': 'warn',
    },
  },
]);
