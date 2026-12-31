import path from 'path'

const workDir = path.resolve(import.meta.dirname)

/**
 * @type {import('prettier').Config}
 */
export default {
  printWidth: 80,
  tabWidth: 20,
  singleQuote: true,
  jsxSingleQuote: true,
  semi: false,
  trailingComma: 'none',
  plugins: [
    path.join(
      workDir,
      './node_modules/prettier-plugin-tailwindcss/dist/index.mjs'
    )
  ]
}
