import type { DocsPageLink } from '@/components/docs-page-header';

export const v2ComponentPages = [
  'accordion',
  'alert-dialog',
  'autocomplete',
  'avatar',
  'button',
  'button-group',
  'calendar',
  'carousel',
  'checkbox',
  'collapsible',
  'color-picker',
  'combobox',
  'command',
  'date-input',
  'date-picker',
  'dialog',
  'digit-input',
  'divider',
  'drawer',
  'dropdown',
  'field',
  'file-input',
  'hover-card',
  'image-cropper',
  'input',
  'label',
  'listbox',
  'menubar',
  'meter',
  'navigation-menu',
  'number-input',
  'pagination',
  'password-input',
  'popover',
  'preferences',
  'progress-bar',
  'progress-circle',
  'radio',
  'rating',
  'resizable',
  'scroll-area',
  'segmented-control',
  'select',
  'slider',
  'switch',
  'tabs',
  'textarea',
  'time-input',
  'timeline',
  'toast',
  'toggle',
  'token-input',
  'toolbar',
  'tooltip',
  'tree',
  'trigger-menu',
  'waterfall',
] as const;

const uiSdkDocNames: Partial<Record<(typeof v2ComponentPages)[number], string>> = {
  'button-group': 'toggle',
  'digit-input': 'otp-input',
  divider: 'separator',
  dropdown: 'menu',
  'progress-bar': 'progress',
  'progress-circle': 'progress',
};

const v2DocsPageLinks: Record<string, DocsPageLink[]> = Object.fromEntries(
  v2ComponentPages.map((page) => [
    `/docs/v2/ui/${page}`,
    [
      {
        label: '@ui-sdk/react',
        href: `https://ui-sdk.dev/docs/components/${uiSdkDocNames[page] ?? page}`,
      },
    ],
  ]),
);

/** Dependency / external badges shown under the page description. */
export const docsPageLinks: Record<string, DocsPageLink[]> = {
  ...v2DocsPageLinks,
  '/docs/v1/ui/button': [
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/ui/toast': [
    { label: 'sonner', href: 'https://sonner.emilkowal.ski' },
  ],
  '/docs/v1/ui/tooltip': [
    {
      label: '@radix-ui/react-tooltip',
      href: 'https://www.radix-ui.com/primitives/docs/components/tooltip',
    },
  ],
  '/docs/v1/ui/checkbox': [
    {
      label: '@radix-ui/react-checkbox',
      href: 'https://www.radix-ui.com/primitives/docs/components/checkbox',
    },
  ],
  '/docs/v1/ui/color-picker': [
    {
      label: 'react-aria-components',
      href: 'https://react-spectrum.adobe.com/react-aria/components.html',
    },
  ],
  '/docs/v1/ui/datepicker': [
    {
      label: 'react-day-picker',
      href: 'https://react-day-picker.js.org',
    },
    {
      label: 'date-fns',
      href: 'https://date-fns.org',
    },
  ],
  '/docs/v1/ui/digit-input': [
    {
      label: 'react-otp-input',
      href: 'https://github.com/devfolioco/react-otp-input',
    },
  ],
  '/docs/v1/ui/file-upload': [
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/ui/label': [
    {
      label: '@radix-ui/react-label',
      href: 'https://www.radix-ui.com/primitives/docs/components/label',
    },
  ],
  '/docs/v1/ui/radio': [
    {
      label: '@radix-ui/react-radio-group',
      href: 'https://www.radix-ui.com/primitives/docs/components/radio-group',
    },
  ],
  '/docs/v1/ui/select': [
    {
      label: '@radix-ui/react-select',
      href: 'https://www.radix-ui.com/primitives/docs/components/select',
    },
    {
      label: '@radix-ui/react-scroll-area',
      href: 'https://www.radix-ui.com/primitives/docs/components/scroll-area',
    },
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/ui/slider': [
    {
      label: '@radix-ui/react-slider',
      href: 'https://www.radix-ui.com/primitives/docs/components/slider',
    },
  ],
  '/docs/v1/ui/switch': [
    {
      label: '@radix-ui/react-switch',
      href: 'https://www.radix-ui.com/primitives/docs/components/switch',
    },
  ],
  '/docs/v1/ui/status-badge': [
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/ui/tag': [
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/ui/accordion': [
    {
      label: '@radix-ui/react-accordion',
      href: 'https://www.radix-ui.com/primitives/docs/components/accordion',
    },
  ],
  '/docs/v1/ui/breadcrumb': [
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/ui/segmented-control': [
    {
      label: '@radix-ui/react-tabs',
      href: 'https://www.radix-ui.com/primitives/docs/components/tabs',
    },
  ],
  '/docs/v1/ui/tab-menu-horizontal': [
    {
      label: '@radix-ui/react-tabs',
      href: 'https://www.radix-ui.com/primitives/docs/components/tabs',
    },
  ],
  '/docs/v1/ui/tab-menu-vertical': [
    {
      label: '@radix-ui/react-tabs',
      href: 'https://www.radix-ui.com/primitives/docs/components/tabs',
    },
  ],
  '/docs/v1/ui/dot-stepper': [
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/ui/horizontal-stepper': [
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/ui/pagination': [
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/ui/vertical-stepper': [
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/ui/command-menu': [
    { label: 'cmdk', href: 'https://cmdk.paco.me' },
    {
      label: '@radix-ui/react-dialog',
      href: 'https://www.radix-ui.com/primitives/docs/components/dialog',
    },
  ],
  '/docs/v1/ui/drawer': [
    {
      label: '@radix-ui/react-dialog',
      href: 'https://www.radix-ui.com/primitives/docs/components/dialog',
    },
  ],
  '/docs/v1/ui/dropdown': [
    {
      label: '@radix-ui/react-dropdown-menu',
      href: 'https://www.radix-ui.com/primitives/docs/components/dropdown-menu',
    },
  ],
  '/docs/v1/ui/modal': [
    {
      label: '@radix-ui/react-dialog',
      href: 'https://www.radix-ui.com/primitives/docs/components/dialog',
    },
  ],
  '/docs/v1/ui/popover': [
    {
      label: '@radix-ui/react-popover',
      href: 'https://www.radix-ui.com/primitives/docs/components/popover',
    },
    {
      label: '@radix-ui/react-slot',
      href: 'https://www.radix-ui.com/primitives/docs/utilities/slot',
    },
  ],
  '/docs/v1/utils/cn': [
    { label: 'clsx', href: 'https://github.com/lukeed/clsx' },
    { label: 'tailwind-merge', href: 'https://github.com/dcastil/tailwind-merge' },
  ],
  '/docs/v1/utils/tv': [
    { label: 'tailwind-variants', href: 'https://www.tailwind-variants.org' },
  ],
};
