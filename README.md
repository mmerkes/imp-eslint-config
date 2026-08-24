# imp-eslint-config

Shared ESLint flat config for the imp ecosystem. `file:`-linked into consuming
repos the same way `imp-core` and `imp-core-ui` are.

## Usage

In a consumer's `package.json`:

```json
"devDependencies": {
  "imp-eslint-config": "file:../imp-eslint-config"
}
```

In `eslint.config.js`:

```js
// plain TypeScript (no React), e.g. imp-core
import { base } from 'imp-eslint-config'
export default base()

// React, e.g. imp-core-ui
import { react } from 'imp-eslint-config'
export default react()

// React + Vite app, e.g. imp-frontend, imp-content-creator-app
import { react } from 'imp-eslint-config'
export default react({ vite: true, ignores: ['src-tauri'] })
```

Both `base()` and `react()` accept `{ ignores }` to extend the default
`dist` ignore, and `react()` accepts `{ vite: true }` to add
`eslint-plugin-react-refresh`'s Vite rule set.
