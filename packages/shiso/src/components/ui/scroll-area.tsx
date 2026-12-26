'use client';

import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area';

import { cn } from '@/lib/utils';

type ScrollAreaProps = ScrollAreaPrimitive.Root.Props & {
  scrollbars?: 'vertical' | 'horizontal' | 'both';
};

function ScrollArea({ className, children, scrollbars = 'vertical', ...props }: ScrollAreaProps) {
  const hasHorizontalScrollbar = scrollbars === 'horizontal' || scrollbars === 'both';

  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn(
        'shiso:group/scrollarea shiso:relative shiso:overflow-hidden shiso:[--scroll-area-corner-height:0px] shiso:[--scroll-area-corner-width:0px]',
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className={cn(
          'shiso:box-border shiso:h-full shiso:w-full shiso:max-w-full shiso:rounded-[inherit] shiso:outline-none shiso:focus-visible:ring-[3px] shiso:focus-visible:ring-ring/50 shiso:focus-visible:outline-1',
          // Contain overscroll only on the managed axis; containing both axes
          // would swallow vertical wheel events over horizontal-only scroll
          // areas (e.g. code blocks) and block page scrolling.
          scrollbars === 'both'
            ? 'shiso:overscroll-contain'
            : hasHorizontalScrollbar
              ? 'shiso:overscroll-x-contain'
              : 'shiso:overscroll-y-contain',
        )}
      >
        <ScrollAreaPrimitive.Content
          data-slot="scroll-area-content"
          className={cn(
            'shiso:box-border shiso:min-w-0',
            hasHorizontalScrollbar
              ? 'shiso:w-max shiso:min-w-full shiso:max-w-none'
              : 'shiso:w-full shiso:max-w-full',
          )}
        >
          {children}
        </ScrollAreaPrimitive.Content>
      </ScrollAreaPrimitive.Viewport>
      {scrollbars !== 'horizontal' && <ScrollBar />}
      {hasHorizontalScrollbar && <ScrollBar orientation="horizontal" />}
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({
  className,
  orientation = 'vertical',
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        'shiso:absolute shiso:z-[1] shiso:flex shiso:touch-none shiso:rounded-full shiso:bg-muted shiso:opacity-0 shiso:transition-opacity shiso:duration-150 shiso:select-none shiso:group-hover/scrollarea:opacity-100 shiso:data-[hovering]:opacity-100 shiso:data-[scrolling]:opacity-100',
        orientation === 'vertical'
          ? 'shiso:inset-y-0 shiso:right-0 shiso:w-1.5 shiso:flex-col shiso:p-px'
          : 'shiso:right-0 shiso:bottom-0 shiso:left-0 shiso:h-1.5 shiso:flex-row shiso:p-px',
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className="shiso:relative shiso:shrink-0 shiso:rounded-full shiso:bg-input shiso:transition-colors shiso:hover:bg-muted-foreground"
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export { ScrollArea, type ScrollAreaProps, ScrollBar };
