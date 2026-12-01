'use client';

import { useEffect, useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Toast from '@/components/ui/v2/toast';

export default function ToastDemo() {
  const [toaster] = useState(() => Toast.createToaster());
  const [archived, setArchived] = useState(false);
  useEffect(() => () => { toaster.dismiss(); }, [toaster]);

  return <div className="flex w-full max-w-lg flex-col gap-4">
    <div className="flex flex-wrap gap-3">
      <Button.Root onClick={() => toaster.success('Changes saved', { description: 'Your workspace preferences are up to date.' })}>Show success</Button.Root>
      <Button.Root onClick={() => toaster.info('Update available', { description: 'A new workspace version is ready.' })}>Show info</Button.Root>
      <Button.Root onClick={() => toaster.warning('Storage almost full', { description: 'Review your files to make more space.' })}>Show warning</Button.Root>
      <Button.Root onClick={() => toaster.error('Could not save changes', { description: 'Check your connection and try again.' })}>Show error</Button.Root>
      <Button.Root disabled={archived} onClick={() => {
        setArchived(true);
        toaster('Project archived', {
          id: 'archived-project',
          description: 'You can undo this change.',
          duration: Infinity,
          action: { label: 'Undo', onAction: () => setArchived(false) },
        });
      }}>Archive project</Button.Root>
    </div>
    <p role="status" aria-label="Project status" className="text-paragraph-sm text-text-sub-600">{archived ? 'Project archived.' : 'Project active.'}</p>
    <p className="text-paragraph-xs text-text-sub-600">Notifications appear at the bottom right and pause while hovered or focused. Press F6 to reach them, then Escape to dismiss. The archive notification stays until dismissed.</p>
    <Toast.Region toaster={toaster} aria-label="Workspace notifications" />
  </div>;
}

export const code = `'use client';

import { useEffect, useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Toast from '@/components/ui/v2/toast';

export function ToastDemo() {
  const [toaster] = useState(() => Toast.createToaster());
  const [archived, setArchived] = useState(false);
  useEffect(() => () => { toaster.dismiss(); }, [toaster]);

  return <div className="flex w-full max-w-lg flex-col gap-4">
    <div className="flex flex-wrap gap-3">
      <Button.Root onClick={() => toaster.success('Changes saved', { description: 'Your workspace preferences are up to date.' })}>Show success</Button.Root>
      <Button.Root onClick={() => toaster.info('Update available', { description: 'A new workspace version is ready.' })}>Show info</Button.Root>
      <Button.Root onClick={() => toaster.warning('Storage almost full', { description: 'Review your files to make more space.' })}>Show warning</Button.Root>
      <Button.Root onClick={() => toaster.error('Could not save changes', { description: 'Check your connection and try again.' })}>Show error</Button.Root>
      <Button.Root disabled={archived} onClick={() => {
        setArchived(true);
        toaster('Project archived', {
          id: 'archived-project',
          description: 'You can undo this change.',
          duration: Infinity,
          action: { label: 'Undo', onAction: () => setArchived(false) },
        });
      }}>Archive project</Button.Root>
    </div>
    <p role="status" aria-label="Project status" className="text-paragraph-sm text-text-sub-600">{archived ? 'Project archived.' : 'Project active.'}</p>
    <p className="text-paragraph-xs text-text-sub-600">Notifications appear at the bottom right and pause while hovered or focused. Press F6 to reach them, then Escape to dismiss. The archive notification stays until dismissed.</p>
    <Toast.Region toaster={toaster} aria-label="Workspace notifications" />
  </div>;
}`;
