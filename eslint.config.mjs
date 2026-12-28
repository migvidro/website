// ESLint looks for likely mistakes in the code.
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default defineConfig(
  // Generated folders, not our code.
  { ignores: ['dist/', '.astro/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  // Scripts run in Node.js, which provides these names.
  {
    files: ['scripts/**'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly' } },
  },
  // Accessibility rules, such as requiring names on icon links.
  astro.configs['jsx-a11y-recommended'],
);
