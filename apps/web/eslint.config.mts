import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import { importX } from 'eslint-plugin-import-x';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const sourceFiles = ['**/*.{js,mjs,cjs,ts,mts,cts,tsx}'];
const tsFiles = ['**/*.{ts,tsx,mts,cts}'];

export default defineConfig(
  //#region ignores
  {
    name: 'ignores',
    ignores: [
      'public/app/**',
      'node_modules/**',
      '.vite/**',
      '.storybook/**',
      'storybook-static/**',
      'eslint.config.mts',
      // Excluded from tsconfig / not yet linted with project service
      'src/app/tags.ts',
      'src/app/home/NendAd.tsx',
    ],
  },
  //#endregion
  //#region language
  {
    name: 'javascript',
    files: sourceFiles,
    extends: [js.configs.recommended],
  },
  {
    name: 'typescript',
    files: tsFiles,
    extends: [tseslint.configs.recommended],
    languageOptions: {
      parserOptions: {
        projectService: true,
        // @ts-expect-error import.meta.dirname が存在しない
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    name: 'react',
    files: sourceFiles,
    extends: [
      react.configs.flat.recommended,
      react.configs.flat['jsx-runtime'],
    ],
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  {
    name: 'react-hooks',
    files: sourceFiles,
    extends: [reactHooks.configs.flat.recommended],
  },
  //#endregion
  //#region import-x
  {
    name: 'import-x',
    files: sourceFiles,
    plugins: {
      'import-x': importX,
    },
    settings: {
      // `#app/*` と `@repo/*` を internal として扱う
      'import-x/internal-regex': '^(@repo/|#app/)',
    },
    rules: {
      'import-x/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
          ],
          pathGroups: [
            { pattern: '@repo/**', group: 'internal', position: 'before' },
            { pattern: '#app/**', group: 'internal' },
            {
              pattern: '*.{css,scss,sass}',
              patternOptions: { matchBase: true, nocomment: true },
              group: 'index',
              position: 'after',
            },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
          named: true,
          'newlines-between': 'always',
        },
      ],
    },
  },
  //#endregion
  //#region env
  {
    name: 'env-browser',
    files: sourceFiles,
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.serviceworker,
      },
    },
  },
  {
    name: 'env-node-scripts',
    files: ['scripts/**/*.{mts,ts}'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  //#endregion
  //#region overrides
  {
    name: 'overrides-typescript',
    files: tsFiles,
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/triple-slash-reference': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
      'no-empty': ['error', { allowEmptyCatch: true }],
    },
  },
  {
    name: 'overrides-react',
    files: sourceFiles,
    rules: {
      // TODO: 既存コードを直して recommended に戻す
      'react/prop-types': 'off',
      'react/display-name': 'off',
    },
  },
  {
    name: 'overrides-react-hooks',
    files: sourceFiles,
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      // TODO: 既存コードを直し、recommended に戻す
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/immutability': 'off',
      'react-hooks/use-memo': 'off',
      'react-hooks/refs': 'off',
      'react-hooks/purity': 'off',
      'react-hooks/globals': 'off',
      'react-hooks/preserve-manual-memoization': 'off',
      'react-hooks/static-components': 'off',
      'react-hooks/error-boundaries': 'off',
      'react-hooks/component-hook-factories': 'off',
      'react-hooks/gating': 'off',
      'react-hooks/incompatible-library': 'off',
      'react-hooks/config': 'off',
      'react-hooks/unsupported-syntax': 'off',
    },
  },
  //#endregion
  eslintConfigPrettier
);
