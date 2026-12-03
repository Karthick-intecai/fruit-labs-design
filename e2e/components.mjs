import { readFileSync } from 'node:fs';
export const components = JSON.parse(readFileSync(new URL('../apps/web/src/content/components.json', import.meta.url), 'utf8'));
