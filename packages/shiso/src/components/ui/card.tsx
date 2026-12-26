import type * as React from 'react';

import { cn } from '@/lib/utils';

function Card({
  className,
  size = 'default',
  ...props
}: React.ComponentProps<'div'> & { size?: 'default' | 'sm' }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        'shiso:group/card shiso:flex shiso:flex-col shiso:gap-(--shiso-card-spacing) shiso:overflow-hidden shiso:rounded-xl shiso:bg-card shiso:py-(--shiso-card-spacing) shiso:text-sm shiso:text-foreground shiso:ring-1 shiso:ring-foreground/10 shiso:[--shiso-card-spacing:--spacing(4)] shiso:has-data-[slot=card-footer]:pb-0 shiso:has-[>img:first-child]:pt-0 shiso:data-[size=sm]:[--shiso-card-spacing:--spacing(3)] shiso:data-[size=sm]:has-data-[slot=card-footer]:pb-0 shiso:*:[img:first-child]:rounded-t-xl shiso:*:[img:last-child]:rounded-b-xl',
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        'shiso:group/card-header shiso:@container/card-header shiso:grid shiso:auto-rows-min shiso:items-start shiso:gap-1 shiso:rounded-t-xl shiso:px-(--shiso-card-spacing) shiso:has-data-[slot=card-action]:grid-cols-[1fr_auto] shiso:has-data-[slot=card-description]:grid-rows-[auto_auto] shiso:[&[class*="border-b"]]:pb-(--shiso-card-spacing)',
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        'shiso:text-base shiso:leading-snug shiso:font-medium shiso:group-data-[size=sm]/card:text-sm',
        className,
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      className={cn('shiso:text-sm shiso:text-muted-foreground', className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        'shiso:col-start-2 shiso:row-span-2 shiso:row-start-1 shiso:self-start shiso:justify-self-end',
        className,
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      className={cn('shiso:px-(--shiso-card-spacing)', className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        'shiso:flex shiso:items-center shiso:rounded-b-xl shiso:border-t shiso:border-border shiso:bg-muted/50 shiso:p-(--shiso-card-spacing)',
        className,
      )}
      {...props}
    />
  );
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
