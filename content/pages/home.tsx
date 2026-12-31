import { Link } from '@umami/shiso/components';
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  CloudUpload,
  FileText,
  Languages,
  Search,
  Sparkles,
} from 'lucide-react';
import { CopyButton, DocsPreview } from './components/DocsPreview';
import './home.css';

export const frontmatter = {
  title: 'Shiso — Open-source documentation framework',
  description:
    'Build a searchable documentation site from Markdown and MDX. Generate API references, publish Markdown for AI tools, and host the static site anywhere.',
  search: false,
};

const features = [
  {
    icon: FileText,
    title: 'Write in Markdown',
    text: 'Keep guides beside your code. Add tabs, steps, and diagrams with built-in MDX components.',
    href: '/docs/components',
  },
  {
    icon: Search,
    title: 'Search every section',
    text: 'Take readers straight to the matching section. Search runs in the browser without an API key.',
    href: '/docs/search-and-ai',
  },
  {
    icon: Braces,
    title: 'Generate API docs',
    text: 'Turn an OpenAPI spec into interactive endpoints with request examples in cURL, JavaScript, and Python.',
    href: '/docs/api-reference/list-users',
  },
  {
    icon: Sparkles,
    title: 'Reach AI assistants',
    text: 'Every build publishes Markdown pages, llms.txt, and llms-full.txt so agents can read your docs directly.',
    href: '/docs/search-and-ai#markdown-export',
  },
  {
    icon: Languages,
    title: 'Support every release',
    text: 'Give readers a language and version switcher so they can follow the right guide for their setup.',
    href: '/docs/versions',
  },
  {
    icon: CloudUpload,
    title: 'Host anywhere',
    text: 'Deploy static HTML to GitHub Pages, Vercel, or your own server. You control the files and the domain.',
    href: '/docs/guides/deployment',
  },
];

const migrations = [
  'Mintlify',
  'Docusaurus',
  'Nextra',
  'Fumadocs',
  'VitePress',
  'MkDocs',
  'GitBook',
];

export default function Home() {
  return (
    <div className="home" data-shiso-ui="">
      <section className="home-hero">
        <h1>
          Beautiful docs.
          <br />
          Just add <em>Markdown.</em>
        </h1>
        <p>
          Shiso is an open-source docs framework with built-in search, interactive API references,
          and Markdown for AI agents.
        </p>
        <div className="home-actions">
          <Link className="home-cta" to="/docs/installation">
            Get started <ArrowRight size={17} />
          </Link>
          <CopyButton command text="npm create shiso-app@latest my-docs" />
        </div>
      </section>

      <DocsPreview />

      <section className="home-features">
        <h2>One build, every reader.</h2>
        <div>
          {features.map(({ icon: Icon, title, href, text }) => (
            <Link key={href} to={href} reloadDocument={href.includes('#')}>
              <Icon size={24} strokeWidth={1.7} />
              <h3>
                {title} <ArrowUpRight size={16} />
              </h3>
              <p>{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-migrate">
        <h2>Already have docs?</h2>
        <p>Bring your existing content to Shiso with a step-by-step migration guide.</p>
        <div>
          {migrations.map(name => (
            <Link key={name} to={`/docs/guides/migrations/${name.toLowerCase()}`}>
              {name} <ArrowUpRight size={14} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
