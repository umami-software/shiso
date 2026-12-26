import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { XIcon } from 'lucide-react';
import type * as React from 'react';
import { Button } from '@/components/ui/button';
import { useLabels } from '@/lib/label-context';
import { cn } from '@/lib/utils';

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      data-shiso-ui=""
      className={cn(
        'shiso:fixed shiso:inset-0 shiso:isolate shiso:z-50 shiso:bg-black/10 shiso:duration-100 shiso:supports-backdrop-filter:backdrop-blur-xs shiso:data-open:animate-in shiso:data-open:fade-in-0 shiso:data-closed:animate-out shiso:data-closed:fade-out-0',
        className,
      )}
      {...props}
    />
  );
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  overlayClassName,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
  overlayClassName?: string;
}) {
  const labels = useLabels();
  return (
    <DialogPortal>
      <DialogOverlay className={overlayClassName} />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        data-shiso-ui=""
        className={cn(
          'shiso:fixed shiso:top-1/2 shiso:left-1/2 shiso:z-50 shiso:grid shiso:w-full shiso:max-w-[calc(100%-2rem)] shiso:-translate-x-1/2 shiso:-translate-y-1/2 shiso:gap-4 shiso:rounded-xl shiso:bg-popover shiso:p-4 shiso:text-sm shiso:text-foreground shiso:ring-1 shiso:ring-foreground/10 shiso:duration-100 shiso:outline-none shiso:sm:max-w-sm shiso:data-open:animate-in shiso:data-open:fade-in-0 shiso:data-open:zoom-in-95 shiso:data-closed:animate-out shiso:data-closed:fade-out-0 shiso:data-closed:zoom-out-95',
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                variant="ghost"
                className="shiso:absolute shiso:top-2 shiso:right-2"
                size="icon-sm"
              />
            }
          >
            <XIcon />
            <span className="shiso:sr-only">{labels.close}</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-header"
      className={cn('shiso:flex shiso:flex-col shiso:gap-2', className)}
      {...props}
    />
  );
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  showCloseButton?: boolean;
}) {
  const labels = useLabels();
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        'shiso:-mx-4 shiso:-mb-4 shiso:flex shiso:flex-col-reverse shiso:gap-2 shiso:rounded-b-xl shiso:border-t shiso:border-border shiso:bg-muted/50 shiso:p-4 shiso:sm:flex-row shiso:sm:justify-end',
        className,
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          {labels.close}
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn('shiso:text-base shiso:leading-none shiso:font-medium', className)}
      {...props}
    />
  );
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        'shiso:text-sm shiso:text-muted-foreground shiso:*:[a]:underline shiso:*:[a]:underline-offset-3 shiso:*:[a]:hover:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
