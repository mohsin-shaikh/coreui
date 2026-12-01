import { createCn } from 'cn/config';

export { type ClassValue } from 'cn';

// CoreUI Typography Classes - Dynamic Pattern Matching

const typographyConfig = {
  title: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
  label: ['xl', 'lg', 'md', 'sm', 'xs', '2xs'],
  paragraph: ['xl', 'lg', 'md', 'sm', 'xs'],
  subheading: ['md', 'sm', 'xs', '2xs'],
  doc: ['label', 'paragraph'],
  ln: [
    'title-h1',
    'title-h2',
    'title-h3',
    'title-h4',
    'title-h5',
    'title-h6',
    'label-lg',
    'label-md',
    'label-sm',
    'label-xs',
    'paragraph-lg',
    'paragraph-md',
    'paragraph-sm',
    'paragraph-xs',
    'subheading-xs',
    'docs-sm',
    'special-13-desc',
  ],
};

const typographyPatterns = Object.entries(typographyConfig).flatMap(
  ([category, sizes]) => sizes.map((size) => `${category}-${size}`),
);

export const twMergeConfig = {
  extend: {
    classGroups: {
      'font-size': [
        {
          text: typographyPatterns,
        },
      ],
    },
  },
};

export const cn = createCn(twMergeConfig);
