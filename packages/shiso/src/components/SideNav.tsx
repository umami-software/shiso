import { type ReactNode, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Badge as MethodBadge } from '@/components/docs/Badge';
import { resolveIcon } from '@/components/docs/utils';
import { ChevronRight, ExternalLink } from '@/components/icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ScrollArea } from '@/components/ui/scroll-area';
import { flattenNav, isNodeHidden } from '@/lib/docs-config';
import { methodBadgeText, methodColor } from '@/lib/openapi';
import type { DocsTab, NavGroupNode, NavNode } from '@/lib/types';
import { cn } from '@/lib/utils';

const sectionLabelClass =
  'shiso:flex shiso:min-w-0 shiso:items-center shiso:gap-[0.4rem] shiso:pb-2 shiso:pr-1 shiso:font-bold shiso:text-inherit';
const groupLabelClass =
  'shiso:flex shiso:min-w-0 shiso:items-center shiso:gap-[0.4rem] shiso:py-2 shiso:pl-3 shiso:pr-1 shiso:font-medium shiso:text-inherit';
const selectedClass =
  'shiso:border-l-sidebar-primary shiso:font-bold shiso:text-sidebar-primary shiso:hover:text-sidebar-primary';

export interface SideNavProps {
  tabs: DocsTab[];
  navigation: Record<string, NavNode[]>;
  anchors: NavNode[];
  activeTabId: string;
  isSticky?: boolean;
  drilldown?: boolean;
  navigationLabel: string;
  expandLabel: string;
  collapseLabel: string;
}

/** True when the group's root or any descendant page is the current page. */
function containsPage(node: NavGroupNode, pathname: string): boolean {
  if (node.root?.page.url === pathname) {
    return true;
  }

  return flattenNav(node.children).some(page => page.url === pathname);
}

/**
 * Group section. Groups with `collapsible: false` stay open; otherwise,
 * top-level groups start expanded and nested groups start collapsed unless
 * `expanded: true` or the current page is inside.
 *
 * Click behavior follows `interaction.drilldown`:
 * - true: expanding also navigates to the group's root or first page
 * - false: the header only expands/collapses
 * - unset: headers with a root page navigate, others toggle
 */
