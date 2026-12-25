// Table that ranks samples and saved lookups, with CSV export and undo.

import { toCsv } from '../domain/csv.js';
import { entryKey, restoreEntries, stillRemoved } from '../domain/history.js';
import {
  COLUMNS, hasCatalog, hasJobBoard, isBoardRepublished, isDiagnostic, number, recordName, scoreRecord, sheetRecord, shopifyApps, shownTier, textList,
} from '../domain/records.js';
import { pitchText } from '../i18n/score-text.js';
import { downloadText } from '../io/files.js';
import { byId, h } from './dom.js';
import { t } from './language.js';
import { dmarcText, tierTag } from './record-view.js';

const word = (key) => (t(key) === key ? String(key).replace(/_/g, ' ') : t(key));

const unread = () => h('span', { class: 'is-missing' }, t('notRead'));
const roles = (record, count) => (hasJobBoard(record) ? String(number(count)) : unread());
const catalog = (record, text) => (hasCatalog(record) ? text : unread());

const CELLS = {
  b2b: [
    ['colOpenRoles', (record) => roles(record, record.openRolesTotal), true],
    ['colRecent', (record) =>
      [roles(record, record.openRolesLast30d), isBoardRepublished(record) && h('span', { class: 'cell-note' }, t('boardRepublishedShort'))].filter(Boolean), true],
    ['colPricing', (record) => word(record.pricingMotion ?? 'unknown')],
    ['colDmarc', (record) => dmarcText(record.dmarcPolicy)],
    ['colCerts', (record) => textList(record.complianceCertifications).join(', ') || t('noneFound')],
  ],
  shopify: [
    ['colOos', (record) => catalog(record, `${number(record.outOfStockRatePct)}%`), true],
    ['colAlt', (record) => catalog(record, String(number(record.missingAltImagesCount))), true],
    ['colShipping', (record) =>
      Number.isFinite(record.freeShippingThreshold)
        ? `${record.freeShippingThreshold} ${record.storeCurrency ?? ''}`.trim()
        : t('noneFound')],
    ['colApps', (record) => shopifyApps(record).flatMap(({ apps }) => apps).join(', ') || t('noneFound')],
  ],
};

// The second option sorts by the first number column of the chosen engine.
const SORTS = {
  score: (row) => row.score,
  metric: ({ entry: { engine, record } }) => {
    if (engine === 'b2b') return hasJobBoard(record) ? number(record.openRolesTotal) : -1;
    return hasCatalog(record) ? number(record.outOfStockRatePct) : -1;
  },
  recent: (row) => Date.parse(row.entry.savedAt),
};

