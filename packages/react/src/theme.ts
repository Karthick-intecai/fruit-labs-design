'use client';
import * as React from 'react';
import type { ThemeProviderProps } from './types';
import { cx } from './utils';

// Element creation is left loose; the public prop types live in types.ts.
const h: any = React.createElement;
const useState = React.useState;
const useEffect = React.useEffect;

/* ---------- Theme ---------- */
function ThemeProvider(props: ThemeProviderProps) {
  var theme = props.theme || 'system';
  useEffect(function () {
    var el = document.documentElement;
    if (theme === 'system') {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var apply = function () { el.setAttribute('data-theme', mq.matches ? 'dark' : 'light'); };
      apply(); mq.addEventListener('change', apply);
      return function () { mq.removeEventListener('change', apply); };
    }
    el.setAttribute('data-theme', theme);
  }, [theme]);
  return h('div', { className: cx('fd-root', props.className), style: props.style }, props.children);
}
function useTheme() {
  var s = useState(function () { return typeof document !== 'undefined' ? document.documentElement.getAttribute('data-theme') || 'light' : 'light'; });
  var set = function (t) { document.documentElement.setAttribute('data-theme', t); s[1](t); };
  return [s[0], set];
}

export { ThemeProvider, useTheme };
