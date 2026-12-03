'use client';
import * as React from 'react';
import { useLocale } from './locale';
import type { ContextMenuProps, HoverCardProps, MenubarProps } from './types';
import { Menu } from './overlays';
import { cx, useOutside } from './utils';

// Element creation is left loose; the public prop types live in types.ts.
const h: any = React.createElement;
const useState = React.useState;
const useEffect = React.useEffect;
const useRef = React.useRef;

/* ---------- More overlays ---------- */
function ContextMenu(props: ContextMenuProps) {
  const { t: tr } = useLocale();
  var posS = useState(null), pos = posS[0], setPos = posS[1], ref = useRef(null), box = useRef(null), wS = useState(0);
  useOutside(ref, !!pos, function () { setPos(null); });
  useEffect(function () { if (box.current) wS[1](box.current.getBoundingClientRect().width); }, []);
  function clampX(x) { var w = wS[0] || (box.current ? box.current.getBoundingClientRect().width : 0); return w ? Math.max(0, Math.min(x, w - 232)) : x; }
  return h('div', { ref: box, className: cx('fd-context', props.className), style: Object.assign({ position: 'relative' }, props.style), onContextMenu: function (e) { e.preventDefault(); var r = e.currentTarget.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top }); } },
    props.children,
    (pos || props.defaultOpen) && h('div', { ref: ref, style: { position: 'absolute', left: clampX(pos ? pos.x : (props.defaultPosition || { x: 24 }).x), top: pos ? pos.y : (props.defaultPosition || { y: 24 }).y, zIndex: 'var(--z-dropdown)' } }, h(Menu, { items: (props.items || []).map(function (it: any) { return typeof it === 'object' && it.onSelect ? Object.assign({}, it, { onSelect: function () { it.onSelect(); setPos(null); } }) : it; }), label: props.label || tr('Context menu') })));
}
function HoverCard(props: HoverCardProps) {
  var st = useState(!!props.defaultOpen), t = useRef(null);
  function show() { clearTimeout(t.current); t.current = setTimeout(function () { st[1](true); }, props.openDelay || 300); }
  function hide() { clearTimeout(t.current); t.current = setTimeout(function () { st[1](false); }, 150); }
  return h('span', { className: 'fd-anchor', onMouseEnter: show, onMouseLeave: hide, onFocus: show, onBlur: hide }, props.trigger,
    st[0] && h('div', { className: 'fd-popover fd-float', role: 'dialog', 'aria-label': props.label, style: { width: props.width || 300 } }, props.children));
}
function Menubar(props: MenubarProps) {
  const { t: tr } = useLocale();
  var openS = useState(null), open = openS[0], setOpen = openS[1], ref = useRef(null);
  useOutside(ref, open !== null, function () { setOpen(null); });
  return h('div', { ref: ref, role: 'menubar', 'aria-label': props.label || tr('Menu bar'), className: cx('fd-menubar', props.className) }, (props.menus || []).map(function (m, i) {
    return h('div', { key: i, className: 'fd-anchor' },
      h('button', { type: 'button', role: 'menuitem', 'aria-haspopup': 'menu', 'aria-expanded': open === i ? 'true' : 'false', className: cx('fd-menubar-item', open === i && 'fd-menubar-item--open'), onClick: function () { setOpen(open === i ? null : i); }, onMouseEnter: function () { if (open !== null) setOpen(i); } }, m.label),
      open === i && h('div', { className: 'fd-float' }, h(Menu, { label: m.label, items: (m.items || []).map(function (it: any) { return typeof it === 'object' && it.label ? Object.assign({}, it, { onSelect: function () { if (it.onSelect) it.onSelect(); setOpen(null); } }) : it; }) })));
  }));
}

export { ContextMenu, HoverCard, Menubar };
