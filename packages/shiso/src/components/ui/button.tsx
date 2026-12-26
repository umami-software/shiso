import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "shiso:group/button shiso:box-border shiso:inline-flex shiso:shrink-0 shiso:cursor-pointer shiso:items-center shiso:justify-center shiso:rounded-lg shiso:border shiso:border-transparent shiso:bg-clip-padding shiso:text-sm shiso:font-medium shiso:whitespace-nowrap shiso:transition-all shiso:outline-none shiso:select-none shiso:focus-visible:border-ring shiso:focus-visible:ring-3 shiso:focus-visible:ring-ring/50 shiso:active:not-aria-[haspopup]:translate-y-px shiso:disabled:pointer-events-none shiso:disabled:opacity-50 shiso:aria-invalid:border-destructive shiso:aria-invalid:ring-3 shiso:aria-invalid:ring-destructive/20 shiso:dark:aria-invalid:border-destructive/50 shiso:dark:aria-invalid:ring-destructive/40 shiso:[&_svg]:pointer-events-none shiso:[&_svg]:shrink-0 shiso:[&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'shiso:bg-primary shiso:text-primary-foreground shiso:hover:bg-primary/80',
        outline:
          'shiso:border-border shiso:bg-background shiso:hover:bg-muted shiso:hover:text-foreground shiso:aria-expanded:bg-muted shiso:aria-expanded:text-foreground shiso:dark:border-input shiso:dark:bg-input/30 shiso:dark:hover:bg-input/50',
        secondary:
          'shiso:bg-muted shiso:text-foreground shiso:hover:bg-[color-mix(in_oklch,var(--shiso-muted),var(--shiso-foreground)_5%)] shiso:aria-expanded:bg-muted shiso:aria-expanded:text-foreground',
        ghost:
          'shiso:bg-transparent shiso:hover:bg-muted shiso:hover:text-foreground shiso:aria-expanded:bg-muted shiso:aria-expanded:text-foreground shiso:dark:hover:bg-muted/50',
        destructive:
          'shiso:bg-destructive/10 shiso:text-destructive shiso:hover:bg-destructive/20 shiso:focus-visible:border-destructive/40 shiso:focus-visible:ring-destructive/20 shiso:dark:bg-destructive/20 shiso:dark:hover:bg-destructive/30 shiso:dark:focus-visible:ring-destructive/40',
        link: 'shiso:bg-transparent shiso:text-primary shiso:underline-offset-4 shiso:hover:underline',
      },
      size: {
        default:
          'shiso:h-8 shiso:gap-1.5 shiso:px-2.5 shiso:has-data-[icon=inline-end]:pr-2 shiso:has-data-[icon=inline-start]:pl-2',
        xs: "shiso:h-6 shiso:gap-1 shiso:rounded-[min(calc(var(--shiso-radius)*0.8),10px)] shiso:px-2 shiso:text-xs shiso:in-data-[slot=button-group]:rounded-lg shiso:has-data-[icon=inline-end]:pr-1.5 shiso:has-data-[icon=inline-start]:pl-1.5 shiso:[&_svg:not([class*='size-'])]:size-3",
        sm: "shiso:h-7 shiso:gap-1 shiso:rounded-[min(calc(var(--shiso-radius)*0.8),12px)] shiso:px-2.5 shiso:text-[0.8rem] shiso:in-data-[slot=button-group]:rounded-lg shiso:has-data-[icon=inline-end]:pr-1.5 shiso:has-data-[icon=inline-start]:pl-1.5 shiso:[&_svg:not([class*='size-'])]:size-3.5",
        lg: 'shiso:h-9 shiso:gap-1.5 shiso:px-2.5 shiso:has-data-[icon=inline-end]:pr-2 shiso:has-data-[icon=inline-start]:pl-2',
        icon: 'shiso:size-8',
        'icon-xs':
          "shiso:size-6 shiso:rounded-[min(calc(var(--shiso-radius)*0.8),10px)] shiso:in-data-[slot=button-group]:rounded-lg shiso:[&_svg:not([class*='size-'])]:size-3",
        'icon-sm':
          'shiso:size-7 shiso:rounded-[min(calc(var(--shiso-radius)*0.8),12px)] shiso:in-data-[slot=button-group]:rounded-lg',
        'icon-lg': 'shiso:size-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
