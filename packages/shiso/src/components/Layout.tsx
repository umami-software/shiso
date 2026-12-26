import type { ReactNode } from 'react';
import { useLocation } from 'react-router';
import { Banner } from '@/components/Banner';
import { Header } from '@/components/Header';
import { useHead } from '@/lib/head';
import type { SiteModel } from '@/lib/types';

export function Layout({ children, site }: { children: ReactNode; site: SiteModel }) {
  const { pathname } = useLocation();

  // Keep metadata, document language, and text direction synchronized after
  // client-side navigation. The prerendered values are retained on hydration.
  useHead(pathname);

  return (
    <div className="shiso:flex shiso:min-h-dvh shiso:flex-col">
      <Banner banner={site.banner} dismissLabel={site.labels.dismissBanner} />
      <Header site={site} />
      <div className="shiso:mx-auto shiso:box-border shiso:flex shiso:min-h-0 shiso:w-full shiso:max-w-[1600px] shiso:grow shiso:flex-col shiso:px-5">
        <main className="shiso:flex shiso:min-h-0 shiso:grow shiso:flex-col">{children}</main>
      </div>
    </div>
  );
}
