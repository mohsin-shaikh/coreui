'use client';

import { useEffect, useState } from 'react';
import { Banner } from 'fumadocs-ui/components/banner';
import { X } from 'lucide-react';
import { usePathname } from 'next/navigation';

/**
 * Same key fumadocs' `<Banner id="v2-beta">` used, so a banner someone
 * already closed stays closed.
 */
export const bannerDismissedKey = 'nd-banner-oyzc2ytforqq';

/**
 * Runs before paint from the root layout. It hides the banner for people who
 * closed it, without a flash. It lives in the server-rendered layout because
 * a `<script>` rendered by a client component never runs, and React warns
 * about it when the banner mounts during client navigation from v1 to v2.
 */
export const bannerDismissedScript = `try{if(localStorage.getItem('${bannerDismissedKey}')==='true')document.documentElement.classList.add('${bannerDismissedKey}')}catch(e){}`;

export function VersionBanner() {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (localStorage.getItem(bannerDismissedKey) === 'true') setOpen(false);
  }, []);

  if (!open) return null;
  if (pathname !== '/docs/v2' && !pathname.startsWith('/docs/v2/')) return null;

  function close() {
    setOpen(false);
    localStorage.setItem(bannerDismissedKey, 'true');
    document.documentElement.classList.add(bannerDismissedKey);
  }

  // No `id`: with one, fumadocs' Banner renders the inline script this
  // component is avoiding. The close button and storage are handled here.
  return (
    <Banner variant="rainbow" className="v2-beta-banner">
      CoreUI v2 is in beta - APIs and components may change.
      <button
        type="button"
        aria-label="Close banner"
        onClick={close}
        className="absolute end-2 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-fd-muted-foreground/50 transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground [&_svg]:size-4"
      >
        <X />
      </button>
    </Banner>
  );
}
