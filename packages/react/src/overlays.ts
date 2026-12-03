'use client';
import * as React from 'react';
import { useLocale } from './locale';
import type { CommandPaletteProps, ConfirmDialogProps, DrawerProps, MenuProps, ModalProps, PopoverProps, TooltipProps } from './types';
import { Button, IconButton } from './actions';
import { Kbd } from './display';
import { Icon, ic } from './icons';
import { cx, useControlled, useOutside } from './utils';

// Element creation is left loose; the public prop types live in types.ts.
const h: any = React.createElement;
const useState = React.useState;
const useEffect = React.useEffect;
const useRef = React.useRef;
const Fragment = React.Fragment;
const useId = React.useId || function () { const r = React.useRef('fd' + Math.random().toString(36).slice(2, 8)); return r.current; };

/* ---------- Overlays ---------- */
function useModalBehavior(open, onClose, ref, contained) {
  useEffect(function () {
    if (!open) return;
    var prev = document.activeElement as HTMLElement;
    var el = ref.current; if (el) { var f = el.querySelector('input,textarea,select,button:not([aria-label="Close"]),[href],[tabindex]:not([tabindex="-1"])'); (f || el).focus(); }
    function onKey(e) {
      if (e.key === 'Escape' && onClose) { e.stopPropagation(); onClose(); }
      if (e.key === 'Tab' && el) {
        var fs = el.querySelectorAll('input,textarea,select,button,[href],[tabindex]:not([tabindex="-1"])'); if (!fs.length) return;
        var first = fs[0], last = fs[fs.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    document.addEventListener('keydown', onKey);
    var ov = contained ? null : document.body.style.overflow; if (!contained) document.body.style.overflow = 'hidden';
    return function () { document.removeEventListener('keydown', onKey); if (!contained) document.body.style.overflow = ov; if (prev && prev.focus && !contained) prev.focus(); };
  }, [open]);
}
function Overlay(props: any) {
  return h('div', { className: cx('fd-overlay', props.contained && 'fd-overlay--contained', props.kind && 'fd-overlay--' + props.kind), onMouseDown: function (e) { if (e.target === e.currentTarget && props.onClose && props.dismissible !== false) props.onClose(); } }, props.children);
}
function Modal(props: ModalProps) {
  const { t: tr } = useLocale();
  var ref = useRef(null), tid = useId(), did = useId();
  useModalBehavior(props.open, props.onClose, ref, props.contained);
  if (!props.open) return null;
  return h(Overlay, { onClose: props.onClose, contained: props.contained, dismissible: props.dismissible },
    h('div', { ref: ref, role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': tid, 'aria-describedby': props.description ? did : undefined, tabIndex: -1, className: cx('fd-modal', props.size && props.size !== 'md' && 'fd-modal--' + props.size, props.className) },
      h('div', { className: 'fd-modal-header' }, h('div', { style: { flex: 1 } }, h('h2', { id: tid, className: 'fd-modal-title' }, props.title), props.description && h('p', { id: did, className: 'fd-modal-desc' }, props.description)),
        props.onClose && h(IconButton, { icon: 'xmark', label: tr('Close'), size: 'sm', onClick: props.onClose })),
      h('div', { className: 'fd-modal-body' }, props.children),
      props.footer && h('div', { className: 'fd-modal-footer' }, props.footer)));
}
function ConfirmDialog(props: ConfirmDialogProps) {
  const { t: tr } = useLocale();
  var ref = useRef(null), tid = useId();
  useModalBehavior(props.open, props.onCancel, ref, props.contained);
  if (!props.open) return null;
  var danger = props.tone === 'danger';
  return h(Overlay, { onClose: props.onCancel, contained: props.contained },
    h('div', { ref: ref, role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': tid, tabIndex: -1, className: cx('fd-modal fd-dialog', danger && 'fd-dialog--danger', props.className) },
      h('span', { className: 'fd-dialog-icon' }, ic(props.icon || (danger ? 'trash' : 'info'), 22)),
      h('h2', { id: tid, className: 'fd-modal-title', style: { fontSize: 18 } }, props.title),
      props.description && h('p', { className: 'fd-modal-desc', style: { margin: 0 } }, props.description),
      h('div', { className: 'fd-dialog-actions' },
        h(Button, { variant: 'gray', onClick: props.onCancel }, props.cancelLabel || tr('Cancel')),
        h(Button, { variant: danger ? 'danger' : 'filled', onClick: props.onConfirm, loading: props.loading }, props.confirmLabel || tr('Confirm')))));
}
function Drawer(props: DrawerProps) {
  const { t: tr } = useLocale();
  var ref = useRef(null), tid = useId();
  useModalBehavior(props.open, props.onClose, ref, props.contained);
  if (!props.open) return null;
  return h(Overlay, { onClose: props.onClose, contained: props.contained, kind: 'drawer' },
    h('div', { ref: ref, role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': tid, tabIndex: -1, className: cx('fd-drawer', props.className), style: props.width ? { width: props.width } : null },
      h('div', { className: 'fd-drawer-header' }, h('h2', { id: tid, className: 'fd-drawer-title' }, props.title), props.onClose && h(IconButton, { icon: 'xmark', label: tr('Close'), size: 'sm', onClick: props.onClose })),
      h('div', { className: 'fd-drawer-body' }, props.children),
      props.footer && h('div', { className: 'fd-drawer-footer' }, props.footer)));
}
function Tooltip(props: TooltipProps) {
  return h('span', { className: 'fd-anchor' }, props.children,
    h('span', { role: 'tooltip', className: cx('fd-tooltip', props.placement === 'bottom' && 'fd-tooltip--bottom', props.open && 'fd-tooltip--open') }, props.content, props.shortcut && h('span', { style: { opacity: .7, marginInlineStart: 6 } }, props.shortcut)));
}
function Popover(props: PopoverProps) {
  var ref = useRef(null);
  var st = useControlled(props.open, !!props.defaultOpen, props.onOpenChange);
  useOutside(ref, st[0], function () { st[1](false); });
  var trig = React.cloneElement(props.trigger as any, { onClick: function () { st[1](!st[0]); }, 'aria-expanded': st[0] ? 'true' : 'false', 'aria-haspopup': 'dialog' });
  return h('div', { ref: ref, className: 'fd-anchor' }, trig,
    st[0] && h('div', { role: 'dialog', 'aria-label': props.label, className: cx('fd-popover fd-float', props.align === 'end' && 'fd-float--end', props.className), style: props.width ? { width: props.width } : null }, props.children));
}
function Menu(props: MenuProps) {
  var ref = useRef(null);
  var st = useControlled(props.open, !!props.defaultOpen, props.onOpenChange);
  useOutside(ref, st[0], function () { st[1](false); });
  var trig = props.trigger && React.cloneElement(props.trigger as any, { onClick: function () { st[1](!st[0]); }, 'aria-expanded': st[0] ? 'true' : 'false', 'aria-haspopup': 'menu' });
  var menu = h('div', { role: 'menu', 'aria-label': props.label, className: cx('fd-menu fd-glass fd-glass--strong', props.trigger && 'fd-float', props.align === 'end' && 'fd-float--end', props.className),
    onKeyDown: function (e) {
      var items = Array.prototype.slice.call(e.currentTarget.querySelectorAll('[role=menuitem]:not(:disabled)')); var i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (items[i + 1] || items[0]).focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
    } },
    (props.items || []).map(function (it: any, i) {
      if (it === '-' || it.separator) return h('div', { key: i, className: 'fd-menu-sep', role: 'separator' });
      if (it.section) return h('div', { key: i, className: 'fd-menu-label' }, it.section);
      return h('button', { key: i, type: 'button', role: 'menuitem', disabled: it.disabled, className: cx('fd-menu-item', it.danger && 'fd-menu-item--danger'), onClick: function () { if (it.onSelect) it.onSelect(); st[1](false); } },
        h('span', null, it.label), it.shortcut && h('span', { className: 'fd-menu-short' }, it.shortcut), it.icon && ic(it.icon, 18));
    }));
  if (!props.trigger) return menu;
  return h('div', { ref: ref, className: 'fd-anchor' }, trig, st[0] && menu);
}
function CommandPalette(props: CommandPaletteProps) {
  const { t: tr } = useLocale();
  var ref = useRef(null);
  var qS = useState(''), q = qS[0], setQ = qS[1];
  var aS = useState(0), a = aS[0], setA = aS[1], cmdId = useId();
  useModalBehavior(props.open, props.onClose, ref, props.contained);
  var flat = [];
  var groups = (props.groups || []).map(function (g) {
    var items = g.items.filter(function (it) { return !q || it.label.toLowerCase().indexOf(q.toLowerCase()) !== -1; });
    items.forEach(function (it) { flat.push(it); });
    return { label: g.label, items: items };
  }).filter(function (g) { return g.items.length; });
  useEffect(function () { setA(0); }, [q]);
  if (!props.open) return null;
  function run(it) { if (it.onSelect) it.onSelect(); if (props.onClose) props.onClose(); }
  var idx = -1;
  return h(Overlay, { onClose: props.onClose, contained: props.contained, kind: 'top' },
    h('div', { ref: ref, role: 'dialog', 'aria-modal': 'true', 'aria-label': props.label || tr('Command menu'), className: 'fd-cmd fd-glass fd-glass--strong' },
      h('div', { className: 'fd-cmd-search' }, h(Icon, { name: 'search', size: 20 }),
        h('input', { type: 'text', value: q, placeholder: props.placeholder || tr('Type a command or search…'), 'aria-label': tr('Search commands'), role: 'combobox', 'aria-expanded': 'true', 'aria-controls': cmdId + '-list', onChange: function (e) { setQ(e.target.value); },
          onKeyDown: function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); setA(Math.min(flat.length - 1, a + 1)); } else if (e.key === 'ArrowUp') { e.preventDefault(); setA(Math.max(0, a - 1)); } else if (e.key === 'Enter' && flat[a]) run(flat[a]); } }),
        h(Kbd, null, 'esc')),
      h('div', { className: 'fd-cmd-list', role: 'listbox', id: cmdId + '-list', 'aria-label': tr('Commands') },
        groups.length ? groups.map(function (g) {
          return h(Fragment, { key: g.label }, h('div', { className: 'fd-cmd-group' }, g.label), g.items.map(function (it) {
            idx++; var me = idx;
            return h('div', { key: it.label, role: 'option', 'aria-selected': me === a ? 'true' : 'false', className: 'fd-cmd-item', onMouseEnter: function () { setA(me); }, onClick: function () { run(it); } },
              ic(it.icon || 'chevronRight', 18), h('span', null, it.label), it.shortcut && h('span', { style: { display: 'flex', gap: 3 } }, it.shortcut.split('').map(function (k, j) { return h(Kbd, { key: j }, k); })));
          }));
        }) : h('div', { className: 'fd-cmd-empty' }, 'No results for “' + q + '”')),
      h('div', { className: 'fd-cmd-foot' }, h('span', null, '↑↓ to navigate'), h('span', null, '↵ to select'), h('span', null, 'esc to close'))));
}
function useHotkey(key, handler) {
  useEffect(function () {
    function on(e) { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === key.toLowerCase()) { e.preventDefault(); handler(e); } }
    document.addEventListener('keydown', on); return function () { document.removeEventListener('keydown', on); };
  }, [key, handler]);
}

export { CommandPalette, ConfirmDialog, Drawer, Menu, Modal, Overlay, Popover, Tooltip, useHotkey, useModalBehavior };
