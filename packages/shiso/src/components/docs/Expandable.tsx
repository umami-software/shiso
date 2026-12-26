import type { ReactNode } from 'react';
import { ChevronRight } from '@/components/icons';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { styles } from './styles';

export interface ExpandableProps {
  title: ReactNode;
  children?: ReactNode;
  defaultOpen?: boolean;
}

export function Expandable({ title, children, defaultOpen = false }: ExpandableProps) {
  return (
    <Collapsible defaultOpen={defaultOpen} className={styles.accordion}>
      <div className={styles.accordionItem}>
        <CollapsibleTrigger
          className={`${styles.expandableTrigger} shiso:group/collapsible-trigger shiso:flex shiso:w-full shiso:cursor-pointer shiso:justify-start shiso:gap-2 shiso:border-0 shiso:bg-transparent shiso:text-left shiso:outline-none shiso:focus-visible:ring-3 shiso:focus-visible:ring-ring/50`}
        >
          <ChevronRight className="shiso:size-4 shiso:shrink-0 shiso:text-muted-foreground shiso:transition-transform shiso:group-aria-expanded/collapsible-trigger:rotate-90" />
          {title}
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className={`${styles.accordionContent} ${styles.expandableContent}`}>{children}</div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
