// Writes the two importable n8n templates from the same builder the site uses.
import { writeFile } from 'node:fs/promises';
import { ENGINES, n8nWorkflow } from '../src/domain/requests.js';

export const TEMPLATES = [
  { file: 'workflows/n8n-b2b-enrichment.json', engine: 'b2b', persona: 'dev_ai_tools' },
  { file: 'workflows/n8n-shopify-audit.json', engine: 'shopify', persona: 'cro_agency' },
];

export function renderTemplate({ engine, persona }) {
  return `${JSON.stringify(n8nWorkflow({ engine, persona, domains: ENGINES[engine].examples }), null, 2)}\n`;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  for (const template of TEMPLATES) {
    await writeFile(new URL(`../${template.file}`, import.meta.url), renderTemplate(template));
  }
}
