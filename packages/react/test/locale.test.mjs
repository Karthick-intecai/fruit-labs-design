import test from 'node:test';
import assert from 'node:assert/strict';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as fd from '../dist/index.js';

const h = React.createElement;

test('messages replace built-in text, English stays the default', () => {
  const pager = h(fd.Pagination, { pageCount: 3, defaultPage: 1 });
  assert.match(renderToStaticMarkup(pager), /aria-label="Next page"/);
  const hi = renderToStaticMarkup(h(fd.LocaleProvider, { messages: { 'Next page': 'अगला', 'Page {n}': 'पृष्ठ {n}' } }, pager));
  assert.match(hi, /aria-label="अगला"/);
  assert.match(hi, /aria-label="पृष्ठ 2"/);
});
