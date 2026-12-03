'use client';
// title: Selectable and sortable
import { Table } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <Table
        caption="Team"
        selectable
        rowKey="id"
        columns={[{ key: 'name', header: 'Name', sortable: true }, { key: 'role', header: 'Role' }]}
        rows={[{ id: 1, name: 'Ada', role: 'Owner' }, { id: 2, name: 'Marco', role: 'Editor' }]}
      />
    </div>
  );
}