export function setupAccounts({ getState, onOpen, onChange }) {
  const showSamples = byId('show-samples');
  const sortSelect = byId('accounts-sort');
  let samplesChoice = null; // until the visitor decides, samples are shown only while there are no own lookups
  let removed = null; // { entries, message } until undo, or until every domain in it is looked up again

  function visibleRows() {
    const { engine, persona, history, samples } = getState();
    const mine = history.filter((entry) => entry.engine === engine);
    const mineKeys = new Set(mine.map(entryKey));
    const extra = showSamples.checked ? samples.filter((entry) => entry.engine === engine && !mineKeys.has(entryKey(entry))) : [];
    return [...mine, ...extra]
      .map((entry) => {
        const result = isDiagnostic(entry.record) ? null : scoreRecord(engine, entry.record, persona);
        return { entry, result, score: result?.score ?? -1 };
      })
      .sort((a, b) => SORTS[sortSelect.value](b) - SORTS[sortSelect.value](a));
  }

  function rowView(row) {
    const { engine, current, isBusy } = getState();
    const { entry, result } = row;
    const { record } = entry;
    const name = recordName(record);
    const tier = shownTier(engine, record, result.tier);
    const isCurrent = current && entryKey(current) === entryKey(entry) && current.isSample === entry.isSample;
    return h(
      'tr',
      { class: isCurrent ? 'is-current' : null },
      h('th', { scope: 'row' },
        h('button', { type: 'button', class: 'link-btn', disabled: isBusy, 'aria-label': t('open', { name }), onclick: () => onOpen(entry) }, name),
        h('span', { class: 'row-meta' }, `${name === record.domain ? '' : `${record.domain} · `}${t(entry.isSample ? 'sample' : 'yourLookup')}`)),
      h('td', { class: 'is-number', 'data-label': t('colScore') },
        h('span', { class: 'cell-score', 'data-tier': tier }, h('strong', {}, String(result.score)), tierTag(tier))),
      CELLS[engine].map(([label, value, isNumber]) =>
        h('td', { class: isNumber ? 'is-number' : null, 'data-label': t(label) }, value(record))),
      h('td', { class: 'cell-action' },
        !entry.isSample && h('button', {
          type: 'button',
          class: 'btn btn-quiet btn-small',
          'aria-label': t('removeNamed', { name }),
          onclick: () => remove([entry], t('removed', { name })),
        }, t('remove'))),
    );
  }

  function remove(entries, message) {
    removed = { entries, message };
    const keys = new Set(entries.map(entryKey));
    onChange((history) => history.filter((entry) => !keys.has(entryKey(entry))));
    byId('accounts-undo').focus();
  }

  function render() {
    const { engine, persona, history } = getState();
    if (removed && stillRemoved(history, removed.entries).length === 0) removed = null;
    showSamples.checked = samplesChoice ?? !history.some((entry) => entry.engine === engine);
    const rows = visibleRows().filter((row) => row.result);
    const labels = [engine === 'shopify' ? 'colStore' : 'colAccount', 'colScore', ...CELLS[engine].map(([label]) => label)];
    byId('accounts-caption').textContent = engine === 'b2b' ? t('tableCaption', { persona: t(persona) }) : '';
    byId('sort-metric').textContent = t(CELLS[engine][0][0]);
    byId('accounts-count').textContent = t('rowsShown', { count: rows.length });
    byId('accounts-head').replaceChildren(
      ...labels.map((label) => h('th', { scope: 'col' }, t(label))),
      h('th', { scope: 'col' }, h('span', { class: 'sr-only' }, t('colActions'))),
    );
    byId('accounts-body').replaceChildren(...rows.map(rowView));
    byId('accounts-table').hidden = rows.length === 0;
    byId('accounts-empty').hidden = rows.length > 0;
    byId('accounts-empty').textContent = t('tableEmpty');
    byId('export-csv').disabled = rows.length === 0;
    byId('clear-history').hidden = !history.some((entry) => entry.engine === engine);
    byId('accounts-status').hidden = !removed;
    byId('accounts-message').textContent = removed?.message ?? '';
    byId('accounts-undo').textContent = t('undo');
  }

  function exportCsv() {
    const { engine, persona } = getState();
    const rows = visibleRows().filter((row) => row.result).map(({ entry, result }) => ({
      ...sheetRecord(engine, entry.record),
      ...(engine === 'b2b' && {
        targetPersona: persona,
        buyingIntentScore: result.score,
        buyingIntentTier: result.tier,
        topPitchAngles: result.angles ?? result.pitches.map(pitchText),
      }),
      source: entry.isSample ? 'sample' : 'lookup',
    }));
    downloadText(`signalcraft-${engine}-accounts.csv`, toCsv(rows, [...COLUMNS[engine], 'source']), 'text/csv');
  }

  showSamples.addEventListener('change', () => {
    samplesChoice = showSamples.checked;
    render();
  });
  sortSelect.addEventListener('change', render);
  byId('export-csv').addEventListener('click', exportCsv);
  byId('clear-history').addEventListener('click', () => {
    const { engine, history } = getState();
    const entries = history.filter((entry) => entry.engine === engine);
    remove(entries, t('cleared', { count: entries.length }));
  });
  byId('accounts-undo').addEventListener('click', () => {
    const { entries } = removed;
    removed = null;
    onChange((history) => restoreEntries(history, entries));
    byId('export-csv').focus();
  });

  return { render };
}
