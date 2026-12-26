import { Command as CommandPrimitive } from 'cmdk';
import { CheckIcon, SearchIcon } from 'lucide-react';
import type * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        'shiso:flex shiso:size-full shiso:flex-col shiso:overflow-hidden shiso:rounded-xl shiso:bg-popover shiso:p-1 shiso:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

function CommandDialog({
  title = 'Command Palette',
  description = 'Search for a command to run...',
  children,
  className,
  showCloseButton = false,
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, 'children'> & {
  title?: string;
  description?: string;
  className?: string;
  showCloseButton?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="shiso:sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn(
          'shiso:top-1/3 shiso:translate-y-0 shiso:overflow-hidden shiso:rounded-xl! shiso:p-0',
          className,
        )}
        showCloseButton={showCloseButton}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="shiso:flex shiso:items-center shiso:gap-2 shiso:px-4 shiso:py-3"
    >
      <SearchIcon className="shiso:size-4 shiso:shrink-0 shiso:text-muted-foreground" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          'shiso:w-full shiso:border-0 shiso:bg-transparent shiso:text-base shiso:text-foreground shiso:outline-none shiso:placeholder:text-muted-foreground shiso:disabled:cursor-not-allowed shiso:disabled:opacity-50',
          className,
        )}
        {...props}
      />
    </div>
  );
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        'shiso:max-h-72 shiso:scroll-py-1 shiso:overflow-x-hidden shiso:overflow-y-auto shiso:outline-none shiso:[scrollbar-width:none] shiso:[&::-webkit-scrollbar]:hidden',
        className,
      )}
      {...props}
    />
  );
}

function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn('shiso:py-6 shiso:text-center shiso:text-sm', className)}
      {...props}
    />
  );
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        'shiso:overflow-hidden shiso:p-1 shiso:text-foreground shiso:**:[[cmdk-group-heading]]:px-2 shiso:**:[[cmdk-group-heading]]:py-1.5 shiso:**:[[cmdk-group-heading]]:text-xs shiso:**:[[cmdk-group-heading]]:font-medium shiso:**:[[cmdk-group-heading]]:text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn('shiso:-mx-1 shiso:h-px shiso:bg-border', className)}
      {...props}
    />
  );
}

function CommandItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "shiso:group/command-item shiso:relative shiso:flex shiso:cursor-default shiso:items-center shiso:gap-2 shiso:rounded-sm shiso:px-2 shiso:py-1.5 shiso:text-sm shiso:outline-hidden shiso:select-none shiso:in-data-[slot=dialog-content]:rounded-lg! shiso:data-[disabled=true]:pointer-events-none shiso:data-[disabled=true]:opacity-50 shiso:data-[selected=true]:bg-muted shiso:data-[selected=true]:text-foreground shiso:[&_svg]:pointer-events-none shiso:[&_svg]:shrink-0 shiso:[&_svg:not([class*='size-'])]:size-4 shiso:data-[selected=true]:*:[svg]:text-foreground",
        className,
      )}
      {...props}
    >
      {children}
      <CheckIcon className="shiso:ml-auto shiso:opacity-0 shiso:group-has-data-[slot=command-shortcut]/command-item:hidden shiso:group-data-[checked=true]/command-item:opacity-100" />
    </CommandPrimitive.Item>
  );
}

function CommandShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        'shiso:ml-auto shiso:text-xs shiso:tracking-widest shiso:text-muted-foreground shiso:group-data-[selected=true]/command-item:text-foreground',
        className,
      )}
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
};
