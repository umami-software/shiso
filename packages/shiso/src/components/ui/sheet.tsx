import { Dialog as SheetPrimitive } from '@base-ui/react/dialog';
import { XIcon } from 'lucide-react';
import type * as React from 'react';
import { Button } from '@/components/ui/button';
import { useLabels } from '@/lib/label-context';
import { cn } from '@/lib/utils';

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      data-shiso-ui=""
      className={cn(
        'shiso:fixed shiso:inset-0 shiso:z-50 shiso:bg-black/10 shiso:transition-opacity shiso:duration-150 shiso:data-ending-style:opacity-0 shiso:data-starting-style:opacity-0 shiso:supports-backdrop-filter:backdrop-blur-xs',
        className,
      )}
      {...props}
    />
  );
}

function SheetContent({
  className,
  children,
  side = 'right',
  showCloseButton = true,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: 'top' | 'right' | 'bottom' | 'left';
  showCloseButton?: boolean;
}) {
  const labels = useLabels();
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-shiso-ui=""
        data-side={side}
        className={cn(
          'shiso:fixed shiso:z-50 shiso:flex shiso:flex-col shiso:gap-4 shiso:border-border shiso:bg-popover shiso:bg-clip-padding shiso:text-sm shiso:text-foreground shiso:shadow-lg shiso:transition shiso:duration-200 shiso:ease-in-out shiso:data-ending-style:opacity-0 shiso:data-starting-style:opacity-0 shiso:data-[side=bottom]:inset-x-0 shiso:data-[side=bottom]:bottom-0 shiso:data-[side=bottom]:h-auto shiso:data-[side=bottom]:border-t shiso:data-[side=bottom]:data-ending-style:translate-y-[2.5rem] shiso:data-[side=bottom]:data-starting-style:translate-y-[2.5rem] shiso:data-[side=left]:inset-y-0 shiso:data-[side=left]:left-0 shiso:data-[side=left]:h-full shiso:data-[side=left]:w-3/4 shiso:data-[side=left]:border-r shiso:data-[side=left]:data-ending-style:translate-x-[-2.5rem] shiso:data-[side=left]:data-starting-style:translate-x-[-2.5rem] shiso:data-[side=right]:inset-y-0 shiso:data-[side=right]:right-0 shiso:data-[side=right]:h-full shiso:data-[side=right]:w-3/4 shiso:data-[side=right]:border-l shiso:data-[side=right]:data-ending-style:translate-x-[2.5rem] shiso:data-[side=right]:data-starting-style:translate-x-[2.5rem] shiso:data-[side=top]:inset-x-0 shiso:data-[side=top]:top-0 shiso:data-[side=top]:h-auto shiso:data-[side=top]:border-b shiso:data-[side=top]:data-ending-style:translate-y-[-2.5rem] shiso:data-[side=top]:data-starting-style:translate-y-[-2.5rem] shiso:data-[side=left]:sm:max-w-sm shiso:data-[side=right]:sm:max-w-sm',
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <Button
                variant="ghost"
                className="shiso:absolute shiso:top-3 shiso:right-3"
                size="icon-sm"
              />
            }
          >
            <XIcon />
            <span className="shiso:sr-only">{labels.close}</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-header"
      className={cn('shiso:flex shiso:flex-col shiso:gap-0.5 shiso:p-4', className)}
      {...props}
    />
  );
}

function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn('shiso:mt-auto shiso:flex shiso:flex-col shiso:gap-2 shiso:p-4', className)}
      {...props}
    />
  );
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn('shiso:text-base shiso:font-medium shiso:text-foreground', className)}
      {...props}
    />
  );
}

function SheetDescription({ className, ...props }: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn('shiso:text-sm shiso:text-muted-foreground', className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
};
