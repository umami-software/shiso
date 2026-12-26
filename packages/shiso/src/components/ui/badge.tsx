import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'shiso:group/badge shiso:inline-flex shiso:h-5 shiso:w-fit shiso:shrink-0 shiso:items-center shiso:justify-center shiso:gap-1 shiso:overflow-hidden shiso:rounded-4xl shiso:border shiso:border-transparent shiso:px-2 shiso:py-0.5 shiso:text-xs shiso:font-medium shiso:whitespace-nowrap shiso:transition-all shiso:focus-visible:border-ring shiso:focus-visible:ring-[3px] shiso:focus-visible:ring-ring/50 shiso:has-data-[icon=inline-end]:pr-1.5 shiso:has-data-[icon=inline-start]:pl-1.5 shiso:aria-invalid:border-destructive shiso:aria-invalid:ring-destructive/20 shiso:dark:aria-invalid:ring-destructive/40 shiso:[&>svg]:pointer-events-none shiso:[&>svg]:size-3!',
  {
    variants: {
      variant: {
        default: 'shiso:bg-primary shiso:text-primary-foreground shiso:[a]:hover:bg-primary/80',
        secondary: 'shiso:bg-muted shiso:text-foreground shiso:[a]:hover:bg-muted/80',
        destructive:
          'shiso:bg-destructive/10 shiso:text-destructive shiso:focus-visible:ring-destructive/20 shiso:dark:bg-destructive/20 shiso:dark:focus-visible:ring-destructive/40 shiso:[a]:hover:bg-destructive/20',
        outline:
          'shiso:border-border shiso:text-foreground shiso:[a]:hover:bg-muted shiso:[a]:hover:text-muted-foreground',
        ghost:
          'shiso:hover:bg-muted shiso:hover:text-muted-foreground shiso:dark:hover:bg-muted/50',
        link: 'shiso:text-primary shiso:underline-offset-4 shiso:hover:underline',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function Badge({
  className,
  variant = 'default',
  render,
  ...props
}: useRender.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props,
    ),
    render,
    state: {
      slot: 'badge',
      variant,
    },
  });
}

export { Badge, badgeVariants };
