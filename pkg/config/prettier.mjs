import * as prettierTailwindcss from 'prettier-plugin-tailwindcss'
/**
 * @type {import('prettier'.Config)}
 */
export default {
  printWidth: 80,
  tabWidth: 2,
  semi: false,
  trailingComma: 'none',
  singleQuote: true,
  jsxSingleQuote: true,
  plugins: [prettierTailwindcss]
}
