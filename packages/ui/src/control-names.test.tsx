import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import * as Carousel from './carousel';
import * as DatePicker from './date-picker';
import * as NumberInput from './number-input';
import * as Select from './select';

test('a number field stays a textbox and its step buttons are named', () => {
  render(
    <NumberInput.Root defaultValue={2}>
      <NumberInput.Group>
        <NumberInput.Decrement />
        <NumberInput.Control aria-label="Quantity" />
        <NumberInput.Increment />
      </NumberInput.Group>
    </NumberInput.Root>,
  );

  expect(screen.getByRole('textbox', { name: 'Quantity' })).toBeTruthy();
  expect(screen.queryByRole('spinbutton')).toBeNull();
  expect(screen.getByRole('button', { name: 'Decrease value' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Increase value' })).toBeTruthy();
});

test('carousel icon controls have names', () => {
  render(
    <Carousel.Root aria-label="Photos">
      <Carousel.Viewport>
        <Carousel.Content>
          <Carousel.Item>One</Carousel.Item>
          <Carousel.Item>Two</Carousel.Item>
        </Carousel.Content>
      </Carousel.Viewport>
      <Carousel.Previous />
      <Carousel.Next />
      <Carousel.IndicatorGroup>
        <Carousel.Indicator />
        <Carousel.Indicator />
      </Carousel.IndicatorGroup>
    </Carousel.Root>,
  );

  expect(screen.getByRole('button', { name: 'Previous slide' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Next slide' })).toBeTruthy();
  expect(screen.getByRole('tablist', { name: 'Choose a page' })).toBeTruthy();
  expect(screen.getByRole('tab', { name: 'Page 1' })).toBeTruthy();
});

test('a custom carousel label replaces the default', () => {
  render(
    <Carousel.Root aria-label="Photos">
      <Carousel.Previous aria-label="Back">Back</Carousel.Previous>
    </Carousel.Root>,
  );

  expect(screen.getByRole('button', { name: 'Back' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Previous slide' })).toBeNull();
});

test('an icon-only select clear is named', () => {
  render(
    <Select.Root defaultValue="apple">
      <Select.Label>Fruit</Select.Label>
      <Select.Clear />
      <Select.Trigger>
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        <Select.Item value="apple">Apple</Select.Item>
      </Select.Content>
    </Select.Root>,
  );

  expect(screen.getByRole('button', { name: 'Clear selection' })).toBeTruthy();
});

test('the default date field is named, including a range', () => {
  const { unmount } = render(<DatePicker.Root />);
  expect(screen.getByRole('textbox', { name: 'Date' })).toBeTruthy();
  unmount();

  render(<DatePicker.Root mode="range" />);
  expect(screen.getByRole('textbox', { name: 'Start date' })).toBeTruthy();
  expect(screen.getByRole('textbox', { name: 'End date' })).toBeTruthy();
});

test('an icon-only date clear is named', () => {
  render(
    <DatePicker.Root>
      <DatePicker.Clear />
    </DatePicker.Root>,
  );

  expect(screen.getByRole('button', { name: 'Clear date' })).toBeTruthy();
});

function FruitSelect() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <>
      <Select.Root value={value} onValueChange={setValue} placeholder="Pick a fruit">
        <Select.Label>Fruit</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="apple">Apple</Select.Item>
          <Select.Item value="pear">Pear</Select.Item>
        </Select.Content>
      </Select.Root>
      <p>{value ?? 'None'}</p>
    </>
  );
}

test('an agent can choose a select value', async () => {
  const agent = createAgent();
  render(<FruitSelect />);

  const components = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');

  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  expect(components.map((entry) => entry.label)).toContain('Fruit');

  const result = await agent.act({
    steps: [{ ref: 'Fruit', action: 'setValue', args: ['Apple'] }],
  });

  expect(result.ok, result.error?.message).toBe(true);
  expect(screen.getByText('Apple')).toBeTruthy();
});
