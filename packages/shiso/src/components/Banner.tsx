import { useEffect, useState } from 'react';
import { X } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { renderInlineMarkdown } from '@/lib/inline-markdown';
import type { BannerConfig } from '@/lib/types';

const STORAGE_KEY = 'shiso-banner-dismissed';

/**
 * Site-wide banner from the `banner` config key. Dismissal stores the banner
 * content, not just a flag, so publishing a new banner shows it again.
 * The banner renders during prerender and hides after hydration when it was
 * previously dismissed.
 */
export function Banner({
  banner,
  dismissLabel,
}: {
  banner: BannerConfig | null;
  dismissLabel: string;
}) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!banner?.dismissible) {
      return;
    }

    try {
      setDismissed(localStorage.getItem(STORAGE_KEY) === banner.content);
    } catch {
      // Ignore storage failures (private mode, etc).
    }
  }, [banner?.dismissible, banner?.content]);

  if (!banner || dismissed) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);

    try {
      localStorage.setItem(STORAGE_KEY, banner.content);
    } catch {
      // Ignore storage failures (private mode, etc).
    }
  };

  return (
    <div
      data-shiso-ui=""
      className="shiso:relative shiso:flex shiso:shrink-0 shiso:items-center shiso:justify-center shiso:gap-2 shiso:bg-primary shiso:px-10 shiso:py-2 shiso:text-center shiso:text-sm shiso:text-primary-foreground"
    >
      <div className="shiso:[&_a:hover]:opacity-[0.85] shiso:[&_a]:text-inherit shiso:[&_a]:underline shiso:[&_a]:underline-offset-2 shiso:[&_code]:rounded-sm shiso:[&_code]:bg-black/20 shiso:[&_code]:px-1 shiso:[&_code]:py-[0.0625rem] shiso:[&_code]:text-[0.8125rem] shiso:[&_code]:font-mono">
        {renderInlineMarkdown(banner.content)}
      </div>
      {banner.dismissible && (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          className="shiso:absolute shiso:top-1/2 shiso:right-3 shiso:inline-flex shiso:size-6 shiso:-translate-y-1/2 shiso:items-center shiso:justify-center shiso:rounded-sm shiso:text-inherit shiso:opacity-80 shiso:hover:bg-black/15 shiso:hover:opacity-100"
          onClick={handleDismiss}
          aria-label={dismissLabel}
        >
          <X size={16} />
        </Button>
      )}
    </div>
  );
}
