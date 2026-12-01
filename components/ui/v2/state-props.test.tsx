import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import * as Accordion from '@/components/ui/v2/accordion';
import * as Select from '@/components/ui/v2/select';
import * as Slider from '@/components/ui/v2/slider';
import * as Switch from '@/components/ui/v2/switch';

// UI SDK lets `className` and `children` be functions of a part's state.
// These wrappers once passed them through `cn` or typed them as plain
// content, which silently dropped the function.

test('Switch.Root applies a className function of its state', () => {
  render(<Switch.Root aria-label="Wi-Fi" className={(state) => (state.checked ? 'is-on' : 'is-off')} />);
  const control = screen.getByRole('switch', { name: 'Wi-Fi' });

  expect(control.className).toContain('is-off');
  fireEvent.click(control);
  expect(control.className).toContain('is-on');
  expect(control.className).not.toContain('is-off');
});

test('Slider.Root applies a className function and passes state to children', () => {
  const { container } = render(
    <Slider.Root defaultValue={30} className={(state) => (state.disabled ? 'is-disabled' : 'is-enabled')}>
      {(state) => <span data-testid="slider-children">{state.disabled ? 'off' : 'on'}</span>}
    </Slider.Root>,
  );

  expect(container.querySelector('.is-enabled')).toBeTruthy();
  expect(screen.getByTestId('slider-children').textContent).toBe('on');
});

test('Accordion.Panel resolves className and children from the panel state', () => {
  render(
    <Accordion.Root defaultValue={['a']} aria-label="Questions">
      <Accordion.Item value="a">
        <Accordion.Header>
          <Accordion.Trigger>Question</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel className={(state) => (state.open ? 'panel-open' : 'panel-closed')}>
          {(state) => (state.open ? 'Open answer' : 'Closed answer')}
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>,
  );

  const answer = screen.getByText('Open answer');
  expect(answer.className).toContain('panel-open');
  expect(answer.className).toContain('text-paragraph-sm');
});

test('Select.Trigger passes its state to children and keeps the arrow', () => {
  const { container } = render(
    <Select.Root placeholder="Pick a fruit">
      <Select.Trigger aria-label="Fruit">
        {(state) => <span data-testid="trigger-children">{state.open ? 'open' : 'closed'}</span>}
      </Select.Trigger>
      <Select.Content>
        <Select.Item value="apple">Apple</Select.Item>
      </Select.Content>
    </Select.Root>,
  );

  expect(screen.getByTestId('trigger-children').textContent).toBe('closed');
  expect(container.querySelector('svg')).toBeTruthy();
});
