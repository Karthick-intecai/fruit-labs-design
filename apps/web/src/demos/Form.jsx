'use client';
import * as React from 'react';
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Form,
  FormRow,
  Select,
  TextField,
  Textarea,
  useForm,
} from '@fruit-labs/design';

export default function Demo() {
  const f = useForm({
    initialValues: {
      first: 'Ada',
      last: '',
      email: '',
      role: '',
      bio: '',
      terms: false,
    },
    rules: {
      first: {
        required: 'Enter your first name.',
      },
      last: {
        required: 'Enter your last name.',
      },
      email: {
        required: 'Enter your email.',
        pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
        patternMessage: 'Enter a full email address, like name@company.com.',
      },
      role: {
        required: 'Choose a role.',
      },
      terms: {
        required: 'Accept the terms to continue.',
      },
    },
    onSubmit: (v) => new Promise((r) => setTimeout(r, 800)),
  });
  return (
    <Card>
      <Form
        columns={2}
        title="Create account"
        description="Tell us about you."
        onSubmit={f.handleSubmit}
        error={f.errors._form}
        actions={
          <>
            {f.submitted && (
              <Badge tone="success" dot>
                Saved
              </Badge>
            )}
            <Button variant="gray" onClick={f.reset}>
              Cancel
            </Button>
            <Button type="submit" loading={f.submitting}>
              Create account
            </Button>
          </>
        }
      >
        <TextField label="First name" autoComplete="given-name" {...f.field('first')} />
        <TextField label="Last name" autoComplete="family-name" {...f.field('last')} />
        <FormRow span="full">
          <TextField
            label="Work email"
            type="email"
            icon="mail"
            autoComplete="email"
            {...f.field('email')}
          />
        </FormRow>
        <Select
          label="Role"
          placeholder="Choose a role"
          options={['Designer', 'Engineer', 'Product manager', 'Other']}
          {...f.field('role', 'value')}
        />
        <TextField label="Company" optional placeholder="Acme Inc." />
        <FormRow span="full">
          <Textarea label="Bio" optional maxLength={200} showCount {...f.field('bio')} />
        </FormRow>
        <FormRow span="full">
          <Checkbox {...f.field('terms', 'checked')}>I accept the terms</Checkbox>
        </FormRow>
      </Form>
    </Card>
  );
}
