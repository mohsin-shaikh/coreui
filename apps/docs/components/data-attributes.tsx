import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import {
  namespaceFor,
  parseDataAttributes,
  readWrapperParts,
} from '@/lib/ui-sdk-data-attributes';
import { sourceFilePath } from '@/lib/source-file';

function InlineCode({ text }: { text: string }) {
  return text.split(/(`[^`]+`)/g).map((piece, index) =>
    piece.startsWith('`') && piece.endsWith('`') ? (
      <code key={index}>{piece.slice(1, -1)}</code>
    ) : (
      piece
    ),
  );
}

export async function getDataAttributes(src: string) {
  const source = await readFile(sourceFilePath(src), 'utf8');
  const { entries, names } = readWrapperParts(source, namespaceFor(src));

  const docs = await Promise.all(
    entries.map((entry) =>
      readFile(
        join(/* turbopackIgnore: true */ process.cwd(), 'node_modules/@ui-sdk/react/docs/components', `${entry}.md`),
        'utf8',
      ).catch(() => ''),
    ),
  );

  return docs.flatMap(parseDataAttributes).flatMap((part) => {
    const name = names.get(part.part);
    return name ? [{ ...part, ...name }] : [];
  });
}

export async function DataAttributes({ src }: { src: string }) {
  const parts = await getDataAttributes(src);
  if (!parts.length) return null;

  return (
    <>
      {parts.map((part) => (
        <section key={part.part}>
          <h3>
            <code>{part.name}</code>
          </h3>
          <p>
            <code>{`[data-slot="${part.slot}"]`}</code>
            {part.renderedInside ? (
              <>
                , rendered inside <code>{part.renderedInside}</code>
              </>
            ) : null}
          </p>
          <table>
            <thead>
              <tr>
                <th>Attribute</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {part.attributes.map((attribute) => (
                <tr key={attribute.name}>
                  <td className="whitespace-nowrap">
                    <code>{attribute.name}</code>
                    {attribute.values.length ? (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {attribute.values.map((value) => (
                          <code key={value}>{value}</code>
                        ))}
                      </div>
                    ) : null}
                  </td>
                  <td>
                    <InlineCode text={attribute.description} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </>
  );
}
