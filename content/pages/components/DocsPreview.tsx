import { Link } from '@umami/shiso/components';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronsDownUp,
  CloudUpload,
  CodeXml,
  Copy,
  Eye,
  MessageSquareText,
  Rocket,
  Settings,
  SquareTerminal,
} from 'lucide-react';
import { type ComponentType, useEffect, useRef, useState } from 'react';

// Show the same files as rendered Shiso pages and as copyable MDX.
const examples = import.meta.glob<ComponentType>('../examples/*.mdx', {
  eager: true,
  import: 'default',
});
const sources = import.meta.glob<string>('../examples/*.mdx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const pages = [
  {
    group: 'Getting started',
    title: 'Quickstart',
    icon: Rocket,
    file: 'quickstart',
    doc: 'installation',
  },
  {
    group: 'Getting started',
    title: 'Configuration',
    icon: Settings,
    file: 'configuration',
    doc: 'configuration',
  },
  {
    group: 'Getting started',
    title: 'Deployment',
    icon: CloudUpload,
    file: 'deployment',
    doc: 'guides/deployment',
  },
  {
    group: 'Components',
    title: 'Callouts',
    icon: MessageSquareText,
    file: 'callouts',
    doc: 'components/callout',
  },
  {
    group: 'Components',
    title: 'Code groups',
    icon: SquareTerminal,
    file: 'code-groups',
    doc: 'components/code-group',
  },
  {
    group: 'Components',
    title: 'Accordions',
    icon: ChevronsDownUp,
    file: 'accordions',
    doc: 'components/accordion',
  },
];

const accents = ['Green', 'Blue', 'Purple', 'Rose', 'Orange'];

export function CopyButton({ text, command = false }: { text: string; command?: boolean }) {
  const [status, setStatus] = useState('');
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
    } catch {
      setStatus('Copy failed');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(''), 2000);
  }

  return (
    <button
      type="button"
      className={command ? 'home-command' : 'demo-copy'}
      onClick={copy}
      aria-label={command ? `Copy command: ${text}` : 'Copy page as MDX'}
    >
      {command && (
        <code>
          <span aria-hidden="true">$ </span>
          {text}
        </code>
      )}
      {status === 'Copied' ? <Check size={16} /> : <Copy size={16} />}
      <span role="status">{status || (!command && 'Copy page')}</span>
    </button>
  );
}

export function DocsPreview() {
  const [page, setPage] = useState(pages[0]);
  const [accent, setAccent] = useState(accents[0]);
  const [source, setSource] = useState(false);
  const path = `../examples/${page.file}.mdx`;
  const Content = examples[path];
  const mdx = sources[path].trim();
  const docsLink = (
    <Link to={`/docs/${page.doc}`}>
      Open docs <ArrowUpRight size={15} />
    </Link>
  );

  return (
    <section className="demo" data-accent={accent} aria-label="Interactive Shiso example">
      <div className="demo-toolbar">
        <div className="demo-switch">
          <button type="button" aria-pressed={!source} onClick={() => setSource(false)}>
            <Eye size={16} /> Preview
          </button>
          <button type="button" aria-pressed={source} onClick={() => setSource(true)}>
            <CodeXml size={16} /> MDX
          </button>
        </div>
        <div className="demo-palette">
          {accents.map(color => (
            <button
              type="button"
              key={color}
              data-accent={color}
              aria-pressed={color === accent}
              aria-label={`${color} accent`}
              title={`${color} accent`}
              onClick={() => setAccent(color)}
            >
              {color === accent && <Check size={13} strokeWidth={3} />}
            </button>
          ))}
        </div>
        {docsLink}
      </div>
      <div className="demo-body">
        <nav aria-label="Example pages">
          {pages.map((item, index) => (
            <div key={item.file}>
              {pages[index - 1]?.group !== item.group && <h3>{item.group}</h3>}
              <button type="button" aria-pressed={page === item} onClick={() => setPage(item)}>
                <item.icon size={16} /> {item.title}
              </button>
            </div>
          ))}
        </nav>
        <article>
          <div className="demo-heading">
            <h2>{page.title}</h2>
            <div className="demo-mobile">
              <select
                aria-label="Example page"
                value={page.file}
                onChange={event => setPage(pages[event.target.selectedIndex])}
              >
                {pages.map(item => (
                  <option key={item.file} value={item.file}>
                    {item.title}
                  </option>
                ))}
              </select>
              <ChevronDown size={18} />
            </div>
            <CopyButton key={page.file} text={mdx} />
          </div>
          {source ? (
            <pre className="demo-source">
              <code>{mdx}</code>
            </pre>
          ) : (
            <div className="docs-markdown">
              <Content />
            </div>
          )}
          {docsLink}
        </article>
      </div>
    </section>
  );
}
