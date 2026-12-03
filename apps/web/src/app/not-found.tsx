import { Button } from '@fruit-labs/design';

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p className="lead">That page does not exist.</p>
      <Button href="/components/">Browse components</Button>
    </>
  );
}
