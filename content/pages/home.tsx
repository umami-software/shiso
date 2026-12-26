import { Button } from '@umami/shiso/components';
import { BlueprintBackground } from './components/BlueprintBackground';

export const frontmatter = {
  title: 'Shiso — open-source docs framework',
  description: 'Build beautiful documentation sites with Vite, React, and MDX.',
  search: false,
};

export default function Home() {
  return (
    <div className="bp-hero">
      <BlueprintBackground />

      <div className="shiso:mx-auto shiso:max-w-3xl shiso:pt-32 shiso:text-center">
        <h1 className="shiso:m-0 shiso:text-5xl shiso:font-bold shiso:tracking-tight shiso:text-balance shiso:sm:text-6xl shiso:md:text-7xl">
          Documentation made easy
        </h1>

        <p className="shiso:my-12 shiso:text-lg shiso:text-muted-foreground shiso:text-balance shiso:sm:text-xl">
          Write in Markdown or MDX, configure everything in one file, and publish a fast, searchable
          documentation site anywhere.
        </p>

        <div className="shiso:flex shiso:justify-center">
          <Button
            href="/docs"
            size="lg"
            icon="rocket"
            className="shiso:h-11 shiso:px-6 shiso:text-base"
          >
            Get started
          </Button>
        </div>
      </div>
    </div>
  );
}
