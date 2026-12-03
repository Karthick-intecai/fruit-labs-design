import { CopyButton } from '@fruit-labs/design';

export function Code({ children }: { children: string }) {
  const text = children.replace(/\n+$/, '');
  return (
    <div className="codewrap">
      <pre tabIndex={0}><code>{text}</code></pre>
      <CopyButton text={text} />
    </div>
  );
}
