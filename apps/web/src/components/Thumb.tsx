'use client';
import { useEffect, useState } from 'react';
import { templates } from '@/templates';

// A small live picture of a template. Not interactive and hidden from screen readers.
export function Thumb({ slug }: { slug: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const Screen = templates[slug];
  return <div className="thumb" aria-hidden="true" inert><div>{mounted && <Screen />}</div></div>;
}
