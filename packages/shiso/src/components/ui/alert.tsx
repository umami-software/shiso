import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';

import { cn } from '@/lib/utils';

const alertVariants = cva(
  "shiso:group/alert shiso:relative shiso:grid shiso:w-full shiso:gap-0.5 shiso:rounded-lg shiso:border shiso:border-border shiso:px-2.5 shiso:py-2 shiso:text-left shiso:text-sm shiso:has-data-[slot=alert-action]:relative shiso:has-data-[slot=alert-action]:pr-18 shiso:has-[>svg]:grid-cols-[auto_1fr] shiso:has-[>svg]:gap-x-2 shiso:*:[svg]:row-span-2 shiso:*:[svg]:translate-y-0.5 shiso:*:[svg]:text-current shiso:*:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'shiso:bg-card shiso:text-foreground',
        destructive:
          'shiso:bg-card shiso:text-destructive shiso:*:data-[slot=alert-description]:text-destructive/90 shiso:*:[svg]:text-current',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        'shiso:font-medium shiso:group-has-[>svg]/alert:col-start-2 shiso:[&_a]:underline shiso:[&_a]:underline-offset-3 shiso:[&_a]:hover:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        'shiso:text-sm shiso:text-balance shiso:text-muted-foreground shiso:md:text-pretty shiso:[&_a]:underline shiso:[&_a]:underline-offset-3 shiso:[&_a]:hover:text-foreground shiso:[&_p:not(:last-child)]:mb-4',
        className,
      )}
      {...props}
    />
  );
}

function AlertAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-action"
      className={cn('shiso:absolute shiso:top-2 shiso:right-2', className)}
      {...props}
    />
  );
}

export { Alert, AlertAction, AlertDescription, AlertTitle };
