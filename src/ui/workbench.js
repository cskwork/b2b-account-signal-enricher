// The live tester: form, status line, current record and saved lookups.

import { normalizeDomain, personalMailDomain } from '../domain/domains.js';
import { addEntry, entryKey } from '../domain/history.js';
import { isDiagnostic } from '../domain/records.js';
import { PERSONAS } from '../domain/scoring.js';
import { SAMPLES } from '../data/samples.js';
import { lookupDomain } from '../io/api.js';
import { downloadText } from '../io/files.js';
import { loadSaved, onSavedElsewhere, save, updateHistory } from '../io/store.js';
import { setupAccounts } from './accounts.js';
import { byId, h, press } from './dom.js';
import { formatDate, onLanguageChange, t } from './language.js';
import { notSavedBody, recordBody, recordHeading, recordJson, skeletonBody } from './record-view.js';
import { copyWithFeedback } from './shell.js';

const samples = SAMPLES.map((entry) => ({ ...entry, isSample: true }));

/** Returns the “What you sell” choices, so the request builder can start with the same ones. */
export function setupWorkbench(params, { onPersonaChange }) {
  const saved = loadSaved();
  const state = {
    engine: saved.engine,
    personas: saved.personas,
    history: saved.history,
    quota: saved.quota,
    current: null, // null only while a shared link names a domain that has no record here
    linkedDomain: '',
    view: 'summary',
    status: null, // { key, params, tone }
    pending: null, // AbortController of the running lookup
    pendingDomain: '',
    canSave: true,
  };

  const form = byId('live-trial-form');
  const input = byId('live-domain-input');
  const personaSelect = byId('persona-select');
  const submit = byId('live-trial-submit');
  const cancel = byId('live-trial-cancel');
  const statusLine = byId('live-trial-status');
  const engineButtons = [...document.querySelectorAll('.engine-btn')];
  const viewButtons = [...document.querySelectorAll('.view-btn')];
  const persona = () => state.personas[state.engine];
  const known = () => [...state.history, ...samples];
  const newest = (engine) => known().find((entry) => entry.engine === engine);

  // Drawing

  function renderStatus() {
    const { left, resetAt } = state.quota ?? {};
    const time = resetAt ? formatDate(resetAt, true) : '';
    const quota = state.quota ? t('quotaLeft', { left, time }) : t('quotaUnknown');
    const { status } = state;
    statusLine.dataset.state = status?.tone ?? '';
    statusLine.textContent = status ? t(status.key, { ...status.params, time }) : quota;
    byId('quota-line').replaceChildren(
      status && status.tone !== 'error' ? `${quota} ` : '',
      left === 0 ? h('a', { class: 'inline-link', href: '#pricing' }, t('quotaMore')) : '',
    );
    input.setAttribute('aria-invalid', String(status?.field === true));
  }

  function renderForm() {
    const isShopify = state.engine === 'shopify';
    const running = Boolean(state.pending);
    press(engineButtons, engineButtons.find((button) => button.dataset.engine === state.engine));
    for (const button of engineButtons) button.disabled = running;
    byId('live-domain-label').textContent = t(isShopify ? 'labelShopify' : 'labelB2b');
    input.placeholder = t(isShopify ? 'placeholderShopify' : 'placeholderB2b');
    personaSelect.replaceChildren(...PERSONAS[state.engine].map((id) => h('option', { value: id }, t(id))));
    personaSelect.value = persona();
    submit.disabled = running;
    submit.textContent = t(running ? 'running' : 'run');
    cancel.hidden = !running;
    const currentKey = state.current && entryKey(state.current);
    byId('sample-buttons').replaceChildren(
      ...samples.filter((entry) => entry.engine === state.engine).map((entry) =>
        h('button', {
          type: 'button',
          class: 'sample-btn',
          disabled: running,
          'aria-pressed': String(Boolean(state.current?.isSample) && entryKey(entry) === currentKey),
          onclick: () => { focusSample(entry); },
        }, entry.record.domain)),
    );
  }

  function focusSample(entry) {
    open(entry);
    [...byId('sample-buttons').children].find((button) => button.textContent === entry.record.domain)?.focus();
  }

  function renderRecord() {
    const { current } = state;
    let heading = { name: state.pendingDomain || state.linkedDomain, meta: '' };
    if (current && !state.pending) heading = recordHeading(current);
    let body = notSavedBody;
    if (state.pending) body = skeletonBody;
    else if (current) body = () => recordBody(current, persona());
    const showJson = state.view === 'json' && Boolean(current) && !state.pending;
    byId('dossier-heading').textContent = heading.name;
    byId('dossier-meta').textContent = heading.meta;
    byId('dossier-actions').hidden = !current;
    byId('json-filename').textContent = current ? `${current.record.domain}.json` : '';
    byId('dossier-json-code').textContent = current ? recordJson(current, persona()) : '';
    byId('structured-view').replaceChildren(body());
    byId('structured-view').hidden = showJson;
    byId('json-view').hidden = !showJson;
    byId('dossier-panel').setAttribute('aria-busy', String(Boolean(state.pending)));
    press(viewButtons, viewButtons.find((button) => button.dataset.view === state.view));
  }

  const accounts = setupAccounts({
    getState: () => ({ engine: state.engine, persona: persona(), history: state.history, samples, current: state.current, isBusy: Boolean(state.pending) }),
    onOpen(entry) {
      open(entry);
      byId('live-output').scrollIntoView();
      byId('dossier-heading').focus({ preventScroll: true });
    },
    onChange(change) {
      const result = updateHistory(change, state.history);
      state.history = result.history;
      state.canSave = result.saved;
      const { current } = state;
      const isKept = !current || known().some((entry) => entryKey(entry) === entryKey(current) && entry.isSample === current.isSample);
      if (!isKept) state.current = newest(state.engine);
      render();
    },
  });

  function render() {
    renderForm();
    renderStatus();
    renderRecord();
    accounts.render();
  }

  // Actions

  function setStatus(key, statusParams = {}, tone = 'error') {
    state.status = key ? { key, params: statusParams, tone, field: ['errorEmpty', 'errorInvalid', 'errorPersonal'].includes(key) } : null;
  }

  function open(entry) {
    if (state.pending) return;
    state.engine = entry.engine;
    state.current = entry;
    setStatus(null);
    save({ engine: state.engine });
    render();
  }

  function rejectInput(key, statusParams) {
    setStatus(key, statusParams);
    renderStatus();
    input.focus();
  }

  async function run() {
    if (state.pending) return;
    const typed = input.value.trim();
    if (!typed) return rejectInput('errorEmpty');
    const mail = personalMailDomain(typed);
    if (mail) return rejectInput('errorPersonal', { mail });
    const domain = normalizeDomain(typed);
    if (!domain) return rejectInput('errorInvalid', { value: typed.slice(0, 60) });

    const request = { engine: state.engine, domain, persona: persona() };
    state.pending = new AbortController();
    state.pendingDomain = domain;
    setStatus('lookupRunning', { domain }, 'busy');
    render();
    const answer = await lookupDomain(request, state.pending.signal);
    state.pending = null;
    state.pendingDomain = '';

    if (!answer.ok) {
      if (answer.code === 'quota') state.quota = { left: 0, resetAt: state.quota?.resetAt ?? null };
      const name = answer.code.charAt(0).toUpperCase() + answer.code.slice(1);
      setStatus(`error${name}`, answer);
    } else {
      const entry = { engine: request.engine, record: answer.record, savedAt: new Date().toISOString() };
      const noRecord = isDiagnostic(answer.record);
      state.quota = answer.quota ?? state.quota;
      state.current = entry;
      if (!noRecord) {
        const result = updateHistory((history) => addEntry(history, entry), state.history);
        state.history = result.history;
        state.canSave = result.saved;
        state.current = state.history[0];
      }
      if (noRecord) setStatus('lookupNoRecord', { domain }, 'warning');
      else if (!state.canSave) setStatus('notSaved', {}, 'warning');
      else setStatus('lookupDone', { domain }, 'ok');
    }
    if (state.quota?.resetAt) save({ quota: state.quota });
    render();
    // On a phone the answer appears below the screen, so bring it up.
    const panel = byId('dossier-panel');
    if (answer.ok && panel.getBoundingClientRect().top > window.innerHeight * 0.6) panel.scrollIntoView({ block: 'start' });
  }

  // Events

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    run();
  });
  // Enter that finishes Korean or Japanese composition must not submit the form.
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && (event.isComposing || event.keyCode === 229)) event.preventDefault();
  });
  input.addEventListener('input', () => {
    if (state.status?.field) {
      setStatus(null);
      renderStatus();
    }
  });
  cancel.addEventListener('click', () => {
    state.pending?.abort();
    submit.focus();
  });
  for (const button of engineButtons) {
    button.addEventListener('click', () => {
      if (state.pending || button.dataset.engine === state.engine) return;
      open(newest(button.dataset.engine));
    });
  }
  personaSelect.addEventListener('change', () => {
    state.personas = { ...state.personas, [state.engine]: personaSelect.value };
    save({ personas: state.personas });
    onPersonaChange(state.engine, persona());
    if (state.pending) return;
    render();
  });
  for (const button of viewButtons) {
    button.addEventListener('click', () => {
      state.view = button.dataset.view;
      renderRecord();
    });
  }
  byId('copy-json-btn').addEventListener('click', (event) =>
    copyWithFeedback(event.currentTarget, recordJson(state.current, persona()), 'copyJson'));
  byId('download-json-btn').addEventListener('click', () =>
    downloadText(`${state.current.record.domain}.json`, recordJson(state.current, persona()), 'application/json'));
  byId('copy-link-btn').addEventListener('click', async (event) => {
    const url = new URL(location.pathname, location.origin);
    const { isSample, record: { domain } } = state.current;
    url.search = new URLSearchParams({ engine: state.engine, domain, persona: persona() });
    const isCopied = await copyWithFeedback(event.currentTarget, url.href, 'copyLink');
    if (!isCopied || isSample || state.pending) return;
    setStatus('linkCopied', { domain }, 'ok');
    renderStatus();
  });
  onSavedElsewhere((latest) => {
    state.history = latest.history;
    state.quota = latest.quota;
    accounts.render();
    if (!state.status) renderStatus();
  });
  onLanguageChange(render);

  // A shared link chooses engine, persona and domain. It never spends a lookup by itself.
  const linked = normalizeDomain(params.get('domain'));
  if (Object.hasOwn(PERSONAS, params.get('engine'))) state.engine = params.get('engine');
  if (PERSONAS[state.engine].includes(params.get('persona'))) {
    state.personas = { ...state.personas, [state.engine]: params.get('persona') };
  }
  if (linked) input.value = linked;
  if (linked) {
    state.current = known().find((entry) => entry.engine === state.engine && entry.record.domain === linked) ?? null;
    if (!state.current) {
      state.linkedDomain = linked;
      setStatus('linkNoRecord', { domain: linked }, 'warning');
    }
  } else {
    state.current = newest(state.engine);
  }
  return state.personas;
}
