import base from './eslint.mjs'

/**
 * @type {import('eslint').Linter.Config[]}
 */
export default [
  ...base,
  {
    files: ['**/*.{ts,jsx}'],
    plugins: { base },
    rules: {
      '@typescript-eslint/no-restricted-imports': [
        'error',
        // https://typescript-eslint.io/rules/no-restricted-imports
        {
          paths: [
            {
              name: '@repo/api/api',
              message: '@repo/api/api only available on server.',
              allowTypeImports: true
            },
            {
              name: '@repo/auth/auth',
              message: '@repo/auth/auth only available on server.',
              allowTypeImports: true
            },
            {
              name: '@repo/db',
              message: '@repo/db only available on server.',
              allowTypeImports: true
            },
            {
              name: '@repo/env',
              message: '@repo/env only available on server.',
              allowTypeImports: true
            },
            {
              name: '@repo/utils/server-utils',
              message: '@repo/utils/server-utils only available on server.',
              allowTypeImports: true
            }
          ]
        }
      ]
    }
  }
]
