import { Link } from 'react-router';
import { ContextualMenu } from '@/components/ContextualMenu';
import { Badge } from '@/components/docs/Badge';
import { ArrowLeft, ArrowRight, FileText } from '@/components/icons';
import { OpenApiOperation } from '@/components/OpenApiOperation';
import { OpenApiSchema } from '@/components/OpenApiSchema';
import { PageActions } from '@/components/PageActions';
import { getLastModified } from '@/lib/content';
import { getScopeForPage } from '@/lib/docs-config';
import { resolveLocale } from '@/lib/locale';
import { getReferencePage, methodColor } from '@/lib/openapi';
import { docsSite, getPageByPathname } from '@/lib/site-config';
import { resolveContextualOptions } from '@/lib/site-model';
import type {
  DocModule,
  NormalizedDocsPage,
  ReferencePage,
  RelatedEntry,
  SiteModel,
} from '@/lib/types';
import { cn } from '@/lib/utils';

interface RelatedLink {
  href: string;
  title: string;
  external: boolean;
}

/**
 * Related-topics entries from frontmatter. Bare paths resolve their title from
 * the docs registry; unknown internal paths without an explicit title are
 * skipped so dead links never render.
 */
function resolveRelated(entries: unknown): RelatedLink[] {
  if (!Array.isArray(entries)) {
    return [];
  }

  const links: RelatedLink[] = [];

  for (const entry of entries as RelatedEntry[]) {
    const href = typeof entry === 'string' ? entry : entry?.href;

    if (!href || typeof href !== 'string') {
      continue;
    }

    const external = !href.startsWith('/');
    const explicitTitle = typeof entry === 'object' ? entry.title : undefined;
    const title = explicitTitle || (external ? href : getPageByPathname(href)?.label);

    if (!title) {
      if (import.meta.env.DEV) {
        console.warn(
          `[shiso] Related topic "${href}" does not match a page and has no title — skipped.`,
        );
      }
      continue;
    }

    links.push({ href, title, external });
  }

  return links;
}

export interface DocContentProps {
  page: NormalizedDocsPage;
  doc: DocModule;
  site: SiteModel;
  reference?: ReferencePage;
}

