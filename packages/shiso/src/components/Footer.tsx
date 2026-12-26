import { ConfiguredIcon } from '@/components/ConfiguredIcon';
import { useLabels } from '@/lib/label-context';
import type { NormalizedFooter } from '@/lib/types';

export function Footer({
  footer,
  className = '',
}: {
  footer: NormalizedFooter | null;
  className?: string;
}) {
  const labels = useLabels();
  if (!footer) {
    return null;
  }

  const { socials, links: columns, attribution } = footer;

  return (
    <footer
      data-shiso-ui=""
      className={`shiso:mt-8 shiso:border-border shiso:border-t shiso:py-8 shiso:text-muted-foreground ${className}`}
    >
      {columns.length > 0 && (
        <div className="shiso:mb-8 shiso:grid shiso:grid-cols-[repeat(auto-fit,minmax(10rem,max-content))] shiso:gap-x-16 shiso:gap-y-8">
          {columns.map((column, index) => (
            <div key={column.header || index}>
              {column.header && (
                <div className="shiso:mb-3 shiso:text-sm shiso:font-semibold shiso:text-foreground">
                  {column.header}
                </div>
              )}
              <ul className="shiso:m-0 shiso:flex shiso:list-none shiso:flex-col shiso:gap-2 shiso:p-0">
                {column.items.map(item => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target={item.target}
                      rel={item.target === '_blank' ? 'noreferrer' : undefined}
                      className="shiso:text-sm shiso:text-muted-foreground shiso:hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {attribution || socials.length > 0 ? (
        <div className="shiso:flex shiso:items-center shiso:justify-between shiso:gap-4">
          {attribution === true ? (
            <a
              href="https://shiso.umami.is?ref=docs-footer"
              className="shiso:text-sm shiso:hover:text-foreground"
            >
              {labels.poweredBy} <span className="shiso:font-bold">shiso</span>
            </a>
          ) : attribution ? (
            attribution.href ? (
              <a
                href={attribution.href}
                target={attribution.target}
                rel={attribution.target === '_blank' ? 'noreferrer' : undefined}
                className="shiso:text-sm shiso:hover:text-foreground"
              >
                {attribution.label}
              </a>
            ) : (
              <span className="shiso:text-sm">{attribution.label}</span>
            )
          ) : (
            <span />
          )}
          {socials.length > 0 && (
            <div className="shiso:flex shiso:items-center shiso:gap-1">
              {socials.map(link => {
                const iconOnly = !link.label;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.target}
                    rel={link.target === '_blank' ? 'noreferrer' : undefined}
                    className={`shiso:inline-flex shiso:min-h-8 shiso:items-center shiso:justify-center shiso:rounded-md shiso:text-muted-foreground shiso:hover:bg-accent shiso:hover:text-accent-foreground ${iconOnly ? 'shiso:size-8' : 'shiso:gap-1.5 shiso:px-2'}`}
                    aria-label={iconOnly ? link.ariaLabel || link.icon || link.href : undefined}
                  >
                    <ConfiguredIcon icon={link.icon} />
                    {link.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      ) : null}
    </footer>
  );
}
