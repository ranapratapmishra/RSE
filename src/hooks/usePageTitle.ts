import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

export function usePageTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} — ${siteConfig.brandName}`
      : `${siteConfig.brandName} — ${siteConfig.tagline}`;
  }, [pageTitle]);
}
