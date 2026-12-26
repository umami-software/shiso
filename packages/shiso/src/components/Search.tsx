import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Search as SearchIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { highlightTerms, type SearchResult } from '@/lib/search';
import type { ResolvedSearchConfig } from '@/lib/search/config';
import { resolveSearchProvider, type SearchProvider } from '@/lib/search/provider';
import { getPageFrontmatter, getScopeByPathname } from '@/lib/site-config';
import type { SearchPosition, SiteModel, ThemeLabels } from '@/lib/types';
import { cn } from '@/lib/utils';

/** Enough results to make the list scroll; the dialog caps its own height. */
const RESULT_LIMIT = 30;

/**
 * Renders a snippet, turning provider-supplied `<mark>` tags into highlight
 * elements. Snippets are parsed — never injected as HTML — so any other
 * markup in the text renders literally.
 */
function renderSnippet(snippet: string) {
  const parts = snippet.split(/<mark>(.*?)<\/mark>/g);

  if (parts.length === 1) {
    return snippet;
  }

  return parts.map((part, index) =>
    index % 2 ? (
      <mark
        // biome-ignore lint/suspicious/noArrayIndexKey: parts are positional and never reorder.
        key={index}
        className="shiso:rounded-xs shiso:bg-primary/15 shiso:px-px shiso:text-primary"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

function renderWithQueryHighlight(text: string, query: string) {
  const terms = query.trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return text;
  return renderSnippet(highlightTerms(text, terms));
}

/**
 * Provider-neutral search dialog. The selected provider and its index or
 * client are loaded on demand, so search stays out of the initial bundle.
 */
export function Search({
  config,
  labels,
  className,
  compact = false,
}: {
  config: ResolvedSearchConfig;
  labels: ThemeLabels;
  /** Extra classes for the trigger button (e.g. to stretch it in a column). */
  className?: string;
  /** Collapse the trigger to just its icon on small screens. */
  compact?: boolean;
}) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const provider = useRef<Promise<SearchProvider> | null>(null);
  const requestId = useRef(0);

  const loadProvider = useCallback(() => {
    if (!provider.current) {
      provider.current = resolveSearchProvider(config.provider, config.options)
        .then(resolved => {
          if (resolved.fellBack) {
            console.warn(
              `[shiso] Unknown search provider "${config.provider}" — using the built-in local provider.`,
            );
          }

          return resolved.provider;
        })
        .catch(error => {
          provider.current = null;
          throw error;
        });
    }

    return provider.current;
  }, [config.options, config.provider]);

  const runQuery = useCallback(
    async (value: string) => {
      const currentRequest = ++requestId.current;
      setQuery(value);

      if (!value.trim()) {
        setResults([]);
        setStatus('idle');
        return;
      }

      setResults([]);
      setStatus('loading');

      try {
        const activeProvider = await loadProvider();
        // Search stays inside the version/language scope being browsed.
        // Providers that predate the context argument simply ignore it.
        const scope = getScopeByPathname(pathname);
        const nextResults = await activeProvider.search(value, RESULT_LIMIT, {
          scopeId: scope.id,
          language: scope.language,
          version: scope.version,
        });

        if (currentRequest === requestId.current) {
          setResults(nextResults);
          setStatus('ready');
        }
      } catch (error) {
        if (currentRequest === requestId.current) {
          console.error('[shiso] Search provider failed:', error);
          setResults([]);
          setStatus('error');
        }
      }
    },
    [loadProvider, pathname],
  );

  const openDialog = useCallback(() => {
    if (!config.enabled) {
      return;
    }

    setOpen(true);
    void loadProvider().catch(error => {
      console.error('[shiso] Search provider failed to load:', error);
    });
  }, [config.enabled, loadProvider]);

  const closeDialog = useCallback(() => {
    requestId.current += 1;
    setOpen(false);
    setQuery('');
    setResults([]);
    setStatus('idle');
  }, []);

  // Global shortcut configured by docs.json.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        config.enabled &&
        config.shortcut &&
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === config.shortcut
      ) {
        event.preventDefault();
        openDialog();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [config.enabled, config.shortcut, openDialog]);

  const select = (result: SearchResult) => {
    closeDialog();
    navigate(result.url);
  };

  if (!config.enabled) {
    return null;
  }

  const hasQuery = !!query.trim();

  return (
    <Dialog open={open} onOpenChange={nextOpen => (nextOpen ? openDialog() : closeDialog())}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            aria-label={compact ? config.prompt : undefined}
            className={cn(
              'shiso:h-auto shiso:gap-2 shiso:rounded-md shiso:bg-card shiso:px-2.5 shiso:py-1.5 shiso:text-muted-foreground shiso:hover:border-input shiso:hover:bg-card shiso:hover:text-foreground',
              compact &&
                'shiso:max-lg:size-8 shiso:max-lg:border-transparent shiso:max-lg:bg-transparent shiso:max-lg:p-0 shiso:max-lg:text-foreground shiso:max-lg:hover:border-transparent shiso:max-lg:hover:bg-accent shiso:max-lg:hover:text-accent-foreground',
              className,
            )}
          />
        }
      >
        <SearchIcon className="shiso:size-3.5" />
        <span
          className={cn(
            'shiso:min-w-24 shiso:grow shiso:text-left',
            compact && 'shiso:max-lg:hidden',
          )}
        >
          {config.prompt}
        </span>
        {config.shortcut ? (
          <kbd
            className={cn(
              'shiso:rounded-sm shiso:border shiso:border-border shiso:bg-muted shiso:px-[0.3rem] shiso:py-[0.05rem] shiso:text-[0.7rem] shiso:font-sans',
              compact && 'shiso:max-lg:hidden',
            )}
          >
            {config.shortcutLabel}
          </kbd>
        ) : null}
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        overlayClassName="shiso:bg-black/40 shiso:supports-backdrop-filter:backdrop-blur-none"
        className="shiso:top-[10vh] shiso:max-w-[calc(100%-2rem)] shiso:-translate-y-0 shiso:gap-0 shiso:overflow-hidden shiso:rounded-lg shiso:border shiso:border-border shiso:bg-background shiso:p-0 shiso:ring-0 shiso:shadow-[0_10px_40px_rgba(0,0,0,0.2)] shiso:sm:max-w-[34rem]"
      >
        <DialogTitle className="shiso:sr-only">{labels.searchTitle}</DialogTitle>
        <Command shouldFilter={false} className="shiso:rounded-none shiso:bg-background shiso:p-0">
          <CommandInput
            autoFocus
            className="shiso:text-base shiso:md:text-base"
            placeholder={config.prompt}
            value={query}
            onValueChange={runQuery}
            onKeyDownCapture={event => {
              if (event.key === 'Home' || event.key === 'End') {
                event.stopPropagation();
              }
            }}
          />
          <CommandList className="shiso:max-h-[50vh] shiso:border-border shiso:border-t">
            {hasQuery ? (
              <CommandEmpty>
                {status === 'loading'
                  ? labels.searching
                  : status === 'error'
                    ? labels.searchUnavailable
                    : labels.noResults}
              </CommandEmpty>
            ) : null}
            {hasQuery && results.length ? (
              <CommandGroup className="shiso:p-2">
                {results.map(result => (
                  <CommandItem
                    key={result.url}
                    value={result.url}
                    className="shiso:block shiso:whitespace-normal shiso:rounded-md shiso:px-3 shiso:py-2 shiso:text-left shiso:[&>svg:last-child]:hidden"
                    onSelect={() => select(result)}
                  >
                    <div className="shiso:text-[0.9rem] shiso:font-semibold shiso:text-foreground">
                      {renderWithQueryHighlight(result.page, query)}
                      {result.heading ? (
                        <>
                          {' › '}
                          {renderWithQueryHighlight(result.heading, query)}
                        </>
                      ) : null}
                    </div>
                    {result.snippet && (
                      <div className="shiso:mt-[0.15rem] shiso:line-clamp-2 shiso:text-[0.8rem] shiso:text-muted-foreground">
                        {renderSnippet(result.snippet)}
                      </div>
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            ) : null}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Renders the search control only when `search.position` targets this slot.
 * Layout components drop one of these into each position they support; the
 * per-page `search: false` frontmatter flag is honored here as well.
 */
export function SearchSlot({
  site,
  position,
  className,
  compact,
}: {
  site: SiteModel;
  position: SearchPosition;
  className?: string;
  compact?: boolean;
}) {
  const { pathname } = useLocation();

  if (!site.search.enabled || site.search.position !== position) {
    return null;
  }

  if (getPageFrontmatter(pathname)?.search === false) {
    return null;
  }

  return (
    <Search config={site.search} labels={site.labels} className={className} compact={compact} />
  );
}
