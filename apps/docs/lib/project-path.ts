/**
 * This repo keeps components in the `@coreui/ui` (v2) and `@coreui/ui-v1`
 * workspace packages, and utilities in `@coreui/utils`. A project that
 * copies a component has none of them: Button lives at `components/ui/button.tsx` and imports
 * `@/utils/cn`. Docs show code and file paths the way they will look there.
 */
export function toProjectPath(text: string): string {
  return text
    .replaceAll('@coreui/ui-v1/hooks/', '@/hooks/')
    .replaceAll('@coreui/ui-v1/', '@/components/ui/')
    .replaceAll("from './hooks/", "from '@/hooks/")
    .replaceAll('@coreui/ui/', '@/components/ui/')
    .replaceAll('@coreui/utils/v2/', '@/utils/')
    .replaceAll('@coreui/utils/', '@/utils/')
    .replaceAll('components/ui/v2/', 'components/ui/')
    .replaceAll('utils/v2/', 'utils/');
}
