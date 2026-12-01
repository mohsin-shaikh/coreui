/**
 * This repo keeps v2 beside v1 in `components/ui/v2` and `utils/v2`. A
 * project that copies a component has no such folder: Button lives at
 * `components/ui/button.tsx`. Docs show code and file paths the way they
 * will look in that project.
 */
export function toProjectPath(text: string): string {
  return text.replaceAll('components/ui/v2/', 'components/ui/').replaceAll('utils/v2/', 'utils/');
}
