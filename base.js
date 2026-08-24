import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import eslintConfigPrettier from 'eslint-config-prettier'
import { globalIgnores } from 'eslint/config'

// tseslint.configs.recommended already scopes itself to **/*.ts(x); js.configs.recommended
// applies to the whole JS family. Keep both unwrapped so plain .js files still get linted.
export const recommended = [js.configs.recommended, ...tseslint.configs.recommended, eslintConfigPrettier]

export function base({ ignores = [], globals } = {}) {
  return tseslint.config([
    globalIgnores(['dist', ...ignores]),
    ...recommended,
    {
      languageOptions: {
        ecmaVersion: 2020,
        ...(globals ? { globals } : {}),
      },
    },
  ])
}
