import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Footer } from '@/components/Footer';

describe('Footer', () => {
  it('renders the default Shiso attribution when attribution is true', () => {
    const html = renderToStaticMarkup(
      <Footer footer={{ socials: [], links: [], attribution: true }} />,
    );

    expect(html).toContain('href="https://shiso.umami.is?ref=docs-footer"');
    expect(html).toContain('Powered by <span class="shiso:font-bold">shiso</span>');
  });

  it('renders a custom linked attribution', () => {
    const html = renderToStaticMarkup(
      <Footer
        footer={{
          socials: [],
          links: [],
          attribution: {
            label: 'Made by Umami Software',
            href: 'https://umami.software',
            target: '_blank',
          },
        }}
      />,
    );

    expect(html).toContain(
      '<a href="https://umami.software" target="_blank" rel="noreferrer" class="shiso:text-sm shiso:hover:text-foreground">Made by Umami Software</a>',
    );
    expect(html).not.toContain('Powered by');
  });

  it('renders a custom plain text attribution without href', () => {
    const html = renderToStaticMarkup(
      <Footer
        footer={{
          socials: [],
          links: [],
          attribution: {
            label: 'Made by Umami Software',
          },
        }}
      />,
    );

    expect(html).toContain('<span class="shiso:text-sm">Made by Umami Software</span>');
    expect(html).not.toContain('<a ');
  });

  it('hides attribution when false while keeping social links', () => {
    const html = renderToStaticMarkup(
      <Footer
        footer={{
          socials: [
            { href: 'https://github.com/umami-software/shiso', label: 'GitHub', target: '_blank' },
          ],
          links: [],
          attribution: false,
        }}
      />,
    );

    expect(html).not.toContain('Powered by');
    expect(html).toContain('href="https://github.com/umami-software/shiso"');
  });
});
