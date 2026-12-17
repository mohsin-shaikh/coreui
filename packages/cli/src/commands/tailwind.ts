import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  intro,
  isCancel,
  outro,
  select,
  spinner,
  text,
} from '@clack/prompts';
import coreuiCss from '@coreui/tokens/theme';
import { Command } from 'commander';
import { execa } from 'execa';
import { z } from 'zod';

import {
  getPackageManager,
  installDevArgs,
  TAILWIND_DEV_DEPENDENCIES,
} from '../install';
import { findTailwindCssFiles } from '../project';
import { buildGlobalsCss, POSTCSS_CONFIG } from '../stylesheet';

const optionsSchema = z.object({
  cwd: z.string(),
  yes: z.boolean().default(false),
});

export const initTailwind = new Command()
  .name('tailwind')
  .description('Add CoreUI theme styles to a Tailwind CSS v4 project.')
  .option(
    '-c, --cwd <cwd>',
    'the working directory. defaults to the current directory.',
    process.cwd(),
  )
  .option('-y, --yes', 'use the detected stylesheet without asking', false)
  .action(async (opts) => {
    try {
      intro('CoreUI Tailwind setup');

      const options = optionsSchema.parse(opts);
      const cwd = path.resolve(options.cwd);

      if (!existsSync(cwd)) {
        console.error(`The path ${cwd} does not exist.`);
        process.exit(1);
      }

      const cssPath = await chooseCssFile(cwd, options.yes);
      if (!cssPath) return;

      const writing = spinner();
      writing.start('Writing CoreUI styles...');

      await mkdir(path.dirname(cssPath), { recursive: true });
      await writeFile(cssPath, buildGlobalsCss(coreuiCss), 'utf8');

      const postcssPath = path.join(cwd, 'postcss.config.mjs');
      if (!existsSync(postcssPath)) {
        await writeFile(postcssPath, POSTCSS_CONFIG, 'utf8');
      }

      writing.stop('CoreUI styles written.');

      const packageManager = await getPackageManager(cwd);
      const installing = spinner();
      installing.start('Installing Tailwind CSS...');

      await execa(
        packageManager,
        installDevArgs(packageManager, TAILWIND_DEV_DEPENDENCIES),
        { cwd },
      );

      installing.stop('Tailwind CSS installed.');
      outro('CoreUI styles are ready.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(message);
      process.exit(1);
    }
  });

async function chooseCssFile(cwd: string, yes: boolean) {
  const matches = await findTailwindCssFiles(cwd);

  if (yes && matches.length > 1) {
    throw new Error(
      `Found more than one Tailwind stylesheet: ${matches.join(', ')}. Pass --cwd or run without --yes.`,
    );
  }

  if (yes && matches.length === 1) {
    return path.resolve(cwd, matches[0]);
  }

  if (yes) {
    return path.resolve(cwd, 'app/globals.css');
  }

  if (matches.length === 1) {
    const cssPath = path.resolve(cwd, matches[0]);
    const replace = await select({
      message: `Replace ${matches[0]} with CoreUI styles?`,
      options: [
        { value: true, label: 'Replace the file' },
        { value: false, label: 'Cancel' },
      ],
    });

    if (isCancel(replace) || !replace) {
      outro('Setup cancelled.');
      return null;
    }

    return cssPath;
  }

  if (matches.length > 1) {
    const selected = await select({
      message: 'Which stylesheet should CoreUI replace?',
      options: matches.map((file) => ({ value: file, label: file })),
    });

    if (isCancel(selected) || typeof selected !== 'string') {
      outro('Setup cancelled.');
      return null;
    }

    return path.resolve(cwd, selected);
  }

  const entered = await text({
    message: 'Where should the CoreUI stylesheet be created?',
    initialValue: 'app/globals.css',
    placeholder: 'app/globals.css',
  });

  if (isCancel(entered) || !entered.trim()) {
    outro('Setup cancelled.');
    return null;
  }

  return path.resolve(cwd, entered.trim());
}
