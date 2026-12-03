'use client';
import * as React from 'react';
import { useLocale } from './locale';
import type { CheckboxProps, ChipProps, RadioGroupProps, RadioProps, SegmentedControlProps, SwitchProps } from './types';
import { Icon, ic } from './icons';
import { cx, rest, useControlled } from './utils';

// Element creation is left loose; the public prop types live in types.ts.
const h: any = React.createElement;
const useEffect = React.useEffect;
const useRef = React.useRef;
const useId = React.useId || function () { const r = React.useRef('fd' + Math.random().toString(36).slice(2, 8)); return r.current; };

/* ---------- Selection ---------- */
function FieldMessage(props: any) {
  if (props.error) return h('span', { id: props.id, className: 'fd-field-help fd-field-help--error', role: 'alert' }, h(Icon, { name: 'warning', size: 14 }), props.error);
  if (props.hint) return h('span', { id: props.id, className: 'fd-field-help' }, props.hint);
  return null;
}
function Switch(props: SwitchProps) {
  var st = useControlled(props.checked, !!props.defaultChecked, props.onChange), mid = useId();
  var msg = props.error || props.hint;
  var btn = h('button', { type: 'button', role: 'switch', name: props.name, 'aria-checked': st[0] ? 'true' : 'false', 'aria-label': props.label && !props.showLabel ? props.label : undefined,
    'aria-invalid': props.error ? 'true' : undefined, 'aria-required': props.required ? 'true' : undefined, 'aria-describedby': msg ? mid : undefined,
    id: props.id, disabled: props.disabled, className: cx('fd-switch', props.error && 'fd-switch--invalid', !msg && props.className), onClick: function () { st[1](!st[0]); }, onBlur: props.onBlur }, h('span', null));
  var core = props.label && props.showLabel ? h('label', { className: 'fd-switch-row' }, btn, h('span', null, props.label, props.required && h('span', { className: 'fd-req', 'aria-hidden': 'true' }, ' *'))) : btn;
  if (!msg) return core;
  return h('div', { className: cx('fd-choice-field', props.className) }, core, h(FieldMessage, { id: mid, error: props.error, hint: props.hint }));
}
function Checkbox(props: CheckboxProps) {
  var ref = useRef(null), mid = useId();
  var st = useControlled(props.checked, !!props.defaultChecked, props.onChange);
  useEffect(function () { if (ref.current) ref.current.indeterminate = !!props.indeterminate; }, [props.indeterminate]);
  var msg = props.error || props.hint;
  var box = h('label', { className: cx('fd-check', props.error && 'fd-check--invalid', !msg && props.className) },
    h('input', { ref: ref, type: 'checkbox', checked: st[0], disabled: props.disabled, name: props.name, required: props.required, 'aria-label': props.children ? undefined : props.label,
      'aria-invalid': props.error ? 'true' : undefined, 'aria-describedby': msg ? mid : undefined, onBlur: props.onBlur, onChange: function (e) { st[1](e.target.checked); } }),
    h('span', null, (st[0] || props.indeterminate) && h(Icon, { name: props.indeterminate ? 'minus' : 'check', size: 14, strokeWidth: 3 })),
    props.children && h('span', null, props.children, props.required && h('span', { className: 'fd-req', 'aria-hidden': 'true' }, ' *')));
  if (!msg) return box;
  return h('div', { className: cx('fd-choice-field', props.className) }, box, h(FieldMessage, { id: mid, error: props.error, hint: props.hint }));
}
function Radio(props: RadioProps) {
  return h('label', { className: cx('fd-radio', props.invalid && 'fd-radio--invalid', props.className) },
    h('input', { type: 'radio', name: props.name, value: props.value, checked: props.checked, defaultChecked: props.defaultChecked, disabled: props.disabled, 'aria-invalid': props.invalid ? 'true' : undefined, onChange: props.onChange }),
    h('span', null), props.children);
}
function RadioGroup(props: RadioGroupProps) {
  var name = useId(), mid = useId();
  var st = useControlled(props.value, props.defaultValue, props.onChange);
  var msg = props.error || props.hint;
  return h('fieldset', { role: 'radiogroup', className: cx('fd-radio-group', props.error && 'fd-radio-group--invalid', props.className), 'aria-invalid': props.error ? 'true' : undefined, 'aria-required': props.required ? 'true' : undefined, 'aria-describedby': msg ? mid : undefined },
    props.label && h('legend', null, props.label, props.required && h('span', { className: 'fd-req', 'aria-hidden': 'true' }, ' *'), props.optional && h('span', { className: 'fd-opt' }, ' (optional)')),
    h('div', { className: 'fd-radio-options', style: props.inline ? { flexDirection: 'row', flexWrap: 'wrap', gap: 20 } : null },
      (props.options || []).map(function (o) {
        var opt = typeof o === 'string' ? { value: o, label: o } : o;
        return h(Radio, { key: opt.value, name: props.name || name, value: opt.value, checked: st[0] === opt.value, disabled: opt.disabled, invalid: !!props.error, onChange: function () { st[1](opt.value); } }, opt.label);
      })),
    h(FieldMessage, { id: mid, error: props.error, hint: props.hint }));
}
function SegmentedControl(props: SegmentedControlProps) {
  var st = useControlled(props.value, props.defaultValue !== undefined ? props.defaultValue : (props.options[0] && ((props.options[0] as any).value || props.options[0])), props.onChange);
  return h('div', { className: cx('fd-seg', props.className), role: 'group', 'aria-label': props.label, style: props.style },
    props.options.map(function (o) {
      var opt = typeof o === 'string' ? { value: o, label: o } : o;
      return h('button', { key: opt.value, type: 'button', 'aria-pressed': st[0] === opt.value ? 'true' : 'false', onClick: function () { st[1](opt.value); } }, opt.icon ? ic(opt.icon, 15) : null, opt.label);
    }));
}
function Chip(props: ChipProps) {
  const { t: tr } = useLocale();
  var o = rest(props, ['selected', 'icon', 'onRemove', 'variant', 'className']);
  o.type = 'button'; o.className = cx('fd-chip', props.variant === 'dashed' && 'fd-chip--dashed', props.className);
  if (props.selected !== undefined) o['aria-pressed'] = props.selected ? 'true' : 'false';
  return h('button', o, props.selected ? h(Icon, { name: 'check', size: 14, strokeWidth: 2.6 }) : props.icon && ic(props.icon, 14), props.children,
    props.onRemove && h('span', { className: 'fd-chip-remove', role: 'button', tabIndex: 0, 'aria-label': tr('Remove'), onClick: function (e) { e.stopPropagation(); props.onRemove(); } }, h(Icon, { name: 'xmark', size: 12, strokeWidth: 2.6 })));
}

export { Checkbox, Chip, FieldMessage, Radio, RadioGroup, SegmentedControl, Switch };
