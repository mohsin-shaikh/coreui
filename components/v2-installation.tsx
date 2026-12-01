import Link from 'next/link';
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';

import { ComponentSource } from '@/components/component-source';
import { getInstallInfo } from '@/lib/v2-installation';

const managers = [
  ['npm', 'npm install'],
  ['pnpm', 'pnpm add'],
  ['yarn', 'yarn add'],
] as const;

function title(name: string) {
  return name
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
}

function article(name: string) {
  return /^[aeiou]/.test(name) ? 'an' : 'a';
}

/**
 * Installation steps for a v2 component. The package list and the other v2
 * components it needs are read from the component's own imports, so the
 * steps cannot drift from the code.
 */
export async function V2Installation({ name }: { name: string }) {
  const { packages, components } = await getInstallInfo(name);
  const file = `components/ui/v2/${name}.tsx`;

  return (
    <Steps>
      <Step>
        <h3>Set up CoreUI v2</h3>
        <p>
          Once per project, follow the <Link href="/docs/v2/installation">installation guide</Link> to add the
          CoreUI styles, the UI SDK cascade layer, and the <code>cn</code> and <code>tv</code> utilities.
        </p>
      </Step>
      <Step>
        <h3>Install the following dependencies:</h3>
        <Tabs items={managers.map(([manager]) => manager)}>
          {managers.map(([manager, command]) => (
            <Tab key={manager} value={manager}>
              <DynamicCodeBlock lang="bash" code={`${command} ${packages.join(' ')}`} />
            </Tab>
          ))}
        </Tabs>
      </Step>
      {components.length ? (
        <Step>
          <h3>Add the components it builds on:</h3>
          <ul>
            {components.map((component) => (
              <li key={component}>
                <Link href={`/docs/v2/ui/${component}`}>{title(component)}</Link>
                {' — '}
                <code>{`components/ui/v2/${component}.tsx`}</code>
              </li>
            ))}
          </ul>
        </Step>
      ) : null}
      <Step>
        <h3>
          Create {article(name)} <code>{`${name}.tsx`}</code> file and paste the following code into it.
        </h3>
        <ComponentSource src={file} title={file} />
      </Step>
      <Step>
        <h3>Check the import paths to ensure they match your project setup.</h3>
      </Step>
    </Steps>
  );
}
