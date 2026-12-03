'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

type Item = { id: string; text: string };

// Reads the page's own headings, so pages need no extra markup.
export function Toc() {
  const path = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState('');

  useEffect(() => {
    const used = new Set<string>();
    const heads = [...document.querySelectorAll<HTMLElement>('main h2')].filter((h) => !h.closest('.preview, .thumb'));
    const found = heads.map((h) => {
      const text = h.textContent ?? '';
      // A section that already has an id is the link target; do not repeat the id on its heading.
      const section = h.closest<HTMLElement>('section[id]');
      if (section) return { id: section.id, text };
      let id = h.id || text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
      const base = id;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      h.id = id;
      return { id, text };
    });
    setItems(found);
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

    const update = () => {
      const passed = heads.filter((h) => h.getClientRects().length && h.getBoundingClientRect().top < 140);
      setActive(found[heads.indexOf(passed.at(-1) ?? heads[0])]?.id ?? '');
    };
    update();
    addEventListener('scroll', update, { passive: true });
    return () => removeEventListener('scroll', update);
  }, [path]);

  if (items.length < 2) return null;
  return (
    <nav className="toc" aria-label="On this page">
      <p>On this page</p>
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} aria-current={active === i.id ? 'location' : undefined}>{i.text}</a>
      ))}
    </nav>
  );
}
