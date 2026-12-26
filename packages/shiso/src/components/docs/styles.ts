/** Shared Tailwind utility groups for the built-in MDX components. */
export const styles = {
  /* Accordions keep the native shadcn look: no outer box, hairline separators,
     small medium-weight triggers with hover underline. Only margins are added.
     The trigger header is an <h3> and panel text renders as <p>, so the
     .docs-markdown typography margins must be cancelled for those elements. */
  accordion: 'shiso:my-3 shiso:[&_h3:has(>[data-slot=accordion-trigger])]:m-0',
  accordionGroup: 'shiso:my-4 shiso:[&_h3:has(>[data-slot=accordion-trigger])]:m-0',
  accordionItem: '',
  accordionTrigger: 'shiso:text-foreground',
  accordionContent: 'shiso:text-muted-foreground shiso:[&_p]:mt-0 shiso:[&_p:last-child]:mb-0',
  expandableTrigger:
    'shiso:items-center shiso:py-3 shiso:text-sm shiso:font-normal shiso:text-foreground shiso:hover:no-underline',
  /* Indent by chevron width + gap so body text lines up with the title. */
  expandableContent: 'shiso:pl-6',

  callout:
    'shiso:my-4 shiso:flex shiso:items-start shiso:gap-3 shiso:rounded-lg shiso:border shiso:px-3 shiso:py-2.5 shiso:text-sm shiso:leading-6',
  calloutIcon:
    'shiso:flex shiso:h-6 shiso:w-5 shiso:shrink-0 shiso:items-center shiso:justify-center shiso:[&_svg]:block shiso:[&_svg]:size-4',
  calloutBody:
    'shiso:flex shiso:min-w-0 shiso:flex-1 shiso:flex-col shiso:gap-[0.35rem] shiso:[&>:first-child]:mt-0 shiso:[&>:last-child]:mb-0 shiso:[&_:where(p,ul,ol)]:my-[0.35rem] shiso:[&>:where(p,ul,ol):first-child]:mt-0 shiso:[&>:where(p,ul,ol):last-child]:mb-0',
  calloutDescription:
    'shiso:text-sm shiso:text-inherit shiso:leading-6 shiso:[&>:first-child]:mt-0 shiso:[&>:last-child]:mb-0',
  calloutTitle: 'shiso:font-semibold shiso:leading-6',
  note: 'shiso:border-border shiso:bg-muted/50 shiso:text-foreground',
  info: 'shiso:border-blue-300 shiso:bg-blue-50 shiso:text-blue-900 shiso:dark:border-blue-400/40 shiso:dark:bg-blue-400/10 shiso:dark:text-blue-300',
  warning:
    'shiso:border-amber-300 shiso:bg-amber-50 shiso:text-amber-900 shiso:dark:border-amber-400/40 shiso:dark:bg-amber-400/10 shiso:dark:text-amber-300',
  tip: 'shiso:border-green-300 shiso:bg-green-50 shiso:text-green-900 shiso:dark:border-green-400/40 shiso:dark:bg-green-400/10 shiso:dark:text-green-300',
  check:
    'shiso:border-emerald-300 shiso:bg-emerald-50 shiso:text-emerald-900 shiso:dark:border-emerald-400/40 shiso:dark:bg-emerald-400/10 shiso:dark:text-emerald-300',
  danger: 'shiso:border-destructive/40 shiso:bg-destructive/10 shiso:text-destructive',

  card: 'shiso:block shiso:h-full shiso:gap-0 shiso:rounded-lg shiso:border shiso:border-border shiso:p-4 shiso:text-sm shiso:ring-0 shiso:hover:border-primary',
  /* Typed cards bring their own tinted background; plain cards get the surface tint. */
  cardPlain: 'shiso:bg-card',
  cardHorizontal:
    'shiso:[&_[data-slot=card-inner]]:items-center shiso:[&_[data-slot=card-main]]:flex-row shiso:[&_[data-slot=card-main]]:items-center shiso:[&_[data-slot=card-main]]:gap-3 shiso:[&_[data-slot=card-body]]:m-0 shiso:[&_[data-slot=card-header]]:flex-row shiso:[&_[data-slot=card-header]]:items-center shiso:[&_[data-slot=card-header]]:gap-2',
  cardTyped:
    'shiso:[&_[data-slot=card-title]]:text-inherit shiso:[&_[data-slot=card-body]]:text-inherit shiso:[&_[data-slot=card-cta]]:text-inherit shiso:[&_[data-slot=card-arrow]]:text-inherit',
  cardImageLayout: 'shiso:p-0 shiso:[&_[data-slot=card-inner]]:p-6',
  cardImage:
    'shiso:block shiso:aspect-video shiso:w-full shiso:border-border shiso:border-b shiso:object-cover',
  cardInner: 'shiso:flex shiso:items-start shiso:justify-between shiso:gap-3',
  cardMain: 'shiso:flex shiso:min-w-0 shiso:flex-col shiso:gap-2',
  cardHeader: 'shiso:flex shiso:flex-col shiso:items-start shiso:gap-3',
  cardIcon:
    'shiso:inline-flex shiso:shrink-0 shiso:items-center shiso:justify-center shiso:[&_img]:size-6 shiso:[&_svg]:size-6',
  cardTitle: 'shiso:text-sm shiso:font-semibold shiso:text-foreground',
  cardBody: 'shiso:text-muted-foreground shiso:[&>:first-child]:mt-0 shiso:[&>:last-child]:mb-0',
  cardCta:
    'shiso:flex shiso:shrink-0 shiso:items-center shiso:gap-[0.35rem] shiso:text-[0.9rem] shiso:font-medium shiso:text-muted-foreground',
  cardArrow: 'shiso:shrink-0 shiso:text-muted-foreground',

  grid: 'shiso:my-4 shiso:grid shiso:grid-cols-1 shiso:gap-4',
  gridCols1: 'shiso:md:grid-cols-1',
  gridCols2: 'shiso:md:grid-cols-2',
  gridCols3: 'shiso:md:grid-cols-3',
  gridCols4: 'shiso:md:grid-cols-4',
  column: 'shiso:min-w-0 shiso:[&>:first-child]:mt-0 shiso:[&>:last-child]:mb-0',
  icon: 'shiso:inline-block shiso:align-[-0.145em]',

  tabs: 'shiso:my-4 shiso:gap-0',

  frameWrapper: 'shiso:my-4',
  frameHint:
    'shiso:mb-4 shiso:flex shiso:items-start shiso:gap-2 shiso:text-sm shiso:font-medium shiso:leading-5 shiso:text-foreground',
  frameHintIcon:
    'shiso:flex shiso:h-5 shiso:shrink-0 shiso:items-center shiso:text-muted-foreground shiso:[&_svg]:size-4 shiso:[&_svg]:fill-current',
  frame:
    'shiso:relative shiso:m-0 shiso:overflow-hidden shiso:rounded-2xl shiso:border shiso:border-border shiso:bg-muted/25 shiso:p-2',
  frameContent:
    'shiso:relative shiso:flex shiso:flex-col shiso:items-center shiso:justify-center shiso:gap-4 shiso:overflow-hidden shiso:rounded-xl shiso:[&_p]:m-0 shiso:[&_p]:max-w-full shiso:[&_img]:m-0 shiso:[&_img]:h-auto shiso:[&_img]:max-w-full shiso:[&_video]:w-full shiso:[&_[data-slot=zoomable-image]]:m-0',
  frameCaption:
    'shiso:relative shiso:mt-3 shiso:px-4 shiso:pb-1 shiso:text-center shiso:text-sm shiso:leading-5 shiso:text-muted-foreground shiso:[&_p]:m-0 shiso:[&_a]:font-semibold',

  code: 'shiso:rounded-sm shiso:bg-[color-mix(in_srgb,currentColor_4%,transparent)] shiso:px-[0.35rem] shiso:py-[0.1rem] shiso:text-sm shiso:text-foreground shiso:font-mono',
  steps:
    "shiso:relative shiso:my-4 shiso:flex shiso:flex-col shiso:gap-5 shiso:before:absolute shiso:before:top-4 shiso:before:bottom-4 shiso:before:left-4 shiso:before:w-px shiso:before:-translate-x-1/2 shiso:before:bg-border shiso:before:content-['']",
  step: 'shiso:relative shiso:flex shiso:items-start shiso:gap-4',
  stepNumber:
    'shiso:relative shiso:z-[1] shiso:flex shiso:size-8 shiso:shrink-0 shiso:items-center shiso:justify-center shiso:rounded-full shiso:border shiso:border-border shiso:bg-card shiso:text-[0.9rem] shiso:font-semibold shiso:text-foreground',
  stepContent: 'shiso:flex shiso:min-w-0 shiso:grow shiso:flex-col shiso:gap-2',
  stepTitle: 'shiso:text-[1.1rem] shiso:font-semibold shiso:text-foreground',

  tooltipTrigger:
    'shiso:peer shiso:cursor-help shiso:border-0 shiso:border-muted-foreground shiso:border-b shiso:border-dotted shiso:bg-transparent shiso:p-0 shiso:text-inherit shiso:[font:inherit]',

  update:
    'shiso:my-8 shiso:grid shiso:scroll-mt-24 shiso:grid-cols-1 shiso:gap-4 shiso:border-border shiso:border-t shiso:pt-6 shiso:md:grid-cols-[220px_minmax(0,1fr)]',
  updateMeta:
    'shiso:flex shiso:min-w-0 shiso:flex-col shiso:items-start shiso:gap-2 shiso:md:sticky shiso:md:top-24 shiso:md:self-start',
  updateLabel:
    'shiso:w-fit shiso:text-lg shiso:font-semibold shiso:text-foreground shiso:no-underline shiso:hover:text-primary shiso:hover:underline shiso:[&:hover]:decoration-primary',
  updateDescription: 'shiso:text-sm shiso:text-muted-foreground shiso:leading-6',
  updateTags: 'shiso:flex shiso:flex-wrap shiso:gap-1.5',
  updateBody:
    'shiso:min-w-0 shiso:[&>:first-child]:mt-0 shiso:[&>:last-child]:mb-0 shiso:[&_:where(p,ul,ol)]:leading-7',
  changelog: 'shiso:my-4 shiso:flex shiso:flex-col',
  changelogFilters: 'shiso:mb-2 shiso:flex shiso:flex-wrap shiso:items-center shiso:gap-1',
  changelogFilterButton:
    'shiso:cursor-pointer shiso:rounded-md shiso:border-0 shiso:bg-transparent shiso:p-0.5 shiso:outline-none shiso:focus-visible:ring-2 shiso:focus-visible:ring-ring shiso:[&>[data-slot=badge]]:cursor-pointer',
  changelogClear:
    'shiso:ml-1 shiso:cursor-pointer shiso:border-0 shiso:bg-transparent shiso:p-0 shiso:text-xs shiso:font-medium shiso:text-muted-foreground shiso:hover:text-foreground shiso:hover:underline',
  changelogEmpty: 'shiso:my-6 shiso:text-sm shiso:text-muted-foreground',

  mermaid: 'shiso:my-4',
  mermaidTitle: 'shiso:mb-2 shiso:text-sm shiso:font-semibold shiso:text-foreground',
  mermaidViewport:
    'shiso:relative shiso:overflow-auto shiso:rounded-lg shiso:border shiso:border-border shiso:bg-card shiso:p-4 shiso:[&_svg]:mx-auto shiso:[&_svg]:max-w-full shiso:[&_svg]:shrink-0',
  mermaidSvg:
    'shiso:origin-top-left shiso:transition-transform shiso:duration-150 shiso:[&_svg]:h-auto shiso:[&_svg]:max-w-none',
  mermaidFallback:
    'shiso:bg-transparent shiso:p-0 shiso:font-mono shiso:text-xs shiso:text-muted-foreground shiso:whitespace-pre-wrap',
  mermaidError: 'shiso:mt-2 shiso:text-sm shiso:text-destructive',
  mermaidControls:
    'shiso:absolute shiso:flex shiso:items-center shiso:gap-1 shiso:rounded-md shiso:border shiso:border-border shiso:bg-background/90 shiso:p-1 shiso:shadow-sm shiso:[&_button]:flex shiso:[&_button]:size-6 shiso:[&_button]:items-center shiso:[&_button]:justify-center shiso:[&_button]:rounded shiso:[&_button]:text-sm shiso:[&_button]:text-muted-foreground shiso:[&_button:hover]:bg-muted shiso:[&_button:hover]:text-foreground',

  panel:
    'shiso:flex shiso:min-w-0 shiso:flex-col shiso:gap-4 shiso:text-sm shiso:[&>:first-child]:mt-0 shiso:[&>:last-child]:mb-0',
  panelInline: 'shiso:my-4 shiso:lg:hidden',

  tile: 'shiso:block shiso:h-full shiso:overflow-hidden shiso:rounded-lg shiso:border shiso:border-border shiso:bg-card shiso:hover:border-primary',
  tilePreview:
    'shiso:flex shiso:h-36 shiso:items-center shiso:justify-center shiso:gap-2 shiso:overflow-hidden shiso:border-border shiso:border-b shiso:bg-muted/40 shiso:bg-[radial-gradient(circle_at_1px_1px,var(--shiso-border)_1px,transparent_0)] shiso:bg-[size:16px_16px] shiso:p-4 shiso:[&_img]:max-h-full shiso:[&_img]:w-auto shiso:[&_img]:max-w-full shiso:[&_img]:object-contain',
  tileBody: 'shiso:flex shiso:flex-col shiso:gap-1 shiso:p-4',
  tileTitle: 'shiso:text-sm shiso:font-semibold shiso:text-foreground',
  tileDescription: 'shiso:text-sm shiso:text-muted-foreground shiso:leading-6',

  tree: 'not-prose shiso:my-4 shiso:overflow-hidden shiso:rounded-lg shiso:border shiso:border-border shiso:bg-card shiso:text-sm',
  treeList: 'shiso:flex shiso:flex-col shiso:gap-0.5 shiso:p-3',
  treeGroup:
    'shiso:my-0 shiso:ml-[15px] shiso:flex shiso:list-none shiso:flex-col shiso:gap-px shiso:border-border shiso:border-l shiso:pl-1',
  treeItem: 'shiso:my-0 shiso:min-w-0 shiso:list-none shiso:p-0 shiso:[&::marker]:content-none',
  treeRow:
    'shiso:flex shiso:w-full shiso:min-w-0 shiso:items-center shiso:gap-1.5 shiso:rounded-md shiso:px-2 shiso:py-1 shiso:text-left shiso:text-foreground shiso:hover:bg-muted shiso:[&:focus-visible]:bg-muted shiso:[&:focus-visible]:ring-2 shiso:[&:focus-visible]:ring-ring shiso:[&:focus-visible]:outline-none',
  treeChevron:
    'shiso:shrink-0 shiso:text-muted-foreground shiso:transition-transform shiso:[&[data-open]]:rotate-90',
  treeIcon: 'shiso:shrink-0 shiso:text-muted-foreground',
  treeName: 'shiso:min-w-0 shiso:flex-1 shiso:truncate shiso:font-mono shiso:text-[0.85rem]',
  treeHighlight: 'shiso:bg-primary/10 shiso:text-primary shiso:[&_svg]:text-primary',
} as const;
