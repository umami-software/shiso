import { CodeBlock } from '@/components/CodeBlock';
import { Expandable } from '@/components/docs/Expandable';
import { PropertiesTable } from '@/components/docs/PropertiesTable';
import { useLabels } from '@/lib/label-context';
import { getSchemaSections } from '@/lib/openapi';
import type { ReferenceSection, SchemaNode, SchemaPage, ThemeLabels } from '@/lib/types';

function FieldChildren({ node }: { node: SchemaNode }) {
  const labels = useLabels();
  return (
    <>
      {node.description}
      {node.enum && node.enum.length > 0 && (
        <div className="shiso:mt-1">
          {labels.fieldOptions}{' '}
          {node.enum.map((value, index) => (
            <span key={value}>
              {index > 0 && ', '}
              <code>{value}</code>
            </span>
          ))}
        </div>
      )}
    </>
  );
}

function SchemaTable({ nodes, labels }: { nodes: SchemaNode[]; labels: ThemeLabels }) {
  return (
    <PropertiesTable>
      {nodes.map(node => (
        <PropertiesTable.Row
          key={node.name || node.type}
          name={node.name || node.type}
          type={node.type}
          required={node.required}
          deprecated={node.deprecated}
          default={node.default}
          details={
            node.children?.length ? (
              <Expandable
                title={
                  node.type === 'oneOf' || node.type === 'anyOf'
                    ? labels.allowedTypes
                    : labels.properties
                }
              >
                <SchemaTable nodes={node.children} labels={labels} />
              </Expandable>
            ) : undefined
          }
        >
          <FieldChildren node={node} />
        </PropertiesTable.Row>
      ))}
    </PropertiesTable>
  );
}

export interface OpenApiSchemaProps {
  page: SchemaPage;
  sections?: ReferenceSection[];
}

/** The generated reference for one named component schema. */
export function OpenApiSchema({ page, sections: preparedSections }: OpenApiSchemaProps) {
  const labels = useLabels();
  const sections = new Map(
    (preparedSections ?? getSchemaSections(page, labels)).map(section => [section.kind, section]),
  );
  const properties = sections.get('properties');
  const example = sections.get('example');

  return (
    <div className="docs-markdown">
      {properties && (
        <section>
          <h2 id={properties.id}>{properties.name}</h2>
          <SchemaTable nodes={page.schema.children ?? []} labels={labels} />
        </section>
      )}
      {example && page.example && (
        <section>
          <h2 id={example.id}>{example.name}</h2>
          <CodeBlock data-language="json" data-title={page.name}>
            {page.exampleHtml ? (
              <code
                className="language-json"
                // biome-ignore lint/security/noDangerouslySetInnerHtml: build-time generated markup from the project's own OpenAPI spec.
                dangerouslySetInnerHTML={{ __html: page.exampleHtml }}
              />
            ) : (
              <code className="language-json">{page.example}</code>
            )}
          </CodeBlock>
        </section>
      )}
    </div>
  );
}
