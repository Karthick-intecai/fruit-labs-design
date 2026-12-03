'use client';
import * as React from 'react';

const useState = React.useState;
const useEffect = React.useEffect;
const useCallback = React.useCallback;

function cx(..._: any[]): string { var out = []; for (var i = 0; i < arguments.length; i++) { var a = arguments[i]; if (a) out.push(a); } return out.join(' '); }
function rest(props: object, omit: string[]): any { var o: any = {}; for (var k in props) { if (omit.indexOf(k) === -1 && k !== 'children') o[k] = (props as any)[k]; } return o; }
function useControlled(value: any, def: any, onChange?: (v: any) => void): [any, (v: any) => void] {
  var s = useState(def); var isC = value !== undefined; var v = isC ? value : s[0];
  var set = useCallback(function (n) { if (!isC) s[1](n); if (onChange) onChange(n); }, [isC, onChange]);
  return [v, set];
}
function useOutside(ref: any, open: any, close: () => void) {
  useEffect(function () {
    if (!open) return;
    function onDown(e) { if (ref.current && !ref.current.contains(e.target)) close(); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('mousedown', onDown); document.addEventListener('keydown', onKey);
    return function () { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);
}

export { cx, rest, useControlled, useOutside };