export function DocContent({ page, doc, site, reference: preparedReference }: DocContentProps) {
  const scope = getScopeForPage(docsSite, page);
  // Prev/next paging never crosses a version or language boundary.
  const pagerPages = scope.docs.pages.filter(item => !item.hidden);
  const pageIndex = pagerPages.findIndex(item => item.slug === page.slug);
  const prev = pageIndex > 0 ? pagerPages[pageIndex - 1] : undefined;
  const next = pageIndex >= 0 ? pagerPages[pageIndex + 1] : undefined;
  const title = doc.frontmatter?.title || page.label;
  const description = doc.frontmatter?.description;
  const Content = doc.default;
  const shouldShowTimestamp =
    typeof doc.frontmatter?.timestamp === 'boolean'
      ? doc.frontmatter.timestamp
      : site.showTimestamp;
  const lastModified = shouldShowTimestamp ? getLastModified(page.filePath) : undefined;
  // `styling.eyebrows`: the section name alone, or the full navigation path.
  const eyebrow =
    site.styling.eyebrows === 'breadcrumbs'
      ? [...new Set([page.tabLabel, page.section])].filter(Boolean).join(' / ')
      : page.section;
  const contextualOptions = resolveContextualOptions(site.contextualOptions, page, site.labels);
  const related = resolveRelated(doc.frontmatter?.related);
  const reference =
    preparedReference ?? getReferencePage(doc.frontmatter, site.api.playground, site.labels);
  const { operation, schema, playground } = reference;
  // Dates follow the page's language when it is a valid locale code.
  const dateFormat = new Intl.DateTimeFormat(resolveLocale(page.language, site.locale), {
    dateStyle: 'medium',
    timeZone: 'UTC',
  });

  // Pagefind indexing markers on the prerendered HTML. Inert unless the site
  // uses the pagefind provider. Hidden pages/scopes mirror the local index's
  // search visibility rules; the scope filter matches the id Search.tsx sends.
  const pagefindAttrs =
    page.hidden || scope.hidden
      ? {}
      : {
          'data-pagefind-body': '',
          ...(page.scopeId !== 'default'
            ? { 'data-pagefind-filter': 'scope[data-scope]', 'data-scope': page.scopeId }
            : {}),
        };

  return (
    <article className="shiso:min-w-0 shiso:grow" {...pagefindAttrs}>
      <header data-shiso-ui="">
        {eyebrow && (
          <div className="shiso:text-sm shiso:font-medium shiso:text-primary">{eyebrow}</div>
        )}
        {/* The title flexes from a zero basis, so the actions only wrap onto their
            own row when they can't fit beside its longest word (mobile). */}
        <div className="shiso:flex shiso:flex-wrap shiso:items-start shiso:justify-between shiso:gap-x-4 shiso:gap-y-3">
          {title && (
            <h1 className="shiso:mt-2 shiso:grow shiso:basis-0 shiso:font-heading shiso:text-4xl shiso:text-foreground shiso:leading-[1.2] shiso:tracking-[-0.03em] shiso:[font-weight:var(--shiso-font-heading-weight,700)]">
              {title}
            </h1>
          )}
          <ContextualMenu options={contextualOptions} labels={site.labels} />
        </div>
        {operation && (
          <div className="shiso:mt-3 shiso:flex shiso:flex-wrap shiso:items-center shiso:gap-2">
            <Badge
              color={methodColor(operation.webhook ? 'WEBHOOK' : operation.method)}
              size="sm"
              className="shiso:font-mono"
            >
              {operation.webhook ? 'WEBHOOK' : operation.method}
            </Badge>
            <code className="shiso:font-mono shiso:text-muted-foreground shiso:text-sm">
              {operation.path}
            </code>
            {operation.deprecated && (
              <Badge color="red" size="sm" stroke>
                deprecated
              </Badge>
            )}
          </div>
        )}
        {description && (
          <p className="shiso:mt-3 shiso:mb-8 shiso:text-lg shiso:text-muted-foreground shiso:leading-relaxed">
            {description}
          </p>
        )}
      </header>
      <div className="docs-markdown">
        <Content />
      </div>
      {operation && (
        <OpenApiOperation
          operation={operation}
          playground={playground}
          sections={reference.sections}
        />
      )}
      {schema && <OpenApiSchema page={schema} sections={reference.sections} />}
      <PageActions
        key={page.url}
        page={page}
        frontmatter={doc.frontmatter}
        site={site}
        lastUpdated={
          lastModified ? (
            <>
              {site.labels.lastUpdated}{' '}
              <time dateTime={lastModified}>{dateFormat.format(new Date(lastModified))}</time>
            </>
          ) : undefined
        }
      />
      {related.length > 0 && (
        <nav
          data-shiso-ui=""
          className="shiso:mt-8"
          aria-label={site.labels.relatedTopics}
          data-pagefind-ignore
        >
          <div className="shiso:text-sm shiso:text-muted-foreground">
            {site.labels.relatedTopics}
          </div>
          <ul className="shiso:mt-3 shiso:flex shiso:flex-col shiso:gap-2 shiso:text-sm">
            {related.map(({ href, title, external }) => (
              <li key={href} className="shiso:flex shiso:items-center shiso:gap-2">
                <FileText size={14} className="shiso:shrink-0 shiso:text-muted-foreground" />
                {external ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="shiso:text-foreground shiso:hover:text-primary"
                  >
                    {title}
                  </a>
                ) : (
                  <Link to={href} className="shiso:text-foreground shiso:hover:text-primary">
                    {title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div
        data-shiso-ui=""
        className="shiso:mt-8 shiso:flex shiso:items-end shiso:justify-between"
        data-pagefind-ignore
      >
        <NavigationButton {...prev} eyebrow={site.labels.previousPage} isPrev />
        <NavigationButton {...next} eyebrow={site.labels.nextPage} />
      </div>
    </article>
  );
}

const NavigationButton = ({
  label,
  url,
  eyebrow,
  isPrev,
}: {
  label?: string;
  url?: string;
  /** Direction caption ("Previous" / "Next") shown above the page title. */
  eyebrow: string;
  isPrev?: boolean;
}) => {
  if (!url || !label) {
    return <div className="shiso:flex-1" />;
  }

  return (
    <Link
      to={url}
      // The link stretches across its half of the row so the whole box is
      // clickable, not just the text. Vertical margin became padding for the
      // same reason.
      className={cn(
        'shiso:group shiso:flex shiso:flex-1 shiso:items-end shiso:gap-3 shiso:py-3 shiso:text-base shiso:text-foreground',
        {
          'shiso:justify-end shiso:text-right': !isPrev,
        },
      )}
      rel={isPrev ? 'prev' : 'next'}
    >
      {isPrev && (
        <ArrowLeft
          size={14}
          className="shiso:mb-[0.3rem] shiso:text-muted-foreground shiso:transition-colors shiso:group-hover:text-foreground"
        />
      )}
      <span className="shiso:flex shiso:flex-col">
        <span className="shiso:text-xs shiso:font-bold shiso:text-muted-foreground">{eyebrow}</span>
        <span className="shiso:font-medium shiso:transition-colors shiso:group-hover:text-primary">
          {label}
        </span>
      </span>
      {!isPrev && (
        <ArrowRight
          size={14}
          className="shiso:mb-[0.3rem] shiso:text-muted-foreground shiso:transition-colors shiso:group-hover:text-foreground"
        />
      )}
    </Link>
  );
};
