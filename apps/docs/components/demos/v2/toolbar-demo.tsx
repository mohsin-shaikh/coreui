'use client';

import { useId, useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Input from '@/components/ui/v2/input';
import * as Toggle from '@/components/ui/v2/toggle';
import * as Toolbar from '@/components/ui/v2/toolbar';
import { cn } from '@/utils/cn';

export default function ToolbarDemo() {
  const id = useId();
  const [tools] = useState(Toolbar.createToolbarController);
  const [title, setTitle] = useState('Untitled document');
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <Button.Root type="button" className="self-start" onClick={() => tools.focus()}>Focus toolbar</Button.Root>
      <Toolbar.Root aria-label="Document tools" controller={tools}>
        <Toolbar.Group aria-label="Text style">
          <Toggle.Root pressed={bold} onPressedChange={setBold} className="font-semibold">Bold</Toggle.Root>
          <Toggle.Root pressed={italic} onPressedChange={setItalic} className="italic">Italic</Toggle.Root>
        </Toolbar.Group>
        <Toolbar.Separator />
        <Toolbar.Input
          aria-label="Document title"
          placeholder="Document title"
          render={<Input.Control value={title} onValueChange={setTitle} />}
        />
        <Toolbar.Separator />
        <Toolbar.Button onClick={() => { setBold(false); setItalic(false); }}>Clear formatting</Toolbar.Button>
        <Toolbar.Group disabled aria-label="Publishing">
          <Toolbar.Button>Publish</Toolbar.Button>
        </Toolbar.Group>
        <Toolbar.Link href={`#${id}-preview`}>Preview</Toolbar.Link>
      </Toolbar.Root>
      <p className="text-paragraph-xs text-text-sub-600">Publishing is unavailable for this document.</p>
      <div id={`${id}-preview`} tabIndex={-1} className="rounded-xl bg-bg-weak-50 p-4 outline-none">
        <h3 className="mb-2 text-label-md text-text-strong-950">{title || 'Untitled document'}</h3>
        <p className={cn('text-paragraph-sm text-text-sub-600', bold && 'font-semibold', italic && 'italic')}>
          Keep your editing controls together and move between them with the arrow keys.
        </p>
      </div>
      <output aria-label="Applied text styles" className="text-paragraph-xs text-text-sub-600">
        {[bold && 'Bold', italic && 'Italic'].filter(Boolean).join(', ') || 'None'}
      </output>
    </div>
  );
}

export const code = `'use client';

import { useId, useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Input from '@/components/ui/v2/input';
import * as Toggle from '@/components/ui/v2/toggle';
import * as Toolbar from '@/components/ui/v2/toolbar';
import { cn } from '@/utils/cn';

export function ToolbarDemo() {
  const id = useId();
  const [tools] = useState(Toolbar.createToolbarController);
  const [title, setTitle] = useState('Untitled document');
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <Button.Root type="button" className="self-start" onClick={() => tools.focus()}>Focus toolbar</Button.Root>
      <Toolbar.Root aria-label="Document tools" controller={tools}>
        <Toolbar.Group aria-label="Text style">
          <Toggle.Root pressed={bold} onPressedChange={setBold} className="font-semibold">Bold</Toggle.Root>
          <Toggle.Root pressed={italic} onPressedChange={setItalic} className="italic">Italic</Toggle.Root>
        </Toolbar.Group>
        <Toolbar.Separator />
        <Toolbar.Input
          aria-label="Document title"
          placeholder="Document title"
          render={<Input.Control value={title} onValueChange={setTitle} />}
        />
        <Toolbar.Separator />
        <Toolbar.Button onClick={() => { setBold(false); setItalic(false); }}>Clear formatting</Toolbar.Button>
        <Toolbar.Group disabled aria-label="Publishing">
          <Toolbar.Button>Publish</Toolbar.Button>
        </Toolbar.Group>
        <Toolbar.Link href={\`#\${id}-preview\`}>Preview</Toolbar.Link>
      </Toolbar.Root>
      <p className="text-paragraph-xs text-text-sub-600">Publishing is unavailable for this document.</p>
      <div id={\`\${id}-preview\`} tabIndex={-1} className="rounded-xl bg-bg-weak-50 p-4 outline-none">
        <h3 className="mb-2 text-label-md text-text-strong-950">{title || 'Untitled document'}</h3>
        <p className={cn('text-paragraph-sm text-text-sub-600', bold && 'font-semibold', italic && 'italic')}>
          Keep your editing controls together and move between them with the arrow keys.
        </p>
      </div>
      <output aria-label="Applied text styles" className="text-paragraph-xs text-text-sub-600">
        {[bold && 'Bold', italic && 'Italic'].filter(Boolean).join(', ') || 'None'}
      </output>
    </div>
  );
}`;
