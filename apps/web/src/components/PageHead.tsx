import type { ReactNode } from 'react';

export type Berry = 'cherry' | 'tangerine' | 'grape';

// The Berry Trio shapes, for decoration only. For the logo itself use <Logo>.
export function Berries({ className = '' }: { className?: string }) {
  return (
    <svg className={`berries ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle className="b1" cx="36" cy="62" r="24" />
      <circle className="b2" cx="64" cy="62" r="24" />
      <circle className="b3" cx="50" cy="40" r="24" />
      <path className="leaf" d="M50 16C56 4 72 4 78 10C70 19 58 21 50 16Z" />
    </svg>
  );
}

// The coloured title block at the top of every inner page.
export function PageHead({ title, lead, crumb, color = 'grape' }: { title: string; lead?: ReactNode; crumb?: ReactNode; color?: Berry }) {
  return (
    <div className={`phead on-${color}`}>
      <Berries className="crop" />
      {crumb && <p className="crumb">{crumb}</p>}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
