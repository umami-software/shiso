import { Link, useLocation } from 'react-router';
import { ConfiguredIcon } from '@/components/ConfiguredIcon';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { MobileNav } from '@/components/MobileNav';
import { SearchSlot } from '@/components/Search';
import { ThemeToggle } from '@/components/ThemeToggle';
import { TopNav } from '@/components/TopNav';
import { VersionSwitcher } from '@/components/VersionSwitcher';
import { isExternalHref } from '@/lib/paths';
import { getHomeHref, getNavbarHref, getScopeByPathname } from '@/lib/site-config';
import type { NormalizedLink, SiteModel } from '@/lib/types';

/**
 * Header hrefs come from config, so they may point inside the site or off it.
 * In-app routes go through react-router; anything external (or explicitly
 * opened in a new tab) stays a plain anchor and triggers a document load.
 */
function isRoutedHref(href: string, target?: string): boolean {
  return href.startsWith('/') && !isExternalHref(href) && target !== '_blank';
}

function NavbarLinkItem({ link, primary = false }: { link: NormalizedLink; primary?: boolean }) {
  const { pathname } = useLocation();
  const href = getNavbarHref(link.href, pathname);
  const iconOnly = !link.label;
  const accessibleLabel = link.ariaLabel || link.icon || link.href;

  const className = primary
    ? `shiso:ml-1 shiso:inline-flex shiso:items-center shiso:justify-center shiso:rounded-full shiso:bg-primary shiso:text-sm shiso:font-semibold shiso:text-primary-foreground shiso:hover:opacity-90 ${iconOnly ? 'shiso:size-8' : 'shiso:gap-1.5 shiso:px-3.5 shiso:py-1.5'}`
    : `shiso:inline-flex shiso:items-center shiso:rounded-md shiso:text-sm shiso:font-medium shiso:text-foreground shiso:hover:bg-accent shiso:hover:text-accent-foreground ${iconOnly ? 'shiso:size-8 shiso:justify-center' : 'shiso:gap-1.5 shiso:px-2.5 shiso:py-1.5'}`;
  const content = (
    <>
      <ConfiguredIcon icon={link.icon} />
      {link.label}
    </>
  );

  if (isRoutedHref(href, link.target)) {
    return (
      <Link to={href} className={className} aria-label={iconOnly ? accessibleLabel : undefined}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={className}
      target={link.target}
      rel={link.target === '_blank' ? 'noreferrer' : undefined}
      aria-label={iconOnly ? accessibleLabel : undefined}
    >
      {content}
    </a>
  );
}

export function Header({ site }: { site: SiteModel }) {
  const { logo, navbar, name, appearance, labels } = site;
  const { pathname } = useLocation();
  // The header renders the navigation of whichever scope owns the current page.
  const docs = getScopeByPathname(pathname).docs;
  // The brand links to the standalone home page in the current language when
  // one owns "/", else the docs home.
  const brandHref = logo?.href || getHomeHref(pathname);
  const hasBrand = !!name || !!logo?.light || !!logo?.dark;
  const brandClassName =
    'shiso:inline-flex shiso:items-center shiso:gap-2 shiso:text-xl shiso:font-bold shiso:text-foreground shiso:tracking-[-0.03em]';
  const brandContent = (
    <>
      {/* With `invert`, one logo serves both modes: a CSS filter forces it to
          white in dark mode instead of swapping to a dark variant. */}
      {logo?.invert && logo.light ? (
        <img
          src={logo.light}
          alt=""
          className="shiso:h-6 shiso:w-auto shiso:dark:brightness-0 shiso:dark:invert"
        />
      ) : (
        <>
          {logo?.light ? (
            <img src={logo.light} alt="" className="shiso:h-6 shiso:w-auto shiso:dark:hidden" />
          ) : null}
          {logo?.dark ? (
            <img
              src={logo.dark}
              alt=""
              className="shiso:hidden shiso:h-6 shiso:w-auto shiso:dark:block"
            />
          ) : null}
        </>
      )}
      {name ? <span>{name}</span> : null}
    </>
  );

  return (
    <header
      data-shiso-ui=""
      className="shiso:sticky shiso:top-0 shiso:z-50 shiso:h-[var(--shiso-header-height)] shiso:shrink-0 shiso:border-border shiso:border-b shiso:bg-[color-mix(in_srgb,var(--shiso-background)_92%,transparent)] shiso:backdrop-blur-md"
    >
      <div className="shiso:mx-auto shiso:grid shiso:h-full shiso:max-w-[1600px] shiso:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] shiso:items-center shiso:px-5">
        <div className="shiso:flex shiso:min-w-0 shiso:items-center shiso:gap-3 shiso:justify-self-start shiso:lg:gap-5">
          <MobileNav site={site} />
          {hasBrand ? (
            isRoutedHref(brandHref, logo?.target) ? (
              <Link to={brandHref} className={brandClassName}>
                {brandContent}
              </Link>
            ) : (
              <a
                href={brandHref}
                target={logo?.target}
                rel={logo?.target === '_blank' ? 'noreferrer' : undefined}
                className={brandClassName}
              >
                {brandContent}
              </a>
            )
          ) : null}
          <div className="shiso:hidden shiso:items-center shiso:gap-2 shiso:lg:flex">
            <VersionSwitcher />
            <LanguageSwitcher />
          </div>
        </div>
        <div className="shiso:h-full shiso:min-w-0 shiso:justify-self-center">
          {docs.showTabs ? <TopNav docs={docs} label={labels.sections} /> : null}
        </div>
        <div className="shiso:flex shiso:min-w-0 shiso:items-center shiso:gap-2 shiso:justify-self-end">
          <SearchSlot site={site} position="header" compact />
          {/* The sidebar collapses into a sheet on small screens, so its
              search control moves up here until the column is visible. */}
          <SearchSlot site={site} position="sidebar" className="shiso:lg:hidden" compact />
          {navbar?.links.map(link => (
            <NavbarLinkItem key={link.href} link={link} />
          ))}
          {!appearance.strict && <ThemeToggle label={labels.toggleTheme} />}
          {navbar?.primary ? <NavbarLinkItem link={navbar.primary} primary /> : null}
        </div>
      </div>
    </header>
  );
}
