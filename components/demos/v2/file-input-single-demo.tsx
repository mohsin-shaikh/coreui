import { RiFileLine } from '@remixicon/react';

import * as Field from '@/components/ui/v2/field';
import * as FileInput from '@/components/ui/v2/file-input';

export default function FileInputSingleDemo() {
  return (
    <Field.Root className="w-full max-w-md">
      <Field.Label>Resume</Field.Label>
      <FileInput.Root name="resume" accept=".pdf">
        <FileInput.Trigger>Choose a PDF</FileInput.Trigger>
        <FileInput.List aria-label="Selected resume">
          <FileInput.Item>
            {({ file }) => (
              <>
                <RiFileLine aria-hidden="true" className="size-5 shrink-0 text-text-sub-600" />
                <p className="min-w-0 flex-1 truncate text-label-sm">{file.name}</p>
                <FileInput.ItemRemove />
              </>
            )}
          </FileInput.Item>
        </FileInput.List>
      </FileInput.Root>
    </Field.Root>
  );
}

export const code = `import { RiFileLine } from '@remixicon/react';

import * as Field from '@/components/ui/v2/field';
import * as FileInput from '@/components/ui/v2/file-input';

export function FileInputSingleDemo() {
  return (
    <Field.Root className="w-full max-w-md">
      <Field.Label>Resume</Field.Label>
      <FileInput.Root name="resume" accept=".pdf">
        <FileInput.Trigger>Choose a PDF</FileInput.Trigger>
        <FileInput.List aria-label="Selected resume">
          <FileInput.Item>
            {({ file }) => (
              <>
                <RiFileLine aria-hidden="true" className="size-5 shrink-0 text-text-sub-600" />
                <p className="min-w-0 flex-1 truncate text-label-sm">{file.name}</p>
                <FileInput.ItemRemove />
              </>
            )}
          </FileInput.Item>
        </FileInput.List>
      </FileInput.Root>
    </Field.Root>
  );
}`;
