import type { ReactNode } from 'react';
import { Badge as BadgePrimitive } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { resolveIcon } from './utils';

export type BadgeColor =
  | 'gray'
  | 'blue'
  | 'green'
  | 'yellow'
  | 'orange'
  | 'red'
  | 'purple'
  | 'white'
  | 'surface'
  | 'white-destructive'
  | 'surface-destructive';

export type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';
export type BadgeShape = 'rounded' | 'pill';

export interface BadgeProps {
  color?: BadgeColor;
  size?: BadgeSize;
  shape?: BadgeShape;
  icon?: ReactNode;
  stroke?: boolean;
  disabled?: boolean;
  className?: string;
  /** @deprecated Use `color` instead. */
  tone?: 'muted' | 'primary';
  children?: ReactNode;
}

const colorClasses: Record<BadgeColor | 'primary', { filled: string; stroke: string }> = {
  gray: {
    filled: 'shiso:border-transparent shiso:bg-muted shiso:text-muted-foreground',
    stroke: 'shiso:border-border shiso:bg-transparent shiso:text-muted-foreground',
  },
  blue: {
    filled:
      'shiso:border-transparent shiso:bg-blue-100 shiso:text-blue-800 shiso:dark:bg-blue-400/15 shiso:dark:text-blue-300',
    stroke:
      'shiso:border-blue-300 shiso:bg-transparent shiso:text-blue-700 shiso:dark:border-blue-400/50 shiso:dark:text-blue-300',
  },
  green: {
    filled:
      'shiso:border-transparent shiso:bg-green-100 shiso:text-green-800 shiso:dark:bg-green-400/15 shiso:dark:text-green-300',
    stroke:
      'shiso:border-green-300 shiso:bg-transparent shiso:text-green-700 shiso:dark:border-green-400/50 shiso:dark:text-green-300',
  },
  yellow: {
    filled:
      'shiso:border-transparent shiso:bg-yellow-100 shiso:text-yellow-800 shiso:dark:bg-yellow-400/15 shiso:dark:text-yellow-300',
    stroke:
      'shiso:border-yellow-300 shiso:bg-transparent shiso:text-yellow-700 shiso:dark:border-yellow-400/50 shiso:dark:text-yellow-300',
  },
  orange: {
    filled:
      'shiso:border-transparent shiso:bg-orange-100 shiso:text-orange-800 shiso:dark:bg-orange-400/15 shiso:dark:text-orange-300',
    stroke:
      'shiso:border-orange-300 shiso:bg-transparent shiso:text-orange-700 shiso:dark:border-orange-400/50 shiso:dark:text-orange-300',
  },
  red: {
    filled:
      'shiso:border-transparent shiso:bg-red-100 shiso:text-red-800 shiso:dark:bg-red-400/15 shiso:dark:text-red-300',
    stroke:
      'shiso:border-red-300 shiso:bg-transparent shiso:text-red-700 shiso:dark:border-red-400/50 shiso:dark:text-red-300',
  },
  purple: {
    filled:
      'shiso:border-transparent shiso:bg-purple-100 shiso:text-purple-800 shiso:dark:bg-purple-400/15 shiso:dark:text-purple-300',
    stroke:
      'shiso:border-purple-300 shiso:bg-transparent shiso:text-purple-700 shiso:dark:border-purple-400/50 shiso:dark:text-purple-300',
  },
  white: {
    filled: 'shiso:border-border shiso:bg-white shiso:text-zinc-900',
    stroke: 'shiso:border-white shiso:bg-transparent shiso:text-foreground shiso:dark:text-white',
  },
  surface: {
    filled: 'shiso:border-border shiso:bg-background shiso:text-foreground',
    stroke: 'shiso:border-border shiso:bg-transparent shiso:text-foreground',
  },
  'white-destructive': {
    filled: 'shiso:border-border shiso:bg-white shiso:text-destructive',
    stroke: 'shiso:border-white shiso:bg-transparent shiso:text-destructive',
  },
  'surface-destructive': {
    filled: 'shiso:border-destructive/30 shiso:bg-background shiso:text-destructive',
    stroke: 'shiso:border-destructive/50 shiso:bg-transparent shiso:text-destructive',
  },
  primary: {
    filled: 'shiso:border-transparent shiso:bg-primary/10 shiso:text-primary',
    stroke: 'shiso:border-primary/50 shiso:bg-transparent shiso:text-primary',
  },
};

const sizeClasses: Record<BadgeSize, string> = {
  xs: 'shiso:gap-1 shiso:px-1.5 shiso:py-0 shiso:text-[0.625rem] shiso:leading-4',
  sm: 'shiso:gap-1 shiso:px-2 shiso:py-0.5 shiso:text-xs shiso:leading-4',
  md: 'shiso:gap-1.5 shiso:px-2.5 shiso:py-0.5 shiso:text-sm shiso:leading-5',
  lg: 'shiso:gap-1.5 shiso:px-3 shiso:py-1 shiso:text-base shiso:leading-5',
};

const iconSizes: Record<BadgeSize, number> = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
};

function isImageSource(value: string): boolean {
  return (
    /^(?:https?:|data:image\/|\/|\.\.?\/)/i.test(value) ||
    /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#].*)?$/i.test(value)
  );
}

function BadgeIcon({ icon, size }: { icon: ReactNode; size: number }) {
  const content =
    typeof icon === 'string' && isImageSource(icon) ? (
      <img src={icon} alt="" width={size} height={size} />
    ) : (
      resolveIcon(icon, size)
    );

  if (!content) {
    return null;
  }

  return (
    <span
      className="shiso:inline-flex shiso:shrink-0 shiso:items-center shiso:justify-center shiso:[&>img]:size-full shiso:[&>svg]:size-full"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {content}
    </span>
  );
}

export function Badge({
  color,
  size = 'md',
  shape = 'rounded',
  icon,
  stroke = false,
  disabled = false,
  className,
  tone,
  children,
}: BadgeProps) {
  const resolvedColor = color || (tone === 'primary' ? 'primary' : 'gray');
  const palette = colorClasses[resolvedColor];

  return (
    <BadgePrimitive
      variant="secondary"
      className={cn(
        'shiso:h-auto shiso:justify-start shiso:overflow-visible shiso:whitespace-normal shiso:border shiso:align-middle shiso:transition-none',
        sizeClasses[size],
        stroke ? palette.stroke : palette.filled,
        shape === 'pill' ? 'shiso:rounded-full' : 'shiso:rounded-md',
        disabled && 'shiso:cursor-not-allowed shiso:opacity-50',
        className,
      )}
      aria-disabled={disabled || undefined}
      data-disabled={disabled ? '' : undefined}
    >
      {icon ? <BadgeIcon icon={icon} size={iconSizes[size]} /> : null}
      {children}
    </BadgePrimitive>
  );
}
