import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

function Tabs({ className, orientation = 'horizontal', ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        'shiso:group/tabs shiso:flex shiso:gap-2 shiso:data-[orientation=horizontal]:flex-col',
        className,
      )}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  'shiso:group/tabs-list shiso:inline-flex shiso:w-fit shiso:items-center shiso:justify-center shiso:rounded-lg shiso:p-[3px] shiso:text-muted-foreground shiso:group-data-[orientation=horizontal]/tabs:h-8 shiso:group-data-[orientation=vertical]/tabs:h-fit shiso:group-data-[orientation=vertical]/tabs:flex-col shiso:data-[variant=line]:rounded-none',
  {
    variants: {
      variant: {
        default: 'shiso:bg-muted',
        line: 'shiso:gap-1 shiso:bg-transparent',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function TabsList({
  className,
  variant = 'default',
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "shiso:relative shiso:inline-flex shiso:h-[calc(100%-1px)] shiso:flex-1 shiso:cursor-pointer shiso:items-center shiso:justify-center shiso:gap-1.5 shiso:rounded-md shiso:border shiso:border-transparent shiso:bg-transparent shiso:px-1.5 shiso:py-0.5 shiso:text-sm shiso:font-medium shiso:whitespace-nowrap shiso:text-foreground/60 shiso:transition-all shiso:group-data-[orientation=vertical]/tabs:w-full shiso:group-data-[orientation=vertical]/tabs:justify-start shiso:hover:text-foreground shiso:focus-visible:border-ring shiso:focus-visible:ring-[3px] shiso:focus-visible:ring-ring/50 shiso:focus-visible:outline-1 shiso:focus-visible:outline-ring shiso:disabled:pointer-events-none shiso:disabled:opacity-50 shiso:has-data-[icon=inline-end]:pr-1 shiso:has-data-[icon=inline-start]:pl-1 shiso:aria-disabled:pointer-events-none shiso:aria-disabled:opacity-50 shiso:dark:text-muted-foreground shiso:dark:hover:text-foreground shiso:group-data-[variant=default]/tabs-list:data-active:shadow-sm shiso:group-data-[variant=line]/tabs-list:data-active:shadow-none shiso:[&_svg]:pointer-events-none shiso:[&_svg]:shrink-0 shiso:[&_svg:not([class*='size-'])]:size-4",
        'shiso:group-data-[variant=line]/tabs-list:bg-transparent shiso:group-data-[variant=line]/tabs-list:data-active:bg-transparent shiso:dark:group-data-[variant=line]/tabs-list:data-active:border-transparent shiso:dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent',
        'shiso:data-active:bg-background shiso:data-active:text-foreground shiso:dark:data-active:border-input shiso:dark:data-active:bg-input/30 shiso:dark:data-active:text-foreground',
        'shiso:after:absolute shiso:after:bg-foreground shiso:after:opacity-0 shiso:after:transition-opacity shiso:group-data-[orientation=horizontal]/tabs:after:inset-x-0 shiso:group-data-[orientation=horizontal]/tabs:after:bottom-0 shiso:group-data-[orientation=horizontal]/tabs:after:h-px shiso:group-data-[orientation=vertical]/tabs:after:inset-y-0 shiso:group-data-[orientation=vertical]/tabs:after:right-0 shiso:group-data-[orientation=vertical]/tabs:after:w-px shiso:group-data-[variant=line]/tabs-list:data-active:after:opacity-100',
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn('shiso:flex-1 shiso:text-sm shiso:outline-none', className)}
      {...props}
    />
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger, tabsListVariants };
