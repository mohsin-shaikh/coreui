#!/usr/bin/env node
import { Command } from 'commander';

import { initTailwind } from './commands/tailwind';
import { getPackageInfo } from './package-info';

process.on('SIGINT', () => process.exit(0));
process.on('SIGTERM', () => process.exit(0));

const packageInfo = getPackageInfo();

const program = new Command()
  .name('coreui-cli')
  .description(packageInfo.description ?? '')
  .version(packageInfo.version ?? '0.0.0', '-v, --version', 'display the version number');

program.addCommand(initTailwind);
program.parse();
