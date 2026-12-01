import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';

import * as Dialog from '@/components/ui/v2/dialog';
import * as Dropdown from '@/components/ui/v2/dropdown';
import * as Listbox from '@/components/ui/v2/listbox';
import * as Slider from '@/components/ui/v2/slider';

// Parts that v2 added so it offers everything its UI SDK modules do.

test('Listbox.Items renders styled options, groups and separators from data', async () => {
  const user = userEvent.setup();
  render(
    <Listbox.Root aria-label="Plan">
      <Listbox.Items
        items={[
          'Free',
          { value: 'pro', label: 'Pro' },
          { type: 'separator' },
          { type: 'group', label: 'Sales', items: [{ value: 'enterprise', label: 'Enterprise', disabled: true }] },
        ]}
      />
    </Listbox.Root>,
  );

  const options = screen.getAllByRole('option');
  expect(options.map((option) => option.textContent)).toEqual(['Free', 'Pro', 'Enterprise']);
  expect(options[2].getAttribute('aria-disabled')).toBe('true');
  expect(options[0].className).toContain('text-paragraph-sm');
  expect(screen.getByRole('group', { name: 'Sales' })).toBeTruthy();

  await user.click(options[1]);
  expect(options[1].getAttribute('aria-selected')).toBe('true');
});

test('Dropdown.Items renders items, checkboxes, radios and submenus from data', async () => {
  const user = userEvent.setup();
  render(
    <Dropdown.Root>
      <Dropdown.Trigger>Options</Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Items
          items={[
            { value: 'rename', label: 'Rename', shortcut: 'mod+r' },
            { type: 'checkbox', value: 'pinned', label: 'Pinned', defaultChecked: true },
            { type: 'radio-group', name: 'sort', label: 'Sort', defaultValue: 'name', items: [{ value: 'name', label: 'Name' }, { value: 'date', label: 'Date' }] },
            { type: 'separator' },
            { type: 'submenu', label: 'Share', items: ['Email'] },
            { value: 'delete', label: 'Delete', destructive: true },
          ]}
        />
      </Dropdown.Content>
    </Dropdown.Root>,
  );

  await user.click(screen.getByRole('button', { name: 'Options' }));
  const menu = screen.getByRole('menu');

  expect(within(menu).getByRole('menuitem', { name: /Rename/ })).toBeTruthy();
  expect(within(menu).getByRole('menuitemcheckbox', { name: 'Pinned' }).getAttribute('aria-checked')).toBe('true');
  expect(within(menu).getByRole('menuitemradio', { name: 'Name' }).getAttribute('aria-checked')).toBe('true');
  expect(within(menu).getByRole('menuitem', { name: 'Share' }).getAttribute('aria-haspopup')).toBe('menu');
  expect(within(menu).getByRole('menuitem', { name: 'Delete' }).hasAttribute('data-destructive')).toBe(true);
});

test('Dialog.Shortcut shows the trigger keys and the trigger exposes them', () => {
  render(
    <Dialog.Root>
      <Dialog.Trigger shortcut="mod+j">
        New contact
        <Dialog.Shortcut />
      </Dialog.Trigger>
    </Dialog.Root>,
  );

  const trigger = screen.getByRole('button', { name: /New contact/ });
  expect(trigger.getAttribute('aria-keyshortcuts')).toBeTruthy();
  const keys = trigger.querySelector('[data-slot="dialog-shortcut"]');
  expect(keys?.textContent).toMatch(/J/);
  expect(keys?.className).toContain('ring-stroke-soft-200');
});

test('Slider.Value shows the current value', () => {
  render(
    <Slider.Root defaultValue={40} aria-label="Volume">
      <Slider.Value />
      <Slider.Thumb aria-label="Volume" />
    </Slider.Root>,
  );

  const value = document.querySelector('[data-slot="slider-value"]');
  expect(value?.textContent).toBe('40');
  fireEvent.keyDown(screen.getByRole('slider'), { key: 'ArrowRight' });
  expect(value?.textContent).toBe('41');
});
