'use client';
import * as React from 'react';
import { useLocale } from './locale';
import type { BannerProps, CalloutProps, EmptyStateProps, SkeletonProps, ToastProps, ToasterProps } from './types';
import { Button, IconButton } from './actions';
import { ic } from './icons';
import { cx } from './utils';

// Element creation is left loose; the public prop types live in types.ts.
const h: any = React.createElement;
const useState = React.useState;
const useEffect = React.useEffect;

/* ---------- Feedback ---------- */
var TONE_ICON = { info: 'info', accent: 'info', success: 'check', warning: 'warning', danger: 'xmark', neutral: 'info' };
function Callout(props: CalloutProps) {
  var tone = props.tone || 'info';
  return h('div', { className: cx('fd-callout', tone !== 'info' && 'fd-callout--' + tone, props.className), role: tone === 'danger' ? 'alert' : 'note' },
    ic(props.icon || TONE_ICON[tone], 20),
    h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } }, props.title && h('span', { className: 'fd-callout-title' }, props.title), props.children && h('span', { className: 'fd-callout-body' }, props.children)));
}
function Banner(props: BannerProps) {
  const { t: tr } = useLocale();
  var tone = props.tone || 'info';
  return h('div', { className: cx('fd-banner', tone !== 'info' && 'fd-banner--' + tone, props.className), role: tone === 'danger' || tone === 'warning' ? 'alert' : 'status' },
    ic(props.icon || TONE_ICON[tone], 18), h('span', { style: { flex: 1 } }, props.children), props.action,
    props.onDismiss && h(IconButton, { icon: 'xmark', label: tr('Dismiss'), size: 'sm', variant: 'plain', onClick: props.onDismiss }));
}
function Skeleton(props: SkeletonProps) {
  return h('div', { className: cx('fd-skeleton', props.className), 'aria-hidden': 'true', style: Object.assign({ width: props.width || '100%', height: props.height || 12, borderRadius: props.circle ? '50%' : props.radius }, props.style) });
}
function EmptyState(props: EmptyStateProps) {
  return h('div', { className: cx('fd-empty', props.className) },
    h('span', { className: 'fd-empty-icon' }, ic(props.icon || 'grid', 24)),
    h('div', { className: 'fd-empty-title' }, props.title),
    props.description && h('div', { className: 'fd-empty-body' }, props.description),
    props.action && h('div', { className: 'fd-empty-action' }, props.action));
}
function Toast(props: ToastProps) {
  const { t: tr } = useLocale();
  var tone = props.tone || 'success';
  return h('div', { className: cx('fd-toast', 'fd-toast--' + tone, props.className), role: tone === 'danger' ? 'alert' : 'status' },
    h('span', { className: 'fd-toast-icon' }, ic(props.icon || ({ success: 'check', danger: 'xmark', warning: 'warning', neutral: 'info', info: 'info' })[tone], 15)),
    h('div', { className: 'fd-toast-text' }, h('div', { className: 'fd-toast-title' }, props.title), props.description && h('div', { className: 'fd-toast-body' }, props.description)),
    props.action && h(Button, { variant: 'gray', size: 'sm', onClick: props.action.onClick }, props.action.label),
    props.onDismiss && h(IconButton, { icon: 'xmark', label: tr('Dismiss'), size: 'sm', variant: 'plain', onClick: props.onDismiss }));
}
/* Toaster: <Toaster/> once; call FruitDesign.toast({title, description, tone, action}) anywhere */
var toastListeners = [], toastSeq = 0;
function toast(opts) { var t = Object.assign({ id: ++toastSeq, tone: 'success', duration: opts && opts.tone === 'danger' ? 0 : 5000 }, opts); toastListeners.forEach(function (l) { l(t); }); return t.id; }
function Toaster(props: ToasterProps) {
  var s = useState([]), items = s[0], set = s[1];
  useEffect(function () {
    function add(t) {
      set(function (xs) { return xs.concat([t]).slice(-(props.max || 4)); });
      if (t.duration) setTimeout(function () { set(function (xs) { return xs.filter(function (x) { return x.id !== t.id; }); }); }, t.duration);
    }
    toastListeners.push(add);
    return function () { toastListeners = toastListeners.filter(function (l) { return l !== add; }); };
  }, []);
  var all = (props.items || []).concat(items);
  return h('div', { className: cx('fd-toaster', props.static && 'fd-toaster--static', props.className), 'aria-live': 'polite' },
    all.map(function (t, i) { return h(Toast, Object.assign({ key: t.id || i }, t, { onDismiss: function () { set(function (xs) { return xs.filter(function (x) { return x.id !== t.id; }); }); } })); }));
}

export { Banner, Callout, EmptyState, Skeleton, TONE_ICON, Toast, Toaster, toast, toastListeners, toastSeq };