function CollapsibleGroup({
  node,
  pathname,
  depth,
  drilldown,
  expandLabel,
  collapseLabel,
}: {
  node: NavGroupNode;
  pathname: string;
  depth: number;
  drilldown?: boolean;
  expandLabel: string;
  collapseLabel: string;
}) {
  const navigate = useNavigate();
  const active = containsPage(node, pathname);
  const collapsible = node.collapsible !== false;
  // Top-level sections stay open by default so the sidebar is usable on first load.
  const [expanded, setExpanded] = useState(
    !collapsible || depth === 0 || !!node.expanded || active,
  );
  const isExpanded = !collapsible || expanded;

  useEffect(() => {
    if (!collapsible || active) {
      setExpanded(true);
    }
  }, [active, collapsible]);

  const firstPage = node.root?.page || flattenNav(node.children).find(page => !page.hidden);

  const handleOpenChange = (next: boolean) => {
    setExpanded(next);

    if (next && drilldown === true && firstPage) {
      navigate(firstPage.url);
    }
  };

  const chevron = (
    <ChevronRight className="shiso:size-3.5 shiso:shrink-0 shiso:origin-center shiso:text-muted-foreground shiso:transition-[color,transform] shiso:duration-150 shiso:group-hover/section:text-sidebar-foreground shiso:group-aria-expanded/collapsible-trigger:rotate-90" />
  );

  const isTopLevel = depth === 0;
  const rootSelected = node.root?.page.url === pathname;
  const headerClass = isTopLevel
    ? 'shiso:flex shiso:min-w-0 shiso:items-center shiso:text-sidebar-foreground'
    : cn(
        'shiso:flex shiso:items-center shiso:border-l shiso:border-l-sidebar-border shiso:text-muted-foreground shiso:hover:text-sidebar-foreground',
        { 'shiso:pl-6': depth > 1 },
      );

  const fixedHeader = (
    <div
      className={cn(headerClass, {
        [selectedClass]: rootSelected && !isTopLevel,
        'shiso:text-sidebar-primary': rootSelected && isTopLevel,
      })}
    >
      {node.root ? (
        <Link
          to={node.root.page.url}
          className={cn(isTopLevel ? sectionLabelClass : groupLabelClass, 'shiso:flex-1')}
        >
          {resolveIcon(node.icon)}
          {node.label}
        </Link>
      ) : (
        <span className={cn(isTopLevel ? sectionLabelClass : groupLabelClass, 'shiso:flex-1')}>
          {resolveIcon(node.icon)}
          {node.label}
        </span>
      )}
    </div>
  );

  // Navigating collapsible headers keep a separate chevron button so collapse stays reachable.
  const header = !collapsible ? (
    fixedHeader
  ) : drilldown !== false && node.root ? (
    <div
      className={cn(headerClass, 'shiso:group/section shiso:flex shiso:items-center', {
        [selectedClass]: rootSelected && !isTopLevel,
        'shiso:text-sidebar-primary': rootSelected && isTopLevel,
      })}
    >
      <Link to={node.root.page.url} className={isTopLevel ? sectionLabelClass : groupLabelClass}>
        {resolveIcon(node.icon)}
        {node.label}
      </Link>
      <CollapsibleTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            className="shiso:group/collapsible-trigger shiso:inline-flex shiso:size-6 shiso:items-center shiso:justify-center shiso:rounded-sm shiso:text-muted-foreground shiso:hover:bg-sidebar-accent shiso:hover:text-sidebar-accent-foreground"
            aria-label={`${isExpanded ? collapseLabel : expandLabel} ${node.label}`}
          />
        }
      >
        {chevron}
      </CollapsibleTrigger>
    </div>
  ) : (
    <CollapsibleTrigger
      render={
        <Button
          type="button"
          variant="ghost"
          className={cn(
            headerClass,
            'shiso:group/section shiso:group/collapsible-trigger shiso:flex shiso:h-auto shiso:w-full shiso:items-center shiso:justify-start shiso:gap-[0.4rem] shiso:whitespace-normal shiso:rounded-none shiso:px-0 shiso:py-0 shiso:text-left shiso:hover:bg-transparent shiso:aria-expanded:bg-transparent shiso:dark:hover:bg-transparent',
            {
              'shiso:pb-2 shiso:font-bold shiso:text-sidebar-foreground': isTopLevel,
              'shiso:border-l shiso:border-l-sidebar-border shiso:px-3 shiso:py-2 shiso:font-medium shiso:text-muted-foreground shiso:hover:text-sidebar-foreground':
                !isTopLevel,
            },
          )}
        />
      }
    >
      {resolveIcon(node.icon)}
      {node.label}
      {chevron}
    </CollapsibleTrigger>
  );

  if (!collapsible) {
    return (
      <div className="shiso:flex shiso:flex-col">
        {fixedHeader}
        <div className="shiso:flex shiso:flex-col">
          <NavNodes
            nodes={node.children}
            pathname={pathname}
            depth={depth + 1}
            drilldown={drilldown}
            expandLabel={expandLabel}
            collapseLabel={collapseLabel}
          />
        </div>
      </div>
    );
  }

  return (
    <Collapsible
      open={expanded}
      onOpenChange={handleOpenChange}
      className="shiso:flex shiso:flex-col"
    >
      {header}
      <CollapsibleContent>
        <div className="shiso:flex shiso:flex-col">
          <NavNodes
            nodes={node.children}
            pathname={pathname}
            depth={depth + 1}
            drilldown={drilldown}
            expandLabel={expandLabel}
            collapseLabel={collapseLabel}
          />
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function NavNodes({
  nodes,
  pathname,
  depth,
  drilldown,
  expandLabel,
  collapseLabel,
}: {
  nodes: NavNode[];
  pathname: string;
  depth: number;
  drilldown?: boolean;
  expandLabel: string;
  collapseLabel: string;
}) {
  const rendered: ReactNode[] = [];

  nodes.forEach(node => {
    if (isNodeHidden(node)) {
      return;
    }

    if (node.kind === 'link') {
      rendered.push(
        <a
          key={`link-${node.href}`}
          href={node.href}
          target={node.target}
          rel={node.target === '_blank' ? 'noreferrer' : undefined}
          className={cn(
            'shiso:flex shiso:min-w-0 shiso:items-center shiso:gap-[0.4rem] shiso:border-l shiso:border-l-sidebar-border shiso:px-3 shiso:py-[0.55rem] shiso:text-muted-foreground shiso:hover:text-sidebar-foreground shiso:[overflow-wrap:anywhere]',
            { 'shiso:pl-6': depth > 1 },
          )}
        >
          {resolveIcon(node.icon)}
          {node.label}
          <ExternalLink size={12} className="shiso:ml-auto shiso:opacity-60" />
        </a>,
      );
      return;
    }

    if (node.kind === 'page') {
      const { url, label, icon, tag, method } = node.page;
      const isSelected = url === pathname;

      rendered.push(
        <Link
          key={url}
          to={url}
          className={cn(
            'shiso:flex shiso:min-w-0 shiso:items-center shiso:gap-[0.4rem] shiso:border-l shiso:border-l-sidebar-border shiso:px-3 shiso:py-[0.55rem] shiso:[overflow-wrap:anywhere]',
            {
              'shiso:pl-6': depth > 1,
              [selectedClass]: isSelected,
              'shiso:text-muted-foreground shiso:hover:text-sidebar-foreground': !isSelected,
            },
          )}
        >
          {resolveIcon(icon)}
          {method ? (
            <MethodBadge
              color={methodColor(method)}
              size="xs"
              className="shiso:w-10 shiso:shrink-0 shiso:justify-center shiso:whitespace-nowrap shiso:font-mono"
            >
              {methodBadgeText(method)}
            </MethodBadge>
          ) : null}
          {label}
          {!method && tag ? (
            <Badge
              variant="secondary"
              className="shiso:ml-auto shiso:h-auto shiso:rounded-sm shiso:px-[0.35rem] shiso:py-[0.05rem] shiso:text-[0.7rem] shiso:text-muted-foreground shiso:uppercase"
            >
              {tag}
            </Badge>
          ) : null}
        </Link>,
      );
      return;
    }

    rendered.push(
      <CollapsibleGroup
        key={`group-${node.label}`}
        node={node}
        pathname={pathname}
        depth={depth}
        drilldown={drilldown}
        expandLabel={expandLabel}
        collapseLabel={collapseLabel}
      />,
    );
  });

  return <>{rendered}</>;
}

export function SideNav({
  tabs,
  navigation,
  anchors,
  activeTabId,
  isSticky,
  drilldown,
  navigationLabel,
  expandLabel,
  collapseLabel,
}: SideNavProps) {
  const { pathname } = useLocation();
  const nodes = navigation[activeTabId] || navigation[tabs[0]?.id] || [];

  return (
    <ScrollArea
      className={cn('shiso:w-full shiso:max-w-full', { 'shiso:min-h-0 shiso:grow': isSticky })}
    >
      <nav
        className="shiso:flex shiso:w-full shiso:flex-col shiso:gap-6 shiso:pr-4 shiso:text-sm"
        aria-label={navigationLabel}
      >
        {anchors.length ? (
          <NavNodes
            nodes={anchors}
            pathname={pathname}
            depth={0}
            drilldown={drilldown}
            expandLabel={expandLabel}
            collapseLabel={collapseLabel}
          />
        ) : null}
        <NavNodes
          nodes={nodes}
          pathname={pathname}
          depth={0}
          drilldown={drilldown}
          expandLabel={expandLabel}
          collapseLabel={collapseLabel}
        />
      </nav>
    </ScrollArea>
  );
}
