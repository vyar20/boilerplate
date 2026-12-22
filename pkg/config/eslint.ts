import js from '@eslint/js'
import { type Linter } from 'eslint'
import ts from 'typescript-eslint'

export const config: Linter.Config[] = [
  js.configs.recommended,
  ...ts.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: import.meta.dirname
      }
    },
    rules: {}
  }
]
