import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';

import { cn } from '@/lib/utils';

function TooltipProvider({ delay = 0, ...props }: TooltipPrimitive.Provider.Props) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delay={delay} {...props} />;
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent({
  className,
  side = 'top',
  sideOffset = 4,
  align = 'center',
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, 'align' | 'alignOffset' | 'side' | 'sideOffset'>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="shiso:isolate shiso:z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          data-shiso-ui=""
          className={cn(
            'shiso:z-50 shiso:inline-flex shiso:w-fit shiso:max-w-xs shiso:origin-(--transform-origin) shiso:items-center shiso:gap-1.5 shiso:rounded-md shiso:bg-foreground shiso:px-3 shiso:py-1.5 shiso:text-sm shiso:text-background shiso:has-data-[slot=kbd]:pr-1.5 shiso:data-[side=bottom]:slide-in-from-top-2 shiso:data-[side=inline-end]:slide-in-from-left-2 shiso:data-[side=inline-start]:slide-in-from-right-2 shiso:data-[side=left]:slide-in-from-right-2 shiso:data-[side=right]:slide-in-from-left-2 shiso:data-[side=top]:slide-in-from-bottom-2 shiso:**:data-[slot=kbd]:relative shiso:**:data-[slot=kbd]:isolate shiso:**:data-[slot=kbd]:z-50 shiso:**:data-[slot=kbd]:rounded-sm shiso:data-[state=delayed-open]:animate-in shiso:data-[state=delayed-open]:fade-in-0 shiso:data-[state=delayed-open]:zoom-in-95 shiso:data-open:animate-in shiso:data-open:fade-in-0 shiso:data-open:zoom-in-95 shiso:data-closed:animate-out shiso:data-closed:fade-out-0 shiso:data-closed:zoom-out-95',
            className,
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="shiso:z-50 shiso:size-2.5 shiso:translate-y-[calc(-50%-2px)] shiso:rotate-45 shiso:rounded-[2px] shiso:bg-foreground shiso:fill-foreground shiso:data-[side=bottom]:top-1 shiso:data-[side=inline-end]:top-1/2! shiso:data-[side=inline-end]:-left-1 shiso:data-[side=inline-end]:-translate-y-1/2 shiso:data-[side=inline-start]:top-1/2! shiso:data-[side=inline-start]:-right-1 shiso:data-[side=inline-start]:-translate-y-1/2 shiso:data-[side=left]:top-1/2! shiso:data-[side=left]:-right-1 shiso:data-[side=left]:-translate-y-1/2 shiso:data-[side=right]:top-1/2! shiso:data-[side=right]:-left-1 shiso:data-[side=right]:-translate-y-1/2 shiso:data-[side=top]:-bottom-2.5" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
