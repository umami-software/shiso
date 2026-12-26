'use client';

import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import { CheckIcon, ChevronRightIcon } from 'lucide-react';
import type * as React from 'react';
import { cn } from '@/lib/utils';

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal({ ...props }: MenuPrimitive.Portal.Props) {
  return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuContent({
  align = 'start',
  alignOffset = 0,
  side = 'bottom',
  sideOffset = 4,
  className,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<MenuPrimitive.Positioner.Props, 'align' | 'alignOffset' | 'side' | 'sideOffset'>) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className="shiso:isolate shiso:z-50 shiso:outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          data-shiso-ui=""
          className={cn(
            'shiso:z-50 shiso:max-h-(--available-height) shiso:w-(--anchor-width) shiso:min-w-32 shiso:origin-(--transform-origin) shiso:overflow-x-hidden shiso:overflow-y-auto shiso:rounded-lg shiso:bg-popover shiso:p-1 shiso:text-foreground shiso:shadow-md shiso:ring-1 shiso:ring-foreground/10 shiso:duration-100 shiso:outline-none shiso:data-[side=bottom]:slide-in-from-top-2 shiso:data-[side=inline-end]:slide-in-from-left-2 shiso:data-[side=inline-start]:slide-in-from-right-2 shiso:data-[side=left]:slide-in-from-right-2 shiso:data-[side=right]:slide-in-from-left-2 shiso:data-[side=top]:slide-in-from-bottom-2 shiso:data-open:animate-in shiso:data-open:fade-in-0 shiso:data-open:zoom-in-95 shiso:data-closed:animate-out shiso:data-closed:overflow-hidden shiso:data-closed:fade-out-0 shiso:data-closed:zoom-out-95',
            className,
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        'shiso:px-1.5 shiso:py-1 shiso:text-xs shiso:font-medium shiso:text-muted-foreground shiso:data-inset:pl-7',
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuItem({
  className,
  inset,
  variant = 'default',
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean;
  variant?: 'default' | 'destructive';
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "shiso:group/dropdown-menu-item shiso:relative shiso:flex shiso:cursor-default shiso:items-center shiso:gap-1.5 shiso:rounded-md shiso:px-1.5 shiso:py-1 shiso:text-sm shiso:outline-hidden shiso:select-none shiso:focus:bg-accent shiso:focus:text-accent-foreground shiso:not-data-[variant=destructive]:focus:**:text-accent-foreground shiso:data-inset:pl-7 shiso:data-[variant=destructive]:text-destructive shiso:data-[variant=destructive]:focus:bg-destructive/10 shiso:data-[variant=destructive]:focus:text-destructive shiso:dark:data-[variant=destructive]:focus:bg-destructive/20 shiso:data-disabled:pointer-events-none shiso:data-disabled:opacity-50 shiso:[&_svg]:pointer-events-none shiso:[&_svg]:shrink-0 shiso:[&_svg:not([class*='size-'])]:size-4 shiso:data-[variant=destructive]:*:[svg]:text-destructive",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "shiso:flex shiso:cursor-default shiso:items-center shiso:gap-1.5 shiso:rounded-md shiso:px-1.5 shiso:py-1 shiso:text-sm shiso:outline-hidden shiso:select-none shiso:focus:bg-accent shiso:focus:text-accent-foreground shiso:not-data-[variant=destructive]:focus:**:text-accent-foreground shiso:data-inset:pl-7 shiso:data-popup-open:bg-accent shiso:data-popup-open:text-accent-foreground shiso:data-open:bg-accent shiso:data-open:text-accent-foreground shiso:[&_svg]:pointer-events-none shiso:[&_svg]:shrink-0 shiso:[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="shiso:ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function DropdownMenuSubContent({
  align = 'start',
  alignOffset = -3,
  side = 'right',
  sideOffset = 0,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        'shiso:w-auto shiso:min-w-[96px] shiso:rounded-lg shiso:bg-popover shiso:p-1 shiso:text-foreground shiso:shadow-lg shiso:ring-1 shiso:ring-foreground/10 shiso:duration-100 shiso:data-[side=bottom]:slide-in-from-top-2 shiso:data-[side=left]:slide-in-from-right-2 shiso:data-[side=right]:slide-in-from-left-2 shiso:data-[side=top]:slide-in-from-bottom-2 shiso:data-open:animate-in shiso:data-open:fade-in-0 shiso:data-open:zoom-in-95 shiso:data-closed:animate-out shiso:data-closed:fade-out-0 shiso:data-closed:zoom-out-95',
        className,
      )}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(
        "shiso:relative shiso:flex shiso:cursor-default shiso:items-center shiso:gap-1.5 shiso:rounded-md shiso:py-1 shiso:pr-8 shiso:pl-1.5 shiso:text-sm shiso:outline-hidden shiso:select-none shiso:focus:bg-accent shiso:focus:text-accent-foreground shiso:focus:**:text-accent-foreground shiso:data-inset:pl-7 shiso:data-disabled:pointer-events-none shiso:data-disabled:opacity-50 shiso:[&_svg]:pointer-events-none shiso:[&_svg]:shrink-0 shiso:[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      checked={checked}
      {...props}
    >
      <span
        className="shiso:pointer-events-none shiso:absolute shiso:right-2 shiso:flex shiso:items-center shiso:justify-center"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup({ ...props }: MenuPrimitive.RadioGroup.Props) {
  return <MenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(
        "shiso:relative shiso:flex shiso:cursor-default shiso:items-center shiso:gap-1.5 shiso:rounded-md shiso:py-1 shiso:pr-8 shiso:pl-1.5 shiso:text-sm shiso:outline-hidden shiso:select-none shiso:focus:bg-accent shiso:focus:text-accent-foreground shiso:focus:**:text-accent-foreground shiso:data-inset:pl-7 shiso:data-disabled:pointer-events-none shiso:data-disabled:opacity-50 shiso:[&_svg]:pointer-events-none shiso:[&_svg]:shrink-0 shiso:[&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span
        className="shiso:pointer-events-none shiso:absolute shiso:right-2 shiso:flex shiso:items-center shiso:justify-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn('shiso:-mx-1 shiso:my-1 shiso:h-px shiso:bg-border', className)}
      {...props}
    />
  );
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        'shiso:ml-auto shiso:text-xs shiso:tracking-widest shiso:text-muted-foreground shiso:group-focus/dropdown-menu-item:text-accent-foreground',
        className,
      )}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
};
