import { RiUploadCloud2Line } from '@remixicon/react';

import * as Field from '@/components/ui/v2/field';
import * as FileInput from '@/components/ui/v2/file-input';

export default function FileInputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-md">
      <Field.Label>Attachments</Field.Label>
      <FileInput.Root disabled>
        <FileInput.Dropzone>
          <RiUploadCloud2Line aria-hidden="true" className="size-7 text-text-disabled-300" />
          <p className="text-label-sm text-text-disabled-300">Uploads are paused</p>
          <FileInput.Trigger>Choose files</FileInput.Trigger>
        </FileInput.Dropzone>
      </FileInput.Root>
    </Field.Root>
  );
}

export const code = `import { RiUploadCloud2Line } from '@remixicon/react';

import * as Field from '@/components/ui/v2/field';
import * as FileInput from '@/components/ui/v2/file-input';

export function FileInputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-md">
      <Field.Label>Attachments</Field.Label>
      <FileInput.Root disabled>
        <FileInput.Dropzone>
          <RiUploadCloud2Line aria-hidden="true" className="size-7 text-text-disabled-300" />
          <p className="text-label-sm text-text-disabled-300">Uploads are paused</p>
          <FileInput.Trigger>Choose files</FileInput.Trigger>
        </FileInput.Dropzone>
      </FileInput.Root>
    </Field.Root>
  );
}`;
