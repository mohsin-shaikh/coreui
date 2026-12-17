import { useState } from 'react';

import * as Avatar from '@coreui/ui/avatar';
import * as Button from '@coreui/ui/button';
import * as Checkbox from '@coreui/ui/checkbox';
import * as Divider from '@coreui/ui/divider';
import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';
import * as Meter from '@coreui/ui/meter';
import * as PasswordInput from '@coreui/ui/password-input';
import * as ProgressBar from '@coreui/ui/progress-bar';
import * as Select from '@coreui/ui/select';
import * as Slider from '@coreui/ui/slider';
import * as Switch from '@coreui/ui/switch';

const visibility = [
  { value: 'private', label: 'Private' },
  { value: 'team', label: 'Team' },
  { value: 'public', label: 'Public' },
];

export function Screen() {
  const [storage, setStorage] = useState(80);
  const [progress, setProgress] = useState(20);
  const [notice, setNotice] = useState('Nothing saved yet.');

  return (
    <form
      className="flex flex-col gap-8"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get('project') || 'Apollo');
        const vis = String(data.get('visibility') || 'private');
        setNotice(`Saved ${name} as ${vis}.`);
      }}
    >
      <div className="flex items-center gap-3">
        <Avatar.Root size="40" color="blue" aria-label="Project owner">
          <Avatar.Fallback>AL</Avatar.Fallback>
        </Avatar.Root>
        <div>
          <h1 className="text-label-md text-text-strong-950">Apollo</h1>
          <p className="text-paragraph-xs text-text-sub-600">Project settings</p>
        </div>
      </div>

      <Field.Root name="project">
        <Field.Label>Project name</Field.Label>
        <Input.Root defaultValue="Apollo">
          <Input.Control autoComplete="off" />
        </Input.Root>
      </Field.Root>

      <Select.Root name="visibility" defaultValue="private">
        <Select.Label>Visibility</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          {visibility.map((item) => (
            <Select.Item key={item.value} value={item.value}>
              {item.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>

      <label className="flex items-center justify-between gap-4 text-paragraph-sm text-text-strong-950">
        Email notifications
        <Switch.Root name="email" />
      </label>

      <label className="flex items-center gap-2 text-paragraph-sm text-text-strong-950">
        <Checkbox.Root name="changelog" />
        Publish the changelog
      </label>

      <div className="flex flex-col gap-3">
        <Meter.Root value={storage} max={250} format={(value) => `${value} GB / 250 GB`}>
          <div className="flex items-center justify-between gap-3">
            <Meter.Label>Storage used</Meter.Label>
            <Meter.Value />
          </div>
          <Meter.Track>
            <Meter.Indicator />
          </Meter.Track>
        </Meter.Root>
        <Slider.Root
          value={storage}
          min={0}
          max={250}
          step={10}
          onValueChange={(next) => {
            if (typeof next === 'number') setStorage(next);
          }}
        >
          <Slider.Thumb aria-label="Storage reading" />
        </Slider.Root>
      </div>

      <Field.Root name="access">
        <Field.Label>Access key</Field.Label>
        <PasswordInput.Root autoComplete="off">
          <PasswordInput.Control />
          <PasswordInput.Toggle />
        </PasswordInput.Root>
        <Field.Description>The bridge can set this. The snapshot redacts the value.</Field.Description>
      </Field.Root>

      <Field.Root>
        <Field.Label>Legacy note</Field.Label>
        <Field.Control placeholder="A person can type here" />
        <Field.Description>Native field. The bridge cannot fill it.</Field.Description>
      </Field.Root>

      <div className="flex flex-col gap-3">
        <ProgressBar.Root value={progress}>
          <div className="flex items-center justify-between gap-3">
            <ProgressBar.Label>Publish progress</ProgressBar.Label>
            <ProgressBar.Value />
          </div>
          <ProgressBar.Track>
            <ProgressBar.Indicator />
          </ProgressBar.Track>
        </ProgressBar.Root>
        <Button.Root
          type="button"
          variant="neutral"
          mode="stroke"
          onClick={() => setProgress((current) => Math.min(100, current + 20))}
        >
          Advance publish
        </Button.Root>
      </div>

      <Divider.Root />

      <div className="flex flex-wrap items-center gap-3">
        <Button.Root type="submit" variant="primary" mode="filled">
          Save project
        </Button.Root>
        <Button.Root
          type="button"
          variant="error"
          mode="stroke"
          data-agent-confirm="Deletes the Apollo project."
          onClick={() => setNotice('Project deleted.')}
        >
          Delete project
        </Button.Root>
      </div>

      <p className="text-paragraph-sm text-text-sub-600" role="status">
        {notice}
      </p>
    </form>
  );
}
