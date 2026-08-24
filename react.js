import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'
import { recommended } from './base.js'

export function react({ ignores = [], vite = false } = {}) {
  return tseslint.config([
    globalIgnores(['dist', ...ignores]),
    ...recommended,
    reactHooks.configs['recommended-latest'],
    ...(vite ? [reactRefresh.configs.vite] : []),
    {
      languageOptions: {
        ecmaVersion: 2020,
        globals: globals.browser,
      },
    },
  ])
}
