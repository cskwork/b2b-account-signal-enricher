// Request builder: cleans a pasted list and writes the code that enriches it.

import { parseDomainList, toBatches } from '../domain/domains.js';
import { ENGINES, FORMATS } from '../domain/requests.js';
import { PERSONAS } from '../domain/scoring.js';
import { downloadText } from '../io/files.js';
import { byId, h, press, setupTabs } from './dom.js';
import { onLanguageChange, t } from './language.js';
import { copyWithFeedback } from './shell.js';

const NOTES = {
  curl: 'noteCurl', node: 'noteNode', python: 'notePython', n8n: 'noteN8n', clay: 'noteClay', mcp: 'noteMcp', chain: 'noteChain',
};

export function setupBuilder({ onListChange }) {
  const state = { engine: 'b2b', persona: { b2b: PERSONAS.b2b[0], shopify: PERSONAS.shopify[0] }, format: 'curl' };
  const listInput = byId('list-input');
  const personaSelect = byId('builder-persona');
  const engineButtons = [...document.querySelectorAll('.builder-engine-btn')];
  const tabs = [...document.querySelectorAll('.snippet-tabs [role="tab"]')];

  function currentCode() {
    const { domains } = parseDomainList(listInput.value);
    return FORMATS[state.format].build({
      engine: state.engine,
      persona: state.persona[state.engine],
      domains: domains.length > 0 ? domains : ENGINES[state.engine].examples,
    });
  }

  function summaryLines() {
    const { domains, duplicates, rejected, overLimit } = parseDomainList(listInput.value);
    const lines = domains.length > 0
      ? [t('listSummary', { count: domains.length, batches: toBatches(domains).length })]
      : [t('listExample', { count: ENGINES[state.engine].examples.length })];
    if (duplicates > 0) lines.push(t('listDuplicates', { count: duplicates }));
    if (rejected.length > 0) {
      const examples = rejected.slice(0, 3).map((entry) => entry.slice(0, 40)).join(', ');
      lines.push(t('listRejected', { count: rejected.length, examples: rejected.length > 3 ? `${examples}...` : examples }));
    }
    if (overLimit > 0) lines.push(t('listOverLimit', { count: overLimit }));
    return lines;
  }

  function render() {
    press(engineButtons, engineButtons.find((button) => button.dataset.engine === state.engine));
    personaSelect.replaceChildren(...PERSONAS[state.engine].map((id) => h('option', { value: id }, t(id))));
    personaSelect.value = state.persona[state.engine];
    byId('list-summary').replaceChildren(...summaryLines().map((line) => h('li', {}, line)));
    byId('snippet-code').textContent = currentCode();
    byId('snippet-file').textContent = FORMATS[state.format].file;
    byId('snippet-note').textContent = t(NOTES[state.format]);
  }

  listInput.addEventListener('input', () => {
    render();
    const { domains } = parseDomainList(listInput.value);
    if (domains.length > 0) onListChange(domains.length);
  });
  for (const button of engineButtons) {
    button.addEventListener('click', () => {
      state.engine = button.dataset.engine;
      render();
    });
  }
  personaSelect.addEventListener('change', () => {
    state.persona[state.engine] = personaSelect.value;
    render();
  });
  setupTabs(tabs, (tab) => {
    state.format = tab.dataset.snippet;
    byId('snippet-panel').setAttribute('aria-labelledby', tab.id);
    render();
  });
  byId('copy-snippet-btn').addEventListener('click', (event) => copyWithFeedback(event.currentTarget, currentCode(), 'copyCode'));
  byId('download-snippet-btn').addEventListener('click', () => downloadText(FORMATS[state.format].file, `${currentCode()}\n`));
  onLanguageChange(render);
}
