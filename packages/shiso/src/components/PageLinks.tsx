import { useEffect, useState } from 'react';
import type { TocEntry } from '@/lib/types';
import { cn } from '@/lib/utils';

export interface PageLinksProps {
  items?: TocEntry[];
  title: string;
  navigationLabel: string;
}

export function PageLinks({ items = [], title, navigationLabel }: PageLinksProps) {
  const [hash, setHash] = useState(items?.[0]?.id);

  useEffect(() => {
    setHash(items?.[0]?.id);

    const callback = () => {
      const found = [...items].reverse().find(({ id }) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= 0;
      });

      if (found) {
        setHash(found.id);
      }
    };

    window.addEventListener('scroll', callback, false);

    return () => {
      window.removeEventListener('scroll', callback, false);
    };
  }, [items]);

  if (!items?.length) {
    return null;
  }

  const indent = (size: number) => {
    if (size <= 2) {
      return '0px';
    }

    return `${(size - 2) * 10}px`;
  };

  return (
    <div
      data-shiso-ui=""
      className="shiso:flex shiso:h-max shiso:min-w-60 shiso:flex-col shiso:gap-3 shiso:text-sm"
    >
      <div className="shiso:font-bold shiso:text-foreground">{title}</div>
      <nav className="shiso:flex shiso:flex-col" aria-label={navigationLabel}>
        {items.map(({ name, id, size }) => {
          const isActive = hash === id;

          return (
            <a
              key={id}
              href={`#${id}`}
              className={cn('shiso:block shiso:border-l shiso:px-3 shiso:py-1.5', {
                'shiso:border-l-primary shiso:font-medium shiso:text-primary': isActive,
                'shiso:border-border shiso:text-muted-foreground shiso:hover:text-foreground':
                  !isActive,
              })}
              aria-current={isActive ? 'location' : undefined}
            >
              <span style={{ marginLeft: indent(size), display: 'block' }}>{name}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
