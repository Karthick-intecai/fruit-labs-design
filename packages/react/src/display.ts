'use client';
import * as React from 'react';
import type { AvatarGroupProps, AvatarProps, BadgeProps, CardProps, CountBadgeProps, DividerProps, GlassPanelProps, KbdProps, ListProps, ListRowProps, StatTileProps } from './types';
import { Icon, ic } from './icons';
import { cx, rest } from './utils';

// Element creation is left loose; the public prop types live in types.ts.
const h: any = React.createElement;

/* ---------- Display ---------- */
function Badge(props: BadgeProps) {
  var tone = props.tone || 'neutral';
  return h('span', { className: cx('fd-badge', tone !== 'neutral' && 'fd-badge--' + tone, props.className) }, props.dot && h('span', { className: 'fd-badge-dot' }), props.children);
}
function CountBadge(props: CountBadgeProps) { return h('span', { className: cx('fd-badge fd-badge--count', props.className), 'aria-label': props.label }, props.count > (props.max || 99) ? (props.max || 99) + '+' : props.count); }
var FRUITS = ['grape', 'tangerine', 'kiwi', 'plum', 'blueberry', 'cherry', 'lime'];
function initials(n) { return (n || '?').split(/\s+/).map(function (p) { return p[0]; }).slice(0, 2).join('').toUpperCase(); }
function Avatar(props: AvatarProps) {
  var size = props.size || 40, name = props.name || '';
  var color = props.color || 'var(--tile-' + FRUITS[((name.charCodeAt(0) || 0) + (name.charCodeAt(1) || 0)) % FRUITS.length] + ')';
  return h('span', { className: cx('fd-avatar', props.className), style: { '--s': size + 'px', background: color }, role: 'img', 'aria-label': name }, props.src ? h('img', { src: props.src, alt: '' }) : initials(name));
}
function AvatarGroup(props: AvatarGroupProps) {
  var list = props.people || [], max = props.max || 4;
  return h('div', { className: cx('fd-avatar-group', props.className) },
    list.slice(0, max).map(function (p: any, i) { return h(Avatar, { key: i, name: p.name || p, src: p.src, size: props.size || 36 }); }),
    list.length > max && h('span', { className: 'fd-avatar', style: { '--s': (props.size || 36) + 'px', background: 'var(--fill-2)', color: 'var(--label)' } }, '+' + (list.length - max)));
}
function Kbd(props: KbdProps) { return h('kbd', { className: cx('fd-kbd', props.className) }, props.children); }
function Divider(props: DividerProps) { return h('hr', { className: cx('fd-divider', props.className), style: props.style }); }
function Card(props: CardProps) {
  var o = rest(props, ['variant', 'title', 'subtitle', 'actions', 'className', 'as']);
  o.className = cx('fd-card', props.variant && 'fd-card--' + props.variant, props.className);
  return h(props.as || 'section', o,
    (props.title || props.actions) && h('header', { className: 'fd-card-header' }, h('div', { style: { flex: 1, minWidth: 0 } }, props.title && h('h3', { className: 'fd-card-title' }, props.title), props.subtitle && h('p', { className: 'fd-card-sub' }, props.subtitle)), props.actions),
    props.children);
}
function GlassPanel(props: GlassPanelProps) {
  var o = rest(props, ['strong', 'className', 'as']);
  o.className = cx('fd-glass', props.strong && 'fd-glass--strong', props.className);
  return h(props.as || 'div', o, props.children);
}
function List(props: ListProps) {
  return h('div', { className: cx('fd-list', props.className), style: props.style },
    props.header && h('div', { className: 'fd-list-head' }, props.header),
    h('div', { className: 'fd-list-body', role: 'list' }, props.children),
    props.footer && h('div', { className: 'fd-list-foot' }, props.footer));
}
function ListRow(props: ListRowProps) {
  var Tag = props.href ? 'a' : props.onClick ? 'button' : 'div';
  var o = { className: cx('fd-row', props.className), href: props.href, onClick: props.onClick };
  if (Tag === 'button') (o as any).type = 'button';
  return h('div', { role: 'listitem', className: 'fd-row-item' }, h(Tag, o,
    props.icon && h('span', { className: 'fd-row-tile', style: { background: props.iconColor || 'var(--tile-blueberry)' } }, ic(props.icon, 18)),
    h('span', { className: 'fd-row-main' },
      h('span', { className: 'fd-row-text' }, h('span', { className: 'fd-row-title' }, props.title), props.subtitle && h('span', { className: 'fd-row-sub' }, props.subtitle)),
      props.value !== undefined && h('span', { className: 'fd-row-value' }, props.value),
      props.trailing,
      (props.chevron || ((props.href || props.onClick) && props.chevron !== false)) && h(Icon, { name: 'chevronRight', size: 16, strokeWidth: 2.4, style: { color: 'var(--label-3)' } }))));
}
function StatTile(props: StatTileProps) {
  var up = props.trend !== 'down';
  return h('div', { className: cx('fd-stat', props.className) },
    h('span', { className: 'fd-stat-label' }, props.label),
    h('div', { className: 'fd-stat-row' }, h('span', { className: 'fd-stat-value' }, props.value),
      props.delta && h(Badge, { tone: props.good === false ? 'danger' : props.good === true ? 'success' : up ? 'success' : 'danger' }, (up ? '▲ ' : '▼ ') + props.delta)),
    props.footnote && h('span', { className: 'fd-stat-foot' }, props.footnote));
}

export { Avatar, AvatarGroup, Badge, Card, CountBadge, Divider, FRUITS, GlassPanel, Kbd, List, ListRow, StatTile, initials };
