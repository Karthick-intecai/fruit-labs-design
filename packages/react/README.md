# @fruit-labs/design

Calm, glassy, rounded React components and CSS, light and dark. 111 components, including agent and chat UI.

**Docs:** https://design.fruitlabs.online

```bash
npx @fruit-labs/design init     # or: npm install @fruit-labs/design
```

```jsx
import { Button } from '@fruit-labs/design';
import '@fruit-labs/design/tokens.css';
import '@fruit-labs/design/styles.css';
```

- React 18 or newer. Types included.
- Dark mode follows the system, or set `data-theme="dark"` on `<html>`.
- Translations and right-to-left: `<LocaleProvider locale="ar" dir="rtl" messages={{ ... }}>`.
- Without a bundler: `@fruit-labs/design/umd` (React from `window.React`).

[Source and changelog](https://github.com/fruit-labs-org/fruit-labs-design). Code is MIT © Fruit Labs; the Fruit names and logo are not covered.

Designed and developed by [Vishwanath](https://github.com/ms-vishwanath), open-source contributor.
