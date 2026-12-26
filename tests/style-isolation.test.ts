import fs from 'node:fs/promises';
import path from 'node:path';
import { compile } from 'tailwindcss';
import { describe, expect, it } from 'vitest';
import type { DocsConfig } from '@/lib/types';
import { cn } from '@/lib/utils';
import { buildThemeCss } from '../packages/shiso/vite.config.ts';

const repoRoot = path.resolve(import.meta.dirname, '..');
const stylesDir = path.join(repoRoot, 'packages/shiso/src/styles');
const twDir = path.join(repoRoot, 'node_modules/tailwindcss');
const animDir = path.join(repoRoot, 'node_modules/tw-animate-css');

describe('cn with shiso prefix', () => {
  it('merges conflicting shiso-prefixed utilities', () => {
    expect(
      cn('shiso:h-9 shiso:px-2.5 shiso:text-sm', 'shiso:h-11 shiso:px-6 shiso:text-base'),
    ).toBe('shiso:h-11 shiso:px-6 shiso:text-base');
    expect(cn('shiso:bg-popover shiso:p-4', 'shiso:bg-background shiso:p-0')).toBe(
      'shiso:bg-background shiso:p-0',
    );
    expect(cn('shiso:font-sans', 'shiso:font-heading')).toBe('shiso:font-heading');
    expect(cn('shiso:font-heading', 'shiso:font-bold')).toBe('shiso:font-heading shiso:font-bold');
    expect(
      cn(
        'shiso:data-[side=left]:w-3/4 shiso:data-[side=left]:sm:max-w-sm',
        'shiso:data-[side=left]:w-80 shiso:data-[side=left]:max-w-full',
      ),
    ).toBe(
      'shiso:data-[side=left]:sm:max-w-sm shiso:data-[side=left]:w-80 shiso:data-[side=left]:max-w-full',
    );
  });

  it('preserves user-supplied unprefixed className values intact', () => {
    expect(cn('shiso:h-9 shiso:px-2.5 shiso:text-sm', 'h-11 px-6 text-base custom-btn')).toBe(
      'shiso:h-9 shiso:px-2.5 shiso:text-sm h-11 px-6 text-base custom-btn',
    );
  });
});

describe('buildThemeCss', () => {
  it('emits namespaced --shiso-* variables with mode-scoped selectors', () => {
    const css = buildThemeCss({
      colors: { primary: '#2563eb', light: '#60a5fa' },
      fonts: {
        body: { family: 'IBM Plex Sans', weight: 500 },
        heading: { family: 'Playfair Display', weight: 700 },
      },
      background: {
        color: { light: '#f8fafc', dark: '#0f172a' },
      },
    } as DocsConfig);

    expect(css).toContain(
      ":root{--shiso-font-sans:'IBM Plex Sans',system-ui,-apple-system,'Segoe UI',sans-serif;--shiso-font-body-weight:500;--shiso-font-heading:'Playfair Display',system-ui,-apple-system,'Segoe UI',sans-serif;--shiso-font-heading-weight:700;}",
    );
    expect(css).toContain(
      ':root:where(:not([data-theme="dark"])){--shiso-primary:#2563eb;--shiso-ring:#2563eb;--shiso-sidebar-primary:#2563eb;--shiso-background:#f8fafc;}',
    );
    expect(css).toContain(
      '[data-theme="dark"]{--shiso-primary:#60a5fa;--shiso-ring:#60a5fa;--shiso-sidebar-primary:#60a5fa;--shiso-background:#0f172a;}',
    );
    expect(css).not.toContain('--primary:');
    expect(css).not.toContain('--background:');
    expect(css).not.toContain('--font-sans:');
    expect(css).not.toContain('--sidebar-ring:');
  });

  it('keeps light-only background overrides out of dark mode', () => {
    const css = buildThemeCss({
      background: {
        color: { light: '#f8fafc' },
        image: { light: '/light-bg.png' },
      },
    } as DocsConfig);

    expect(css).toContain(':root:where(:not([data-theme="dark"])){--shiso-background:#f8fafc;}');
    expect(css).toContain(
      ':root:where(:not([data-theme="dark"])) body{background-image:url(/light-bg.png);',
    );
    expect(css).not.toContain('[data-theme="dark"]{');
  });
});

