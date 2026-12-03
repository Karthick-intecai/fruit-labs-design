'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CommandPalette, IconButton, Toaster, useHotkey } from '@fruit-labs/design';
import pkg from '../../../../packages/react/package.json';
import { Logo } from '@/components/Logo';
import { components, docs, groups, REPO } from '@/lib/site';

const { version } = pkg;

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const home = path === '/';
  useHotkey('k', () => setSearch(true));
  useEffect(() => { setMenu(false); setSearch(false); }, [path]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    localStorage.setItem('fd-theme', root.dataset.theme);
  };
  const go = (href: string) => () => { setSearch(false); router.push(href); };
  const commands = [
    { label: 'Docs', items: docs.map((d) => ({ label: d.title, onSelect: go(d.href) })) },
    { label: 'Components', items: components.map((c) => ({ label: c.name, onSelect: go(`/components/${c.slug}/`) })) },
  ];
  const link = (href: string, label: string) => (
    <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>
  );

  return (
    <div className={home ? 'home' : undefined}>
      <header className="top">
        <span className="menu-btn">
          <IconButton icon={menu ? 'xmark' : 'menu'} label="Menu" onClick={() => setMenu(!menu)} />
        </span>
        <Link className="brand" href="/"><Logo height={30} /></Link>
        <Link className="top-link" href="/docs/installation/">Docs</Link>
        <Link className="top-link" href="/components/">Components</Link>
        <Link className="top-link" href="/templates/">Templates</Link>
        <Link className="top-link" href="/themes/">Themes</Link>
        <a className="top-link" href={REPO}>GitHub</a>
        <IconButton icon="search" label="Search (⌘K)" onClick={() => setSearch(true)} />
        <IconButton icon="moon" label="Switch light or dark" onClick={toggleTheme} />
      </header>
      <div className={home ? undefined : 'layout'}>
        <nav className={`side${menu ? ' open' : ''}`} aria-label="Documentation" hidden={home && !menu}>
          <h4>Get started</h4>
          {docs.map((d) => link(d.href, d.title))}
          {link('/components/', 'All components')}
          {groups.map((g) => (
            <div key={g.group}>
              <h4>{g.group}</h4>
              {g.items.map((c) => link(`/components/${c.slug}/`, c.name))}
            </div>
          ))}
        </nav>
        <main>{children}</main>
      </div>
      <footer className="foot">
        <div>
          <Logo height={28} />
          <p>Designed and developed by <a href="https://github.com/ms-vishwanath">Vishwanath</a>, open-source contributor.</p>
          <p>v{version} · MIT licensed code. © Fruit Labs.</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/docs/installation/">Docs</Link>
          <Link href="/components/">Components</Link>
          <Link href="/docs/mcp/">MCP</Link>
          <Link href="/changelog/">Changelog</Link>
          <a href="/llms.txt">llms.txt</a>
          <a href={REPO}>GitHub</a>
          <Link href="/trademark/">Name and logo policy</Link>
        </nav>
      </footer>
      <CommandPalette open={search} onClose={() => setSearch(false)} groups={commands} placeholder="Search docs and components" />
      <Toaster />
    </div>
  );
}
