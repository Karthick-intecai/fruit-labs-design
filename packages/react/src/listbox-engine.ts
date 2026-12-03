'use client';
import * as React from 'react';
import { useLocale, isRtl } from './locale';
import type { AutocompleteProps, CurrencyInputProps, InputOTPProps, MultiSelectProps, NumberInputProps, PhoneInputProps, SelectProps, SliderProps, TagInputProps, TimePickerProps } from './types';
import { Button, Spinner } from './actions';
import { Field, inputShell } from './fields';
import { Icon, ic } from './icons';
import { cx, useControlled, useOutside } from './utils';

// Element creation is left loose; the public prop types live in types.ts.
const h: any = React.createElement;
const useState = React.useState;
const useEffect = React.useEffect;
const useRef = React.useRef;
const Fragment = React.Fragment;
const useId = React.useId || function () { const r = React.useRef('fd' + Math.random().toString(36).slice(2, 8)); return r.current; };

/* ---------- Listbox engine (Select, MultiSelect, Autocomplete, TagInput) ---------- */
function norm(o) { return typeof o === 'string' ? { value: o, label: o } : o; }
function textOf(o) { return typeof o.label === 'string' ? o.label : String(o.value); }
function filterOpts(opts, q) { if (!q) return opts; q = q.toLowerCase(); return opts.filter(function (o) { return textOf(o).toLowerCase().indexOf(q) !== -1 || (o.description && String(o.description).toLowerCase().indexOf(q) !== -1); }); }
function highlight(label, q) {
  if (!q || typeof label !== 'string') return label;
  var i = label.toLowerCase().indexOf(q.toLowerCase()); if (i < 0) return label;
  return h(Fragment, null, label.slice(0, i), h('mark', { className: 'fd-mark' }, label.slice(i, i + q.length)), label.slice(i + q.length));
}
function OptionList(props: any) {
  const { t: tr } = useLocale();
  var opts = props.options, last = null, out = [];
  opts.forEach(function (o, i) {
    if (o.group && o.group !== last) { out.push(h('li', { key: 'g' + i, role: 'presentation', className: 'fd-opt-group' }, o.group)); last = o.group; }
    var sel = props.isSelected(o);
    out.push(h('li', { key: String(o.value), id: props.idBase + '-' + i, role: 'option', 'aria-selected': sel ? 'true' : 'false', 'aria-disabled': o.disabled ? 'true' : undefined,
      className: cx('fd-option', i === props.active && 'fd-option--active', o.disabled && 'fd-option--disabled'),
      onMouseDown: function (e) { e.preventDefault(); }, onMouseEnter: function () { props.setActive(i); }, onClick: function () { if (!o.disabled) props.onPick(o); } },
      props.multiple ? h('span', { className: cx('fd-mini-check', sel && 'fd-mini-check--on') }, sel && h(Icon, { name: 'check', size: 11, strokeWidth: 3 })) : h('span', { className: 'fd-option-check' }, sel && h(Icon, { name: 'check', size: 15, strokeWidth: 2.6 })),
      o.icon && ic(o.icon, 16), o.avatar,
      h('span', { className: 'fd-option-text' }, h('span', null, highlight(textOf(o), props.query)), o.description && h('span', { className: 'fd-option-desc' }, o.description)),
      o.meta && h('span', { className: 'fd-option-meta' }, o.meta)));
  });
  if (!opts.length) out.push(h('li', { key: 'empty', className: 'fd-opt-empty', role: 'presentation' }, props.loading ? h(Fragment, null, h(Spinner, { size: 16 }), ' Searching…') : (props.emptyText || tr('No results'))));
  if (props.footer) out.push(h('li', { key: 'foot', role: 'presentation', className: 'fd-opt-foot' }, props.footer));
  return h('ul', { role: 'listbox', id: props.idBase, 'aria-label': props.label || tr('Options'), 'aria-multiselectable': props.multiple ? 'true' : undefined, className: 'fd-listbox', style: { maxHeight: props.maxHeight || 280, overflow: 'auto' } }, out);
}
function moveActive(opts, cur, d) { var n = opts.length; if (!n) return -1; var i = cur; for (var k = 0; k < n; k++) { i = (i + d + n) % n; if (!opts[i].disabled) return i; } return cur; }
/* Select: single or multiple, optional search box, groups, icons, descriptions, clearable */
function Select(props: SelectProps) {
  const { t: tr } = useLocale();
  var ref = useRef(null), sref = useRef(null), id = useId();
  var openS = useState(!!props.defaultOpen), open = openS[0], setOpen = openS[1];
  var qS = useState(props.defaultQuery || ''), q = qS[0], setQ = qS[1];
  var multiple = !!props.multiple;
  var st = useControlled(props.value, props.defaultValue !== undefined ? props.defaultValue : (multiple ? [] : undefined), props.onChange);
  var all = (props.options || []).map(norm);
  var shown = props.searchable ? filterOpts(all, q) : all;
  var actS = useState(0), act = actS[0], setAct = actS[1];
  useOutside(ref, open, function () { setOpen(false); setQ(''); });
  useEffect(function () { if (open && props.searchable && sref.current) sref.current.focus(); if (open) setAct(0); }, [open]);
  var vals = multiple ? (st[0] || []) : st[0];
  function isSel(o) { return multiple ? vals.indexOf(o.value) !== -1 : vals === o.value; }
  function pick(o) {
    if (multiple) { st[1](isSel(o) ? vals.filter(function (v) { return v !== o.value; }) : vals.concat([o.value])); }
    else { st[1](o.value); setOpen(false); setQ(''); }
  }
  function onKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) return setOpen(true); setAct(moveActive(shown, act, 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAct(moveActive(shown, act, -1)); }
    else if (e.key === 'Enter' && open && shown[act]) { e.preventDefault(); pick(shown[act]); }
    else if (e.key === 'Escape') { setOpen(false); setQ(''); }
    else if (e.key === ' ' && !props.searchable && !open) { e.preventDefault(); setOpen(true); }
  }
  var selected = all.filter(isSel);
  var display = multiple
    ? (selected.length ? h('span', { className: 'fd-select-chips' }, selected.slice(0, props.maxChips || 3).map(function (o) { return h('span', { key: o.value, className: 'fd-tag' }, textOf(o), h('span', { 'aria-hidden': 'true', className: 'fd-tag-x', onClick: function (e) { e.stopPropagation(); pick(o); } }, h(Icon, { name: 'xmark', size: 11, strokeWidth: 2.8 }))); }), selected.length > (props.maxChips || 3) && h('span', { className: 'fd-tag' }, '+' + (selected.length - (props.maxChips || 3)))) : null)
    : (selected[0] ? h('span', { className: 'fd-select-value' }, selected[0].icon && ic(selected[0].icon, 16), textOf(selected[0])) : null);
  var trigger = h('button', { type: 'button', role: 'combobox', id: id, 'aria-label': props.label ? undefined : (props.ariaLabel || props.placeholder || tr('Select an option')), className: cx('fd-select-trigger', !selected.length && 'fd-select-trigger--placeholder', props.size === 'sm' && 'fd-select-trigger--sm', props.error && 'fd-select-trigger--invalid'), 'aria-haspopup': 'listbox', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': id + '-list', 'aria-invalid': props.error ? 'true' : undefined, 'aria-required': props.required ? 'true' : undefined, disabled: props.disabled, onClick: function () { setOpen(!open); }, onKeyDown: onKey },
    props.icon && ic(props.icon, 16), display || h('span', null, props.placeholder || tr('Select…')), h('span', { style: { flex: 1 } }),
    props.clearable && selected.length ? h('span', { 'aria-hidden': 'true', className: 'fd-input-btn', onClick: function (e) { e.stopPropagation(); st[1](multiple ? [] : undefined); } }, h(Icon, { name: 'xmark', size: 13, strokeWidth: 2.6 })) : null,
    h(Icon, { name: 'updown', size: 14 }));
  var pop = open && h('div', { className: 'fd-float fd-pop', style: { insetInlineEnd: 0, minWidth: props.menuWidth } },
    props.searchable && h('div', { className: 'fd-pop-search' }, h(Icon, { name: 'search', size: 16 }), h('input', { ref: sref, type: 'text', value: q, placeholder: props.searchPlaceholder || tr('Search…'), 'aria-label': tr('Search options'), 'aria-controls': id + '-list', 'aria-activedescendant': shown[act] ? id + '-list-' + act : undefined, onChange: function (e) { setQ(e.target.value); setAct(0); if (props.onSearch) props.onSearch(e.target.value); }, onKeyDown: onKey })),
    h(OptionList, { options: shown, idBase: id + '-list', active: act, setActive: setAct, isSelected: isSel, onPick: pick, multiple: multiple, query: q, loading: props.loading, emptyText: props.emptyText, maxHeight: props.maxHeight }),
    multiple && h('div', { className: 'fd-pop-foot' }, h('span', null, selected.length + ' selected'), h(Button, { size: 'sm', variant: 'plain', onClick: function () { st[1]([]); } }, tr('Clear')), h(Button, { size: 'sm', onClick: function () { setOpen(false); setQ(''); } }, tr('Done'))));
  var box = h('div', { ref: ref, className: 'fd-anchor', style: { width: props.width || '100%', display: 'flex' } }, trigger, pop);
  return h(Field, { label: props.label, hint: props.hint, error: props.error, required: props.required, optional: props.optional, className: props.className, style: props.style, id: id }, function () { return box; });
}
function MultiSelect(props: MultiSelectProps) { return h(Select, Object.assign({ searchable: true, clearable: true }, props, { multiple: true })); }
/* Autocomplete / Combobox: type to filter (or async via onSearch + loading), free text optional */
function Autocomplete(props: AutocompleteProps) {
  const { t: tr } = useLocale();
  var ref = useRef(null), id = useId();
  var openS = useState(!!props.defaultOpen), open = openS[0], setOpen = openS[1];
  var st = useControlled(props.value, props.defaultValue || '', props.onChange);
  var all = (props.options || []).map(norm);
  var shown = props.filter === false ? all : filterOpts(all, st[0]);
  if (props.limit) shown = shown.slice(0, props.limit);
  var actS = useState(-1), act = actS[0], setAct = actS[1];
  useOutside(ref, open, function () { setOpen(false); });
  function pick(o) { st[1](textOf(o)); setOpen(false); if (props.onSelect) props.onSelect(o); }
  function onKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setAct(moveActive(shown, act, 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAct(moveActive(shown, act, -1)); }
    else if (e.key === 'Enter') { if (open && shown[act]) { e.preventDefault(); pick(shown[act]); } else if (props.onSubmit) props.onSubmit(st[0]); }
    else if (e.key === 'Escape') setOpen(false);
  }
  var input = h('input', { type: 'text', id: id, role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': id + '-list', 'aria-activedescendant': act >= 0 ? id + '-list-' + act : undefined,
    value: st[0], placeholder: props.placeholder, disabled: props.disabled, autoComplete: 'off',
    onChange: function (e) { st[1](e.target.value); setOpen(true); setAct(-1); if (props.onSearch) props.onSearch(e.target.value); }, onFocus: function () { if (props.openOnFocus !== false) setOpen(true); }, onKeyDown: onKey });
  var trailing = h(Fragment, null, props.loading ? h(Spinner, { size: 16 }) : null, st[0] && props.clearable !== false ? h('button', { type: 'button', className: 'fd-input-btn', 'aria-label': tr('Clear'), onClick: function () { st[1](''); if (props.onSearch) props.onSearch(''); } }, h(Icon, { name: 'xmark', size: 14, strokeWidth: 2.6 })) : null);
  var showList = open && (shown.length || st[0] || props.loading);
  return h(Field, { label: props.label, hint: props.hint, error: props.error, required: props.required, className: props.className, style: props.style, id: id }, function () {
    return h('div', { ref: ref, className: 'fd-anchor', style: { display: 'flex', width: '100%' } },
      h('div', { style: { flex: 1 } }, inputShell({ icon: props.icon === undefined ? 'search' : props.icon, prefix: props.prefix, suffix: props.suffix, size: props.size, pill: props.pill, error: props.error, trailing: trailing }, input)),
      showList && h('div', { className: 'fd-float fd-pop', style: { insetInlineEnd: 0 } }, h(OptionList, { options: shown, idBase: id + '-list', active: act, setActive: setAct, isSelected: function () { return false; }, onPick: pick, query: st[0], loading: props.loading, emptyText: props.emptyText || (props.allowFreeText !== false ? 'Press Enter to use “' + st[0] + '”' : tr('No matches')), footer: props.footer })));
  });
}
var Combobox = Autocomplete;
/* TagInput: free tags and/or suggestions; Enter/comma adds, Backspace removes */
function TagInput(props: TagInputProps) {
  const { t: tr } = useLocale();
  var ref = useRef(null), inp = useRef(null), id = useId();
  var st = useControlled(props.value, props.defaultValue || [], props.onChange);
  var qS = useState(props.defaultQuery || ''), q = qS[0], setQ = qS[1];
  var openS = useState(!!props.defaultOpen), open = openS[0], setOpen = openS[1];
  var actS = useState(0), act = actS[0], setAct = actS[1];
  useOutside(ref, open, function () { setOpen(false); });
  var tags = st[0];
  var sugg = filterOpts((props.suggestions || []).map(norm).filter(function (o) { return tags.indexOf(textOf(o)) === -1; }), q).slice(0, props.limit || 8);
  function add(t) { t = String(t).trim(); if (!t || tags.indexOf(t) !== -1 || (props.max && tags.length >= props.max)) return; if (props.allowCustom === false && !(props.suggestions || []).map(norm).some(function (o) { return textOf(o) === t; })) return; st[1](tags.concat([t])); setQ(''); setAct(0); }
  function onKey(e) {
    if ((e.key === 'Enter' || e.key === ',' || e.key === 'Tab') && (q || (open && sugg[act]))) { if (e.key !== 'Tab' || q) e.preventDefault(); add(open && sugg[act] && (e.key === 'Enter') ? textOf(sugg[act]) : q); }
    else if (e.key === 'Backspace' && !q && tags.length) st[1](tags.slice(0, -1));
    else if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setAct(moveActive(sugg, act, 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAct(moveActive(sugg, act, -1)); }
    else if (e.key === 'Escape') setOpen(false);
  }
  return h(Field, { label: props.label, hint: props.hint || (props.max ? tags.length + ' / ' + props.max : null), error: props.error, required: props.required, className: props.className, style: props.style, id: id }, function () {
    return h('div', { ref: ref, className: 'fd-anchor', style: { display: 'flex', width: '100%' } },
      h('div', { className: cx('fd-input fd-input--tags', props.size === 'sm' && 'fd-input--sm', props.error && 'fd-input--invalid'), onClick: function () { inp.current && inp.current.focus(); } },
        props.icon && ic(props.icon, 18),
        tags.map(function (t, i) { return h('span', { key: t, className: 'fd-tag' }, t, h('button', { type: 'button', className: 'fd-tag-x', 'aria-label': tr('Remove {name}', { name: t }), onClick: function (e) { e.stopPropagation(); st[1](tags.filter(function (_, j) { return j !== i; })); } }, h(Icon, { name: 'xmark', size: 11, strokeWidth: 2.8 }))); }),
        h('input', { ref: inp, id: id, type: 'text', value: q, placeholder: tags.length ? '' : (props.placeholder || tr('Add a tag…')), role: props.suggestions ? 'combobox' : undefined, 'aria-expanded': props.suggestions ? (open ? 'true' : 'false') : undefined, 'aria-controls': props.suggestions ? id + '-list' : undefined, autoComplete: 'off',
          onChange: function (e) { setQ(e.target.value); setOpen(true); }, onFocus: function () { setOpen(true); }, onKeyDown: onKey })),
      props.suggestions && open && (sugg.length || q) && h('div', { className: 'fd-float fd-pop', style: { insetInlineEnd: 0 } }, h(OptionList, { options: sugg, idBase: id + '-list', active: act, setActive: setAct, isSelected: function () { return false; }, onPick: function (o) { add(textOf(o)); }, query: q, emptyText: props.allowCustom === false ? tr('No matches') : 'Press Enter to add “' + q + '”' })));
  });
}
/* NumberInput: design stepper buttons + typed value, min/max/step, prefix/suffix */
function NumberInput(props: NumberInputProps) {
  const { t: tr } = useLocale();
  var st = useControlled(props.value, props.defaultValue !== undefined ? props.defaultValue : '', props.onChange);
  var step = props.step || 1, min = props.min === undefined ? -Infinity : props.min, max = props.max === undefined ? Infinity : props.max;
  function clamp(n) { return Math.min(max, Math.max(min, n)); }
  function bump(d) { var n = parseFloat(st[0]); st[1](clamp((isNaN(n) ? 0 : n) + d * step)); }
  return h(Field, { label: props.label, hint: props.hint, error: props.error, className: props.className, style: props.style, id: props.id }, function (id) {
    return inputShell({ prefix: props.prefix, suffix: props.suffix, size: props.size, error: props.error, disabled: props.disabled, trailing: h('span', { className: 'fd-num-btns' },
        h('button', { type: 'button', className: 'fd-input-btn', 'aria-label': tr('Decrease'), disabled: props.disabled || parseFloat(st[0]) <= min, onClick: function () { bump(-1); } }, h(Icon, { name: 'minus', size: 15, strokeWidth: 2.4 })),
        h('button', { type: 'button', className: 'fd-input-btn', 'aria-label': tr('Increase'), disabled: props.disabled || parseFloat(st[0]) >= max, onClick: function () { bump(1); } }, h(Icon, { name: 'plus', size: 15, strokeWidth: 2.4 }))) },
      h('input', { id: id, type: 'text', inputMode: 'decimal', role: 'spinbutton', 'aria-valuenow': st[0] === '' ? undefined : st[0], 'aria-valuemin': isFinite(min) ? min : undefined, 'aria-valuemax': isFinite(max) ? max : undefined, value: st[0], placeholder: props.placeholder, disabled: props.disabled,
        onChange: function (e) { var v = e.target.value; if (v === '' || v === '-' || /^-?\d*\.?\d*$/.test(v)) st[1](v === '' || v === '-' ? v : (/\.$/.test(v) ? v : Number(v))); },
        onBlur: function () { var n = parseFloat(st[0]); if (!isNaN(n)) st[1](clamp(n)); },
        onKeyDown: function (e) { if (e.key === 'ArrowUp') { e.preventDefault(); bump(1); } if (e.key === 'ArrowDown') { e.preventDefault(); bump(-1); } } }));
  });
}
/* InputOTP: N single-character boxes, auto-advance, paste fills all */
function InputOTP(props: InputOTPProps) {
  const { t: tr } = useLocale();
  var n = props.length || 6, refs = useRef([]);
  var st = useControlled(props.value, props.defaultValue || '', props.onChange);
  var v = (st[0] || '').slice(0, n);
  function set(next) { st[1](next); if (next.length === n && props.onComplete) props.onComplete(next); }
  return h('div', { className: cx('fd-otp', props.className), role: 'group', 'aria-label': props.label || tr('One-time code') },
    Array.from({ length: n }, function (_, i) {
      return h(Fragment, { key: i }, props.separatorAt === i && h('span', { className: 'fd-otp-sep', 'aria-hidden': 'true' }, '–'),
        h('input', { ref: function (el) { refs.current[i] = el; }, className: cx('fd-otp-cell', props.error && 'fd-otp-cell--invalid'), inputMode: props.alphanumeric ? 'text' : 'numeric', autoComplete: i === 0 ? 'one-time-code' : 'off', maxLength: 1, 'aria-label': tr('Digit {n}', { n: i + 1 }), value: v[i] || '', disabled: props.disabled,
          onChange: function (e) { var c = e.target.value.slice(-1); if (!props.alphanumeric && c && !/\d/.test(c)) return; var arr = v.split(''); arr[i] = c; var next = arr.join('').slice(0, n); set(next); if (c && refs.current[i + 1]) refs.current[i + 1].focus(); },
          onKeyDown: function (e) { if (e.key === 'Backspace' && !v[i] && refs.current[i - 1]) refs.current[i - 1].focus(); if (e.key === 'ArrowLeft' && refs.current[i - 1]) refs.current[i - 1].focus(); if (e.key === 'ArrowRight' && refs.current[i + 1]) refs.current[i + 1].focus(); },
          onPaste: function (e) { e.preventDefault(); var t = (e.clipboardData.getData('text') || '').replace(props.alphanumeric ? /\s/g : /\D/g, '').slice(0, n); set(t); var f = refs.current[Math.min(t.length, n - 1)]; if (f) f.focus(); } }));
    }));
}
/* TimePicker: design dropdown of time slots (no native time input) */
function TimePicker(props: TimePickerProps) {
  const { t: tr } = useLocale();
  var step = props.step || 30, h24 = !!props.use24h, opts = [];
  for (var m = (props.startHour || 0) * 60; m < (props.endHour || 24) * 60; m += step) {
    var hh = Math.floor(m / 60), mm = m % 60, v = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
    var lab = h24 ? v : ((hh % 12) || 12) + ':' + (mm < 10 ? '0' : '') + mm + ' ' + (hh < 12 ? tr('AM') : tr('PM'));
    opts.push({ value: v, label: lab });
  }
  return h(Select, { label: props.label, hint: props.hint, error: props.error, options: opts, value: props.value, defaultValue: props.defaultValue, onChange: props.onChange, placeholder: props.placeholder || tr('Pick a time'), icon: 'clock', searchable: props.searchable !== false, searchPlaceholder: 'Type a time…', width: props.width, className: props.className, style: props.style, maxHeight: 240 });
}
/* PhoneInput: searchable country-code dropdown + number field */
var COUNTRIES = [['IN','India','+91'],['US','United States','+1'],['GB','United Kingdom','+44'],['AE','United Arab Emirates','+971'],['SG','Singapore','+65'],['AU','Australia','+61'],['CA','Canada','+1'],['DE','Germany','+49'],['FR','France','+33'],['JP','Japan','+81'],['CN','China','+86'],['BR','Brazil','+55'],['ZA','South Africa','+27'],['NL','Netherlands','+31'],['SA','Saudi Arabia','+966'],['ID','Indonesia','+62'],['MY','Malaysia','+60'],['NZ','New Zealand','+64'],['IE','Ireland','+353'],['ES','Spain','+34'],['IT','Italy','+39'],['MX','Mexico','+52'],['KR','South Korea','+82'],['LK','Sri Lanka','+94'],['NP','Nepal','+977'],['BD','Bangladesh','+880'],['PK','Pakistan','+92']];
function PhoneInput(props: PhoneInputProps) {
  const { t: tr } = useLocale();
  var list = (props.countries || COUNTRIES).map(function (c) { return { value: c[0], label: c[1], meta: c[2], dial: c[2] }; });
  var cS = useControlled(props.country, props.defaultCountry || 'IN', props.onCountryChange);
  var nS = useControlled(props.value, props.defaultValue || '', props.onChange);
  var cur = list.filter(function (c) { return c.value === cS[0]; })[0] || list[0];
  var ref = useRef(null), oS = useState(false), open = oS[0], setOpen = oS[1], qS = useState(''), aS = useState(0), id = useId();
  useOutside(ref, open, function () { setOpen(false); qS[1](''); });
  var shown = filterOpts(list, qS[0]).concat(qS[0] ? list.filter(function (c) { return c.dial.indexOf(qS[0].replace(/^\+?/, '+')) === 0 && textOf(c).toLowerCase().indexOf(qS[0].toLowerCase()) === -1; }) : []);
  return h(Field, { label: props.label, hint: props.hint, error: props.error, required: props.required, className: props.className, style: props.style, id: id }, function () {
    return h('div', { ref: ref, className: 'fd-anchor', style: { display: 'flex', width: '100%' } },
      h('div', { className: cx('fd-input fd-input--pre', props.size === 'sm' && 'fd-input--sm', props.error && 'fd-input--invalid'), style: { flex: 1 } },
        h('button', { type: 'button', className: 'fd-addon fd-addon--pre fd-phone-cc', 'aria-label': tr('Country code: {name} {code}', { name: cur.label, code: cur.dial }), 'aria-haspopup': 'listbox', 'aria-expanded': open ? 'true' : 'false', onClick: function () { setOpen(!open); } }, h('span', { className: 'fd-phone-iso' }, cur.value), cur.dial, h(Icon, { name: 'chevronDown', size: 13, strokeWidth: 2.4 })),
        h('input', { id: id, type: 'tel', inputMode: 'tel', autoComplete: 'tel-national', value: nS[0], placeholder: props.placeholder || '98765 43210', 'aria-invalid': props.error ? 'true' : undefined, 'aria-required': props.required ? 'true' : undefined, onChange: function (e) { nS[1](e.target.value.replace(/[^\d\s()-]/g, '')); } })),
      open && h('div', { className: 'fd-float fd-pop', style: { width: 300 } },
        h('div', { className: 'fd-pop-search' }, h(Icon, { name: 'search', size: 16 }), h('input', { autoFocus: true, type: 'text', value: qS[0], placeholder: tr('Country or code'), 'aria-label': tr('Search countries'), onChange: function (e) { qS[1](e.target.value); aS[1](0); },
          onKeyDown: function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); aS[1](moveActive(shown, aS[0], 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); aS[1](moveActive(shown, aS[0], -1)); } if (e.key === 'Enter' && shown[aS[0]]) { e.preventDefault(); cS[1](shown[aS[0]].value); setOpen(false); qS[1](''); } if (e.key === 'Escape') setOpen(false); } })),
        h(OptionList, { options: shown, idBase: id + '-cc', active: aS[0], setActive: aS[1], isSelected: function (o) { return o.value === cS[0]; }, onPick: function (o) { cS[1](o.value); setOpen(false); qS[1](''); }, query: qS[0], maxHeight: 240 })));
  });
}
/* CurrencyInput: locale-formatted amount with currency symbol prefix and code suffix */
function CurrencyInput(props: CurrencyInputProps) {
  const { locale: ctxLocale } = useLocale();
  var cur = props.currency || 'INR', loc = props.locale || undefined;
  var st = useControlled(props.value, props.defaultValue === undefined ? null : props.defaultValue, props.onChange);
  var fS = useState(false), focus = fS[0];
  var sym = (function () { try { return (0).toLocaleString(loc, { style: 'currency', currency: cur, maximumFractionDigits: 0 }).replace(/[\d\s.,]/g, ''); } catch (e) { return cur; } })();
  var shown = st[0] === null || st[0] === '' ? '' : (focus ? String(st[0]) : Number(st[0]).toLocaleString(loc, { minimumFractionDigits: props.decimals === undefined ? 0 : props.decimals, maximumFractionDigits: props.decimals === undefined ? 2 : props.decimals }));
  return h(Field, { label: props.label, hint: props.hint, error: props.error, required: props.required, className: props.className, style: props.style }, function (id) {
    return inputShell({ prefix: sym, suffixAddon: props.showCode === false ? null : cur, size: props.size, error: props.error },
      h('input', { id: id, type: 'text', inputMode: 'decimal', value: shown, placeholder: props.placeholder || '0', 'aria-invalid': props.error ? 'true' : undefined, 'aria-required': props.required ? 'true' : undefined,
        onFocus: function () { fS[1](true); }, onBlur: function () { fS[1](false); },
        onChange: function (e) { var raw = e.target.value.replace(/[^\d.]/g, ''); if (raw === '') return st[1](null); if (/^\d*\.?\d*$/.test(raw)) st[1](/\.$/.test(raw) ? raw : Number(raw)); } }));
  });
}
/* Slider: fully custom (role=slider), pointer + keyboard, single or range */
function Slider(props: SliderProps) {
  const { t: tr } = useLocale();
  var min = props.min || 0, max = props.max === undefined ? 100 : props.max, step = props.step || 1;
  var range = Array.isArray(props.value !== undefined ? props.value : props.defaultValue);
  var st = useControlled(props.value, props.defaultValue === undefined ? min : props.defaultValue, props.onChange);
  var track = useRef(null), drag = useRef(-1);
  var vals = range ? st[0] : [st[0]];
  function snap(x) { return Math.min(max, Math.max(min, Math.round((x - min) / step) * step + min)); }
  function pct(v) { return ((v - min) / (max - min)) * 100; }
  function setIdx(i, v) { if (!range) return st[1](snap(v)); var next = vals.slice(); next[i] = snap(v); if (next[0] > next[1]) next = i === 0 ? [next[1], next[1]] : [next[0], next[0]]; st[1](next); }
  function fromEvent(e) { var r = track.current.getBoundingClientRect(); var x = (e.clientX - r.left) / r.width; return min + (isRtl(track.current) ? 1 - x : x) * (max - min); }
  function down(e) { if (props.disabled) return; var v = fromEvent(e); var i = range ? (Math.abs(v - vals[0]) <= Math.abs(v - vals[1]) ? 0 : 1) : 0; drag.current = i; setIdx(i, v); e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId); }
  function move(e) { if (drag.current >= 0) setIdx(drag.current, fromEvent(e)); }
  function up() { drag.current = -1; }
  var lo = range ? pct(vals[0]) : 0, hi = pct(vals[range ? 1 : 0]);
  return h('div', { className: cx('fd-slider', props.disabled && 'fd-slider--disabled', props.className) }, props.iconStart && ic(props.iconStart, 18),
    h('div', { ref: track, className: 'fd-slider-track', onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up },
      h('div', { className: 'fd-slider-rail' }), h('div', { className: 'fd-slider-fill', style: { insetInlineStart: lo + '%', width: (hi - lo) + '%' } }),
      vals.map(function (v, i) {
        return h('div', { key: i, role: 'slider', tabIndex: props.disabled ? -1 : 0, className: 'fd-slider-thumb', style: { insetInlineStart: pct(v) + '%' }, 'aria-label': range ? (props.label || tr('Value')) + (i ? ' maximum' : ' minimum') : props.label, 'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': v, 'aria-valuetext': props.format ? props.format(v) : undefined, 'aria-disabled': props.disabled ? 'true' : undefined,
          onKeyDown: function (e) { var fwd = isRtl(e.currentTarget) ? -step : step; var d = { ArrowRight: fwd, ArrowUp: step, ArrowLeft: -fwd, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 }[e.key]; if (d) { e.preventDefault(); setIdx(i, v + d); } if (e.key === 'Home') setIdx(i, min); if (e.key === 'End') setIdx(i, max); } },
          props.showValue && h('span', { className: 'fd-slider-tip' }, props.format ? props.format(v) : v));
      })),
    props.iconEnd && ic(props.iconEnd, 20));
}

export { Autocomplete, COUNTRIES, Combobox, CurrencyInput, InputOTP, MultiSelect, NumberInput, OptionList, PhoneInput, Select, Slider, TagInput, TimePicker, filterOpts, highlight, moveActive, norm, textOf };
