import { readFile } from 'node:fs/promises';

import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock';

import { toProjectPath } from '@/lib/project-path';
import { sourceFilePath } from '@/lib/source-file';

export async function ComponentSource({
  src,
  title,
  prepend,
  append,
}: {
  src: string;
  title?: string;
  /** Text inserted before the file contents (e.g. a Tailwind import). */
  prepend?: string;
  /** Text inserted after the file contents (e.g. a Tailwind import). */
  append?: string;
}) {
  const filePath = sourceFilePath(src);
  const body = toProjectPath(await readFile(filePath, 'utf8'));
  const prependedCode = prepend ? `${prepend}${body}` : body;
  const code = append ? `${prependedCode}${append}` : prependedCode;
  const ext = src.split('.').pop() || 'tsx';

  return (
    <DynamicCodeBlock
      lang={ext}
      code={code}
      codeblock={{
        title: toProjectPath(title ?? src),
        'data-line-numbers': true,
      }}
    />
  );
}
