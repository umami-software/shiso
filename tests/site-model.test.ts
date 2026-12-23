import { describe, expect, it } from 'vitest';
import { resolveContextualOptions, resolveSiteModel } from '@/lib/site-model';
import type { DocsConfig, NormalizedDocsConfig, NormalizedDocsPage } from '@/lib/types';

const docs: NormalizedDocsConfig = {
  tabs: [],
  showTabs: false,
  navigation: {},
  anchors: [],
  pages: [],
  pageBySlug: {},
  pageByLookupSlug: {},
};

describe('site model', () => {
  it('applies code block defaults and merges partial overrides', () => {
    const site = resolveSiteModel({ navigation: { pages: ['index'] } }, docs);
    expect(site.styling.codeBlocks).toEqual({
      lineNumbers: false,
      theme: { light: 'github-light', dark: 'github-dark' },
    });

    const custom = resolveSiteModel(
      {
        navigation: { pages: ['index'] },
        styling: { codeBlocks: { lineNumbers: true, theme: { dark: 'vitesse-dark' } } },
      },
      docs,
    );
    expect(custom.styling.codeBlocks).toEqual({
      lineNumbers: true,
      theme: { light: 'github-light', dark: 'vitesse-dark' },
    });
  });

  it('defaults footer attribution to true without inventing a site name', () => {
    const site = resolveSiteModel({ navigation: { pages: ['index'] } }, docs);

    expect(site.name).toBeUndefined();
    expect(site.footer).toEqual({ socials: [], links: [], attribution: true });
  });

  it('removes an otherwise empty footer when attribution is false', () => {
    const site = resolveSiteModel(
      { navigation: { pages: ['index'] }, footer: { attribution: false } },
      docs,
    );

    expect(site.footer).toBeNull();
  });

  it('applies the shiso.config locale to interface labels', () => {
    const site = resolveSiteModel({ navigation: { pages: ['index'] } }, docs, {
      docsPrefix: '/docs',
      contentDir: 'content/docs',
      locale: 'fr-FR',
    });

    expect(site.locale).toBe('fr-FR');
    expect(site.labels.tableOfContents).toBe('Sur cette page');
    expect(site.labels.noResults).toBe('Aucun résultat');
  });

  it('normalizes generic navbar link configuration', () => {
    const config: DocsConfig = {
      navigation: { pages: ['index'] },
      navbar: {
        links: [{ icon: 'github', ariaLabel: 'GitHub', href: 'https://github.com/example' }],
        primary: { label: 'Start', icon: 'rocket', href: '/start', target: '_self' },
      },
    };
    const site = resolveSiteModel(config, docs);

    expect(site.navbar).toEqual({
      links: [
        {
          href: 'https://github.com/example',
          label: undefined,
          ariaLabel: 'GitHub',
          icon: 'github',
          target: '_blank',
        },
      ],
      primary: {
        href: '/start',
        label: 'Start',
        ariaLabel: undefined,
        icon: 'rocket',
        target: '_self',
      },
    });
  });

  it('keeps footer attribution explicit and supports arbitrary social links', () => {
    const site = resolveSiteModel(
      {
        navigation: { pages: ['index'] },
        footer: {
          socials: [
            { icon: 'music', ariaLabel: 'Music', href: 'https://music.example' },
            { label: 'Status', href: '/status' },
          ],
          attribution: true,
        },
      },
      docs,
    );

    expect(site.footer?.socials.map(link => [link.icon, link.label, link.target])).toEqual([
      ['music', undefined, '_blank'],
      [undefined, 'Status', '_self'],
    ]);
    expect(site.footer?.attribution).toBe(true);
  });

  it('normalizes custom footer attribution with optional href and link targets', () => {
    const external = resolveSiteModel(
      {
        navigation: { pages: ['index'] },
        footer: {
          attribution: {
            label: '  Made by Umami Software  ',
            href: 'https://umami.software',
          },
        },
      },
      docs,
    );
    expect(external.footer?.attribution).toEqual({
      label: 'Made by Umami Software',
      href: 'https://umami.software',
      target: '_blank',
    });

    const internal = resolveSiteModel(
      {
        navigation: { pages: ['index'] },
        footer: {
          attribution: {
            label: 'About us',
            href: '/about',
          },
        },
      },
      docs,
    );
    expect(internal.footer?.attribution).toEqual({
      label: 'About us',
      href: '/about',
      target: '_self',
    });

    const labelOnly = resolveSiteModel(
      {
        navigation: { pages: ['index'] },
        footer: {
          attribution: {
            label: 'Made by Umami Software',
          },
        },
      },
      docs,
    );
    expect(labelOnly.footer?.attribution).toEqual({
      label: 'Made by Umami Software',
    });

    const blankLabel = resolveSiteModel(
      {
        navigation: { pages: ['index'] },
        footer: {
          attribution: {
            label: '   ',
            href: 'https://umami.software',
          },
        },
      },
      docs,
    );
    expect(blankLabel.footer).toBeNull();
  });
});

describe('contextual actions', () => {
  it('preserves a custom icon and link target', () => {
    const page = {
      slug: 'guide',
      fileSlug: 'guide',
      label: 'Guide',
      url: '/docs/guide',
      section: 'Guides',
      tabId: 'docs',
      tabLabel: 'Docs',
      order: 0,
      scopeId: 'default',
      filePath: '/content/docs/guide.mdx',
    } satisfies NormalizedDocsPage;

    expect(
      resolveContextualOptions(
        [
          {
            title: 'Ask support',
            icon: 'life-buoy',
            href: '/support?source=$path',
            target: '_self',
          },
        ],
        page,
      ),
    ).toEqual([
      {
        key: 'Ask support',
        title: 'Ask support',
        description: undefined,
        icon: 'life-buoy',
        action: 'link',
        href: '/support?source=/docs/guide',
        target: '_self',
      },
    ]);
  });
});
