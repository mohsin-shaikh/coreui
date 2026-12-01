'use client';

import { Banner } from 'fumadocs-ui/components/banner';
import { usePathname } from 'next/navigation';

export function VersionBanner() {
  const pathname = usePathname();
  if (pathname !== '/docs/v2' && !pathname.startsWith('/docs/v2/')) return null;

  return <Banner id="v2-beta" variant="rainbow">
    CoreUI v2 is in beta - APIs and components may change.
  </Banner>;
}
