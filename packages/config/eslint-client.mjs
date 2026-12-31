import base from './eslint.mjs'

const workDir = path.resolve(import.meta.dirname)

/**
 * @type {import('eslint').Linter.Config[]}
 */
export default [
  ...base,
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@repo/db',
              message: 'Server package only available on server only.',
              allowTypeImports: true
            }
          ]
        }
      ]
    }
  }
]
