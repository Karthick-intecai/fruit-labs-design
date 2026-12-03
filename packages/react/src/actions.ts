'use client';
import * as React from 'react';
import { useLocale } from './locale';
import type { ButtonProps, IconButtonProps, SpinnerProps } from './types';
import { ic } from './icons';
import { cx, rest } from './utils';

// Element creation is left loose; the public prop types live in types.ts.
const h: any = React.createElement;

/* ---------- Actions ---------- */
function Spinner(props: SpinnerProps) {
  const { t: tr } = useLocale();
  var size = props.size || 22;
  return h('svg', { className: cx('fd-spinner', props.className), width: size, height: size, viewBox: '0 0 24 24', role: 'img', 'aria-label': props.label || tr('Loading') },
    h('circle', { cx: 12, cy: 12, r: 9, fill: 'none', stroke: 'var(--fill-2)', strokeWidth: 3 }),
    h('path', { d: 'M12 3a9 9 0 0 1 9 9', fill: 'none', stroke: props.color || 'var(--accent)', strokeWidth: 3, strokeLinecap: 'round' }));
}
function Button(props: ButtonProps) {
  var variant = props.variant || 'filled', size = props.size || 'md';
  var Tag = props.href ? 'a' : 'button';
  var o = rest(props, ['variant', 'size', 'icon', 'iconRight', 'loading', 'block', 'className']);
  if (Tag === 'button' && !o.type) o.type = 'button';
  if (props.loading) { o['aria-busy'] = 'true'; o.disabled = true; }
  o.className = cx('fd-btn', 'fd-btn--' + variant, size !== 'md' && 'fd-btn--' + size, props.block && 'fd-btn--block', variant === 'glass' && 'fd-glass', props.className);
  var is = size === 'lg' ? 20 : size === 'sm' ? 15 : 17;
  return h(Tag, o, props.loading ? h(Spinner, { size: is, color: 'currentColor' }) : props.icon && ic(props.icon, is), props.children, props.iconRight && ic(props.iconRight, is));
}
function IconButton(props: IconButtonProps) {
  var variant = props.variant || 'gray', size = props.size || 'md';
  var o = rest(props, ['variant', 'size', 'icon', 'label', 'className']);
  o.type = o.type || 'button'; o['aria-label'] = props.label;
  o.className = cx('fd-icon-btn', 'fd-icon-btn--' + variant, size !== 'md' && 'fd-icon-btn--' + size, variant === 'glass' && 'fd-glass', props.className);
  if (variant === 'glass') o.style = Object.assign({ color: 'var(--label)' }, props.style);
  return h('button', o, ic(props.icon, size === 'sm' ? 16 : size === 'lg' ? 24 : 20));
}

export { Button, IconButton, Spinner };
