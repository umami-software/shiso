import type { ImgHTMLAttributes } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useLabels } from '@/lib/label-context';
import { cn } from '@/lib/utils';

export interface ZoomableImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  noZoom?: boolean;
}

export function ZoomableImage({
  noZoom = false,
  className,
  alt,
  src,
  ...props
}: ZoomableImageProps) {
  const labels = useLabels();
  const image = (
    <img
      {...props}
      src={src}
      alt={alt}
      className={cn(
        'shiso:block shiso:h-auto shiso:max-w-full shiso:rounded-lg',
        noZoom && 'shiso:my-6',
        className,
      )}
    />
  );

  if (noZoom || !src) {
    return image;
  }

  const label = alt ? labels.viewNamedImage.replace('{alt}', () => alt) : labels.viewImage;

  return (
    <Dialog>
      <DialogTrigger
        render={
          <button
            type="button"
            data-slot="zoomable-image"
            className="shiso:my-6 shiso:block shiso:w-fit shiso:max-w-full shiso:cursor-zoom-in shiso:rounded-lg shiso:border-0 shiso:bg-transparent shiso:p-0 shiso:text-left shiso:outline-none shiso:focus-visible:ring-3 shiso:focus-visible:ring-ring/50"
            aria-label={label}
          />
        }
      >
        {image}
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        overlayClassName="shiso:bg-black/80 shiso:supports-backdrop-filter:backdrop-blur-sm"
        className="shiso:flex shiso:max-h-[calc(100vh-2rem)] shiso:w-auto shiso:max-w-[calc(100vw-2rem)] shiso:items-center shiso:justify-center shiso:bg-transparent shiso:p-0 shiso:ring-0 shiso:shadow-none shiso:sm:max-w-[calc(100vw-2rem)]"
      >
        <DialogTitle className="shiso:sr-only">{alt || labels.fullSizeImage}</DialogTitle>
        <img
          src={src}
          srcSet={props.srcSet}
          sizes={props.sizes}
          alt={alt || ''}
          className="shiso:max-h-[calc(100vh-2rem)] shiso:max-w-[calc(100vw-2rem)] shiso:object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}
