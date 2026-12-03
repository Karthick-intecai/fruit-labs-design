'use client';
import * as React from 'react';
import { useLocale } from './locale';
import type { CodeBlockProps, CopyButtonProps, LinkProps, TimelineProps } from './types';
import { IconButton, Spinner } from './actions';
import { Icon } from './icons';
import { cx, rest } from './utils';

// Element creation is left loose; the public prop types live in types.ts.
const h: any = React.createElement;
const useState = React.useState;

/* ---------- Content ---------- */
function Link(props: LinkProps) { var o = rest(props, ['className', 'external']); o.className = cx('fd-link', props.className); if (props.external) { o.target = '_blank'; o.rel = 'noopener noreferrer'; } return h('a', o, props.children, props.external && h(Icon, { name: 'link', size: 14 })); }
function CopyButton(props: CopyButtonProps) {
  const { t: tr } = useLocale();
  var s = useState(false);
  return h(IconButton, { icon: s[0] ? 'check' : 'copy', label: s[0] ? tr('Copied') : (props.label || tr('Copy')), size: 'sm', variant: props.variant || 'plain', className: props.className,
    onClick: function () { try { navigator.clipboard.writeText(props.text); } catch (e) {} s[1](true); setTimeout(function () { s[1](false); }, 1500); } });
}
function CodeBlock(props: CodeBlockProps) {
  return h('figure', { className: cx('fd-code', props.className) },
    h('figcaption', { className: 'fd-code-head' }, h('span', null, props.title || props.language || 'code'), h(CopyButton, { text: props.code || '' })),
    h('pre', null, h('code', null, props.code)));
}
function Timeline(props: TimelineProps) {
  return h('ol', { className: cx('fd-timeline', props.className) }, (props.items || []).map(function (it, i) {
    return h('li', { key: i, className: 'fd-tl-item fd-tl-item--' + (it.status || 'done') },
      h('span', { className: 'fd-tl-dot' }, it.status === 'running' ? h(Spinner, { size: 14, color: 'var(--accent)' }) : it.status === 'error' ? h(Icon, { name: 'xmark', size: 11, strokeWidth: 3 }) : it.status === 'pending' ? null : h(Icon, { name: 'check', size: 11, strokeWidth: 3 })),
      h('div', { className: 'fd-tl-body' }, h('div', { className: 'fd-tl-title' }, it.title, it.time && h('span', { className: 'fd-tl-time' }, it.time)), it.description && h('div', { className: 'fd-tl-desc' }, it.description)));
  }));
}

export { CodeBlock, CopyButton, Link, Timeline };
