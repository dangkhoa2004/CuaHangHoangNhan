import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import vue from 'eslint-plugin-vue';

export default [
  { ignores: ['dist/**', 'node_modules/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    files: ['**/*.vue'],
    languageOptions: { parserOptions: { parser: tseslint.parser, extraFileExtensions: ['.vue'] } },
    rules: { 'no-irregular-whitespace': 'off' },
  },
  {
    languageOptions: {
      globals: { window: 'readonly', document: 'readonly', navigator: 'readonly', location: 'readonly', IntersectionObserver: 'readonly', MutationObserver: 'readonly', HTMLDialogElement: 'readonly', HTMLButtonElement: 'readonly', HTMLImageElement: 'readonly', TouchEvent: 'readonly', HTMLElement: 'readonly', KeyboardEvent: 'readonly', PointerEvent: 'readonly', Node: 'readonly', ParentNode: 'readonly', URL: 'readonly', getComputedStyle: 'readonly', console: 'readonly', process: 'readonly' },
    },
    rules: { 'no-irregular-whitespace': 'off' },
  },
];
