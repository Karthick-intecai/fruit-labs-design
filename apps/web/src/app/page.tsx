import Link from 'next/link';
import { Button, Icon } from '@fruit-labs/design';
import { Demo } from '@/components/Demo';
import { Examples } from '@/components/Examples';
import { StartBox } from '@/components/StartBox';
import { components, groups } from '@/lib/site';

const features = [
  { icon: 'moon', color: 'grape', title: 'Light and dark', text: 'Every colour has both values. Follows the system or your own switch.' },
  { icon: 'play', color: 'cherry', title: 'Made for agent apps', text: 'Chat, tool calls, plans, approvals, diffs and artifacts, ready to use.' },
  { icon: 'grid', color: 'tangerine', title: 'Any web stack', text: 'React components, or plain CSS and tokens for Vue, Svelte, Django and more.' },
  { icon: 'copy', color: 'lime', title: 'Own the code', text: 'Install from npm or copy the source with the shadcn CLI. MIT licensed.' },
];
const showcase = [
  ['PromptInput', 'ApprovalCard', 'SegmentedControl', 'Progress'],
  ['StatTile', 'Button', 'ToolCall', 'Rating'],
  ['Switch', 'AgentPlan', 'Slider', 'TokenMeter'],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareSourceCode',
  name: 'Fruit Design',
  description: 'Open-source React component library and design system with light and dark mode and AI agent UI.',
  url: 'https://design.fruitlabs.online',
  codeRepository: 'https://github.com/fruit-labs-org/fruit-labs-design',
  programmingLanguage: 'TypeScript',
  license: 'https://opensource.org/license/mit',
  author: { '@type': 'Person', name: 'Vishwanath', url: 'https://github.com/ms-vishwanath' },
  publisher: { '@type': 'Organization', name: 'Fruit Labs', url: 'https://design.fruitlabs.online' },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <Link className="pill" href="/docs/mcp/">New: MCP server for your coding agent →</Link>
        <h1>
          Interfaces that feel <span className="fruity">fresh</span>.
        </h1>
        <p className="lead">
          Fruit Design is {components.length} calm, glassy, rounded components for web apps and AI products. Open source.
        </p>
        <div className="actions">
          <Button size="lg" href="/docs/installation/">Get started</Button>
          <Button size="lg" variant="gray" href="/components/">Browse components</Button>
        </div>
        <StartBox />
      </section>

      <section className="block">
        <h2>Whole screens, same pieces</h2>
        <p className="lead">Describe your app to your agent and it assembles screens like these from the library.</p>
        <Examples />
      </section>

      <section className="block">
        <h2>Play with it</h2>
        <p className="lead">These are the real components, not pictures.</p>
        <div className="bento">
          {showcase.map((column, i) => (
            <div key={i}>
              {column.map((n) => <Demo key={n} name={n} />)}
            </div>
          ))}
        </div>
      </section>

      <section className="block features">
        {features.map((f) => (
          <div className="card" key={f.title}>
            <span className="tile" style={{ background: `var(--fruit-${f.color})` }}><Icon name={f.icon} /></span>
            <strong>{f.title}</strong>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      <section className="block">
        <h2>Everything in the basket</h2>
        <div className="chips">
          {groups.map((g) => (
            <Link key={g.group} href={`/components/#${g.group.toLowerCase()}`}>
              {g.group} <span>{g.items.length}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="block cta">
        <h2>Start building</h2>
        <p className="lead">One command, or one prompt to your agent.</p>
        <div className="actions">
          <Button size="lg" href="/docs/installation/">Installation guide</Button>
          <Button size="lg" variant="gray" href="/docs/agents/">Use with AI agents</Button>
        </div>
      </section>
    </>
  );
}
