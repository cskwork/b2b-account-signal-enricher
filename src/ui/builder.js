// Request builder: cleans a pasted list and writes the code that enriches it.

import { parseDomainList, toBatches } from '../domain/domains.js';
import { ENGINES, FORMATS } from '../domain/requests.js';
import { PERSONAS } from '../domain/scoring.js';
import { downloadText } from '../io/files.js';
import { loadBuilder, saveBuilder } from '../io/store.js';
import { byId, h, press, setupTabs } from './dom.js';
import { onLanguageChange, t } from './language.js';
import { copyWithFeedback } from './shell.js';

const NOTES = {
  curl: 'noteCurl', node: 'noteNode', python: 'notePython', n8n: 'noteN8n', clay: 'noteClay', mcp: 'noteMcp', chain: 'noteChain',
};

function shortList(entries) {
  const examples = entries.slice(0, 3).map((entry) => entry.slice(0, 40)).join(', ');
  return entries.length > 3 ? `${examples}...` : examples;
}

export function setupBuilder(params, { personas, onListChange }) {
  const state = loadBuilder(personas);
  const listInput = byId('list-input');
  listInput.value = state.list;
  const personaSelect = byId('builder-persona');
  const engineButtons = [...document.querySelectorAll('.builder-engine-btn')];
  const tabs = [...document.querySelectorAll('.snippet-tabs [role="tab"]')];

  function currentCode() {
    const { domains } = parseDomainList(listInput.value);
    return FORMATS[state.format].build({
      engine: state.engine,
      persona: state.personas[state.engine],
      domains: domains.length > 0 ? domains : ENGINES[state.engine].examples,
    });
  }

  function summaryLines() {
    const { domains, duplicates, rejected, personal, overLimit } = parseDomainList(listInput.value);
    const examples = { count: ENGINES[state.engine].examples.length };
    let first = t('listSummary', { count: domains.length, batches: toBatches(domains).length });
    if (domains.length === 0) first = t(listInput.value.trim() ? 'listNoDomain' : 'listExample', examples);
    const lines = [first];
    if (personal.length > 0) lines.push(t('listPersonal', { count: personal.length, examples: shortList(personal) }));
    if (duplicates > 0) lines.push(t('listDuplicates', { count: duplicates }));
    if (rejected.length > 0) {
      lines.push(t('listRejected', { count: rejected.length, examples: shortList(rejected) }));
    }
    if (overLimit > 0) lines.push(t('listOverLimit', { count: overLimit }));
    return lines;
  }

  function render() {
    press(engineButtons, engineButtons.find((button) => button.dataset.engine === state.engine));
    personaSelect.replaceChildren(...PERSONAS[state.engine].map((id) => h('option', { value: id }, t(id))));
    personaSelect.value = state.personas[state.engine];
    byId('list-summary').replaceChildren(...summaryLines().map((line) => h('li', {}, line)));
    byId('snippet-code').textContent = currentCode();
    byId('snippet-file').textContent = FORMATS[state.format].file;
    const note = t(NOTES[state.format]);
    byId('snippet-note').replaceChildren(Array.isArray(note) ? h('ol', {}, note.map((step) => h('li', {}, step))) : note);
    byId('key-hint').hidden = !FORMATS[state.format].usesKey;
    byId('download-snippet-btn').className = `btn ${state.format === 'n8n' ? 'btn-primary' : 'btn-quiet'}`;
    saveBuilder({ ...state, list: listInput.value });
  }

  /** The code, the summary and the price estimate all follow what the list field holds right now. */
  function followList() {
    render();
    const { domains } = parseDomainList(listInput.value);
    if (domains.length > 0) onListChange(domains.length);
  }

  listInput.addEventListener('input', followList);
  // A browser may put text back into the field after this script ran, without an input event.
  window.addEventListener('pageshow', () => {
    if (listInput.value !== loadBuilder().list) followList();
  });
  for (const button of engineButtons) {
    button.addEventListener('click', () => {
      state.engine = button.dataset.engine;
      render();
    });
  }
  personaSelect.addEventListener('change', () => {
    state.personas[state.engine] = personaSelect.value;
    render();
  });
  // ?format=n8n opens that tab once. Afterwards the visitor's own choice counts.
  if (Object.hasOwn(FORMATS, params.get('format') ?? '')) {
    state.format = params.get('format');
    const url = new URL(location.href);
    url.searchParams.delete('format');
    history.replaceState(history.state, '', url);
  }
  for (const tab of tabs) tab.setAttribute('aria-selected', String(tab.dataset.snippet === state.format));
  byId('snippet-panel').setAttribute('aria-labelledby', `int-tab-${state.format}`);
  setupTabs(tabs, (tab) => {
    state.format = tab.dataset.snippet;
    byId('snippet-panel').setAttribute('aria-labelledby', tab.id);
    render();
  });
  byId('copy-snippet-btn').addEventListener('click', (event) => copyWithFeedback(event.currentTarget, currentCode(), 'copyCode'));
  byId('download-snippet-btn').addEventListener('click', () => downloadText(FORMATS[state.format].file, `${currentCode()}\n`));
  onLanguageChange(render);
  const { domains } = parseDomainList(listInput.value);
  if (domains.length > 0) onListChange(domains.length);

  /** The live tester asks the same question, so a new answer there counts here too. */
  return function setPersona(engine, persona) {
    state.personas[engine] = persona;
    render();
  };
}
