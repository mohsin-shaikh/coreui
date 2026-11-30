'use client';

import { useState } from 'react';
import { RiFileLine, RiUploadCloud2Line } from '@remixicon/react';

import * as Field from '@/components/ui/v2/field';
import * as FileInput from '@/components/ui/v2/file-input';

const rejectionMessages: Record<string, string> = {
  'file-type': 'Choose an image or PDF.',
  'file-too-large': 'Files must be 5 MB or smaller.',
  'file-too-small': 'Empty files are not accepted.',
  'too-many-files': 'Choose up to 3 files.',
};

export default function FileInputDemo() {
  const [errors, setErrors] = useState<string[]>([]);

  return <Field.Root className="w-full max-w-md">
    <Field.Label>Attachments</Field.Label>
    <FileInput.Root name="attachments" multiple accept={['image/*', '.pdf']} maxFiles={3} minSize={1} maxSize={5_000_000} onValueChange={() => setErrors([])} onReject={(rejected) => setErrors([...new Set(rejected.map(({ file, reasons }) => file.name + ': ' + reasons.map((reason) => rejectionMessages[reason] ?? reason).join(' ')))])}>
      {({ value }) => <>
        <FileInput.Dropzone>
          <RiUploadCloud2Line aria-hidden="true" className="size-7 text-text-sub-600" />
          <p className="text-label-sm text-text-strong-950">Drop files here or paste from your clipboard</p>
          <FileInput.Trigger>Choose files</FileInput.Trigger>
        </FileInput.Dropzone>
        <FileInput.List aria-label="Selected attachments">
          <FileInput.Item>{({ file }) => <>
            <RiFileLine aria-hidden="true" className="size-5 shrink-0 text-text-sub-600" />
            <div className="min-w-0 flex-1"><p className="truncate text-label-sm">{file.name}</p><p className="text-paragraph-xs text-text-sub-600">{FileInput.formatFileSize(file.size)}</p></div>
            <FileInput.ItemRemove />
          </>}</FileInput.Item>
        </FileInput.List>
        {value.length === 0 && <p className="text-paragraph-xs text-text-sub-600">No files selected.</p>}
      </>}
    </FileInput.Root>
    <Field.Description>Images or PDFs, up to 3 files and 5 MB per file. Files stay on your device.</Field.Description>
    {errors.length > 0 && <div aria-label="File errors" className="mt-1 text-paragraph-xs text-error-base" role="alert">
      <ul className="space-y-1">{errors.map((message) => <li key={message}>{message}</li>)}</ul>
    </div>}
  </Field.Root>;
}

export const code = `'use client';

import { useState } from 'react';
import { RiFileLine, RiUploadCloud2Line } from '@remixicon/react';

import * as Field from '@/components/ui/v2/field';
import * as FileInput from '@/components/ui/v2/file-input';

const rejectionMessages: Record<string, string> = {
  'file-type': 'Choose an image or PDF.',
  'file-too-large': 'Files must be 5 MB or smaller.',
  'file-too-small': 'Empty files are not accepted.',
  'too-many-files': 'Choose up to 3 files.',
};

export function FileInputDemo() {
  const [errors, setErrors] = useState<string[]>([]);

  return <Field.Root className="w-full max-w-md">
    <Field.Label>Attachments</Field.Label>
    <FileInput.Root name="attachments" multiple accept={['image/*', '.pdf']} maxFiles={3} minSize={1} maxSize={5_000_000} onValueChange={() => setErrors([])} onReject={(rejected) => setErrors([...new Set(rejected.map(({ file, reasons }) => file.name + ': ' + reasons.map((reason) => rejectionMessages[reason] ?? reason).join(' ')))])}>
      {({ value }) => <>
        <FileInput.Dropzone>
          <RiUploadCloud2Line aria-hidden="true" className="size-7 text-text-sub-600" />
          <p className="text-label-sm text-text-strong-950">Drop files here or paste from your clipboard</p>
          <FileInput.Trigger>Choose files</FileInput.Trigger>
        </FileInput.Dropzone>
        <FileInput.List aria-label="Selected attachments">
          <FileInput.Item>{({ file }) => <>
            <RiFileLine aria-hidden="true" className="size-5 shrink-0 text-text-sub-600" />
            <div className="min-w-0 flex-1"><p className="truncate text-label-sm">{file.name}</p><p className="text-paragraph-xs text-text-sub-600">{FileInput.formatFileSize(file.size)}</p></div>
            <FileInput.ItemRemove />
          </>}</FileInput.Item>
        </FileInput.List>
        {value.length === 0 && <p className="text-paragraph-xs text-text-sub-600">No files selected.</p>}
      </>}
    </FileInput.Root>
    <Field.Description>Images or PDFs, up to 3 files and 5 MB per file. Files stay on your device.</Field.Description>
    {errors.length > 0 && <div aria-label="File errors" className="mt-1 text-paragraph-xs text-error-base" role="alert">
      <ul className="space-y-1">{errors.map((message) => <li key={message}>{message}</li>)}</ul>
    </div>}
  </Field.Root>;
}`;
