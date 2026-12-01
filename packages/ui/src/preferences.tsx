'use client';

import { Preferences } from '@ui-sdk/react/preferences';
import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof Preferences>) {
  return <Preferences className={cn('group/preferences', className)} {...props} />;
}

function Panel({ className, ...props }: React.ComponentProps<'section'>) {
  return <section className={cn('flex w-full min-w-0 flex-col gap-5 rounded-16 bg-bg-white-0 p-5 text-text-strong-950 ring-1 ring-inset ring-stroke-soft-200', className)} {...props} />;
}

export { Root, Panel };
export { usePreference } from '@ui-sdk/react/preferences';
export { createPreference, createColorScheme, createLocalStorage, createSessionStorage, createCookieStorage } from '@ui-sdk/core';
export type { Preference, PreferenceLike, PreferenceOptions, ColorSchemeValue } from '@ui-sdk/core';
