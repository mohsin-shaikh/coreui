'use client';

import * as React from 'react';

import * as Select from '@/components/ui/v2/select';

const regions = [
  {
    label: 'Americas',
    items: [
      { value: 'br', label: 'Brazil' },
      { value: 'ca', label: 'Canada' },
      { value: 'mx', label: 'Mexico' },
    ],
  },
  {
    label: 'Europe',
    items: [
      { value: 'fr', label: 'France' },
      { value: 'de', label: 'Germany' },
      { value: 'es', label: 'Spain' },
    ],
  },
  {
    label: 'Asia Pacific',
    items: [
      { value: 'au', label: 'Australia' },
      { value: 'jp', label: 'Japan' },
      { value: 'sg', label: 'Singapore' },
    ],
  },
];

export default function SelectSearchDemo() {
  return (
    <div className="w-full max-w-[300px]">
      <Select.Root placeholder="Select a country" defaultValue="jp">
        <Select.Label>Country</Select.Label>
        <div className="flex items-center gap-1">
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Clear aria-label="Clear country" />
        </div>
        <Select.Content>
          <Select.Input aria-label="Search countries" placeholder="Search countries…" />
          <Select.Empty>No countries found.</Select.Empty>
          <Select.List>
            {regions.map((group, index) => (
              <React.Fragment key={group.label}>
                {index > 0 && <Select.Separator />}
                <Select.Group>
                  <Select.GroupLabel>{group.label}</Select.GroupLabel>
                  {group.items.map((item) => (
                    <Select.Item key={item.value} value={item.value} label={item.label}>
                      {item.label}
                    </Select.Item>
                  ))}
                </Select.Group>
              </React.Fragment>
            ))}
          </Select.List>
        </Select.Content>
      </Select.Root>
    </div>
  );
}

export const code = `'use client';

import * as React from 'react';

import * as Select from '@/components/ui/v2/select';

const regions = [
  {
    label: 'Americas',
    items: [
      { value: 'br', label: 'Brazil' },
      { value: 'ca', label: 'Canada' },
      { value: 'mx', label: 'Mexico' },
    ],
  },
  {
    label: 'Europe',
    items: [
      { value: 'fr', label: 'France' },
      { value: 'de', label: 'Germany' },
      { value: 'es', label: 'Spain' },
    ],
  },
  {
    label: 'Asia Pacific',
    items: [
      { value: 'au', label: 'Australia' },
      { value: 'jp', label: 'Japan' },
      { value: 'sg', label: 'Singapore' },
    ],
  },
];

export function SelectSearchDemo() {
  return (
    <div className="w-full max-w-[300px]">
      <Select.Root placeholder="Select a country" defaultValue="jp">
        <Select.Label>Country</Select.Label>
        <div className="flex items-center gap-1">
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Clear aria-label="Clear country" />
        </div>
        <Select.Content>
          <Select.Input aria-label="Search countries" placeholder="Search countries…" />
          <Select.Empty>No countries found.</Select.Empty>
          <Select.List>
            {regions.map((group, index) => (
              <React.Fragment key={group.label}>
                {index > 0 && <Select.Separator />}
                <Select.Group>
                  <Select.GroupLabel>{group.label}</Select.GroupLabel>
                  {group.items.map((item) => (
                    <Select.Item key={item.value} value={item.value} label={item.label}>
                      {item.label}
                    </Select.Item>
                  ))}
                </Select.Group>
              </React.Fragment>
            ))}
          </Select.List>
        </Select.Content>
      </Select.Root>
    </div>
  );
}`;
