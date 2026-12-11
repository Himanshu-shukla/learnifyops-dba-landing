import React from 'react';
import { DoctoralLandingClient } from '@/components/DoctoralLandingClient';

// Run before the browser can restore the previous scroll position on reload.
const resetDesktopScrollOnReload = `
  if (
    window.matchMedia('(min-width: 1024px)').matches &&
    (!window.location.hash || window.location.hash === '#top') &&
    performance.getEntriesByType('navigation')[0]?.type === 'reload'
  ) {
    const initialHash = window.location.hash;
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    window.addEventListener('pageshow', () => {
      requestAnimationFrame(() => {
        if (window.location.hash === initialHash) {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
        history.scrollRestoration = previousRestoration;
      });
    }, { once: true });
  }
`;

export default function HomePage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: resetDesktopScrollOnReload }} />
      <DoctoralLandingClient />
    </>
  );
}
