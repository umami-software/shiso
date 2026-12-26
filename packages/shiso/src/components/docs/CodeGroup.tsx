import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { TabsContent, TabsList, Tabs as TabsPrimitive, TabsTrigger } from '@/components/ui/tabs';
import { useLabels } from '@/lib/label-context';
import { styles } from './styles';
import { findCodeLanguage, findCodeTitle, slugify, toElementArray } from './utils';

export interface CodeGroupProps {
  children?: ReactNode;
}

export function CodeGroup({ children }: CodeGroupProps) {
  const labels = useLabels();
  const blocks = useMemo(() => {
    const counts = new Map<string, number>();

    return toElementArray<{ title?: string }>(children).map((child, index) => {
      const explicitTitle = child.props?.title;
      const titleValue =
        (typeof explicitTitle === 'string' && explicitTitle.trim()) ||
        findCodeTitle(child) ||
        findCodeLanguage(child) ||
        `snippet ${index + 1}`;
      const keyBase = slugify(titleValue, `snippet-${index + 1}`);
      const count = counts.get(keyBase) || 0;
      counts.set(keyBase, count + 1);

      return {
        id: count ? `${keyBase}-${count + 1}` : keyBase,
        title: count ? `${titleValue} ${count + 1}` : titleValue,
        content: child,
      };
    });
  }, [children]);

  const [selectedKey, setSelectedKey] = useState<string | undefined>(blocks[0]?.id);
  const selected = blocks.some(block => block.id === selectedKey) ? selectedKey : blocks[0]?.id;

  if (!blocks.length) {
    return null;
  }

  if (blocks.length === 1) {
    return (
      <div className={`${styles.tabs} shiso:[&_[data-slot=code-block-header]]:hidden`}>
        {blocks[0].content}
      </div>
    );
  }

  return (
    <TabsPrimitive
      value={selected}
      onValueChange={setSelectedKey}
      className="shiso:my-4 shiso:gap-0 shiso:overflow-hidden shiso:rounded-lg shiso:bg-card shiso:[&_[data-slot=code-block]]:my-0 shiso:[&_[data-slot=code-block]]:rounded-none shiso:[&_[data-slot=code-block]]:border-0 shiso:[&_[data-slot=code-block]]:bg-transparent shiso:[&_[data-slot=code-block-header]]:hidden"
    >
      <TabsList
        variant="line"
        className="shiso:h-9 shiso:w-full shiso:justify-start shiso:gap-5 shiso:overflow-x-auto shiso:overflow-y-hidden shiso:rounded-none shiso:px-3 shiso:py-0 shiso:shadow-[inset_0_-1px_0_var(--shiso-border)] shiso:[scrollbar-width:none] shiso:[&::-webkit-scrollbar]:hidden"
        aria-label={labels.codeSnippets}
      >
        {blocks.map(block => (
          <TabsTrigger
            key={block.id}
            value={block.id}
            className="shiso:flex-none shiso:px-0 shiso:text-muted-foreground shiso:after:bg-primary shiso:data-active:text-foreground"
          >
            {block.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {blocks.map(block => (
        <TabsContent key={block.id} value={block.id}>
          {block.content}
        </TabsContent>
      ))}
    </TabsPrimitive>
  );
}
