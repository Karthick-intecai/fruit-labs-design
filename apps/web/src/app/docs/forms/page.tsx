import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { Code } from '@/components/Code';
import { Demo } from '@/components/Demo';

export const metadata: Metadata = { title: 'Forms', description: "Build accessible React forms with validation, errors and hints using Fruit Design." };

export default function Forms() {
  return (
    <>
      <PageHead crumb="Docs" color="grape" title="Forms" lead={<>One recipe for every form: <code>useForm</code>, <code>Form</code> and <code>FormRow</code>.</>} />
      <Demo name="Form" height={640} />
      <h2>Bindings</h2>
      <Code>{`f.field('email')             // text inputs
f.field('role', 'value')     // Select, MultiSelect, DatePicker, NumberInput, RadioGroup
f.field('terms', 'checked')  // Checkbox, Switch`}</Code>
      <h2>Rules</h2>
      <ul>
        <li>The <code>required</code> rule adds the asterisk and <code>aria-required</code>.</li>
        <li>Errors show after a field loses focus, and for every field on submit.</li>
        <li>Server errors: reject with <code>{'{ fieldErrors }'}</code> or an <code>Error</code>.</li>
        <li>Two columns on desktop, one under 640px.</li>
        <li>Actions sit bottom right: Cancel, then the submit button.</li>
      </ul>
    </>
  );
}