describe('emitted Shiso stylesheet isolation', () => {
  it('emits only shiso-prefixed utilities and namespaced theme variables without global preflight', async () => {
    const globalCss = await fs.readFile(path.join(stylesDir, 'global.css'), 'utf8');
    const compiler = await compile(globalCss, {
      base: stylesDir,
      loadStylesheet: async (id, base) => {
        if (id.startsWith('tailwindcss/')) {
          const file = id.slice('tailwindcss/'.length);
          const resolved = path.join(twDir, file);
          return { path: resolved, base: twDir, content: await fs.readFile(resolved, 'utf8') };
        }
        if (id === 'tw-animate-css/prefix') {
          const resolved = path.join(animDir, 'dist/tw-animate-prefix.css');
          return { path: resolved, base: animDir, content: await fs.readFile(resolved, 'utf8') };
        }
        const resolved = path.resolve(base, id);
        return {
          path: resolved,
          base: path.dirname(resolved),
          content: await fs.readFile(resolved, 'utf8'),
        };
      },
    });

    const output = compiler.build([
      'shiso:hidden',
      'shiso:lg:flex',
      'shiso:dark:block',
      'shiso:dark:hidden',
      'shiso:border-transparent',
      'shiso:border-b-primary',
      'shiso:bg-card',
      'shiso:hover:text-sidebar-foreground',
      'shiso:hover:bg-sidebar-accent',
      'shiso:hover:text-sidebar-accent-foreground',
      'shiso:data-open:animate-in',
      'shiso:data-open:animate-accordion-down',
      'shiso:font-mono',
      'shiso:font-heading',
      // Unprefixed candidates from a host app must be completely ignored.
      'hidden',
      'flex',
      'border-transparent',
      'dark:block',
      'bg-card',
    ]);

    // Prefixed utilities are emitted
    expect(output).toContain('.shiso\\:hidden');
    expect(output).toContain('.shiso\\:lg\\:flex');
    expect(output).toContain('.shiso\\:dark\\:block');
    expect(output).toContain('.shiso\\:border-b-primary');

    // Unprefixed utility classes are NOT emitted
    expect(output).not.toMatch(/^\s*\.hidden\s*\{/m);
    expect(output).not.toMatch(/^\s*\.flex\s*\{/m);
    expect(output).not.toMatch(/^\s*\.border-transparent\s*\{/m);
    expect(output).not.toMatch(/^\s*\.dark\\:block\b/m);
    expect(output).not.toMatch(/^\s*\.bg-card\s*\{/m);

    // Unprefixed theme variables are NOT emitted
    expect(output).not.toMatch(
      /--(?:primary|background|foreground|card|border|font-sans|font-mono|sidebar-accent-foreground|spacing):/,
    );

    // Namespaced theme variables & third-party contracts ARE present
    expect(output).toContain('--shiso-font-sans:');
    expect(output).toContain('--shiso-font-mono:');
    expect(output).toContain('--shiso-primary:');
    expect(output).toContain('--shiso-sidebar-foreground:');
    expect(output).toContain('--shiki-light');
    expect(output).toContain('--shiki-dark');
    expect(output).toContain('--accordion-panel-height');
    expect(output).toContain('@keyframes shiso-accordion-down');
    expect(output).toContain('@keyframes shiso-enter');

    // No global universal Preflight reset
    expect(output).not.toMatch(/^\s*\*,\s*::after,\s*::before/m);

    // Shiso nests its own layers inside `shiso` without declaring top-level
    // `components` or `utilities`, so host libraries preserve their layer order.
    expect(output).toContain('@layer theme, base, shiso;');
    expect(output).toContain('@layer shiso.theme');
    expect(output).toContain('@layer shiso.utilities');
    expect(output).not.toMatch(/^@layer theme, base, components, utilities;/m);
  });
});
