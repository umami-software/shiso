import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn('shiso:flex shiso:w-full shiso:flex-col', className)}
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('shiso:not-last:border-b shiso:not-last:border-border', className)}
      {...props}
    />
  );
}

function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="shiso:flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'shiso:group/accordion-trigger shiso:relative shiso:flex shiso:flex-1 shiso:cursor-pointer shiso:items-start shiso:justify-between shiso:rounded-lg shiso:border shiso:border-transparent shiso:bg-transparent shiso:py-2.5 shiso:text-left shiso:text-sm shiso:font-medium shiso:transition-all shiso:outline-none shiso:hover:underline shiso:focus-visible:border-ring shiso:focus-visible:ring-3 shiso:focus-visible:ring-ring/50 shiso:focus-visible:after:border-ring shiso:aria-disabled:pointer-events-none shiso:aria-disabled:opacity-50 shiso:**:data-[slot=accordion-trigger-icon]:ml-auto shiso:**:data-[slot=accordion-trigger-icon]:size-4 shiso:**:data-[slot=accordion-trigger-icon]:text-muted-foreground',
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          className="shiso:pointer-events-none shiso:shrink-0 shiso:group-aria-expanded/accordion-trigger:hidden"
        />
        <ChevronUpIcon
          data-slot="accordion-trigger-icon"
          className="shiso:pointer-events-none shiso:hidden shiso:shrink-0 shiso:group-aria-expanded/accordion-trigger:inline"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({ className, children, ...props }: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="shiso:overflow-hidden shiso:text-sm shiso:data-open:animate-accordion-down shiso:data-closed:animate-accordion-up"
      {...props}
    >
      <div
        className={cn(
          'shiso:h-(--accordion-panel-height) shiso:pt-0 shiso:pb-2.5 shiso:data-ending-style:h-0 shiso:data-starting-style:h-0 shiso:[&_a]:underline shiso:[&_a]:underline-offset-3 shiso:[&_a]:hover:text-foreground shiso:[&_p:not(:last-child)]:mb-4',
          className,
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
