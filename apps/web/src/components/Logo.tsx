// The wordmark is part of the artwork, so use the lockup files and never retype it.
// CSS shows the light or dark one to match the theme.
export function Logo({ height = 32 }: { height?: number }) {
  return (
    <>
      {(['light', 'dark'] as const).map((theme) => (
        <img
          key={theme}
          className={`logo logo-${theme}`}
          src={`/brand/fruit-design-lockup${theme === 'dark' ? '-dark' : ''}@2x.png`}
          alt="Fruit Design"
          height={height}
          style={{ height }}
        />
      ))}
    </>
  );
}
