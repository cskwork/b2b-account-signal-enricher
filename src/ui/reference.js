// Draws the tables of docs.html from src/data/reference.js.

import { B2B_GROUPS, BODY_FIELDS, ENDPOINTS, ERRORS, RULE_POINTS, SHOPIFY_GROUPS, STATUSES } from '../data/reference.js';
import { SAMPLES } from '../data/samples.js';
import { API_BASE } from '../domain/requests.js';
import { PERSONAS, TIERS } from '../domain/scoring.js';
import { ruleText } from '../i18n/score-text.js';
import { byId, h } from './dom.js';
import { currentLang, onLanguageChange, t } from './language.js';
import { tierTag } from './record-view.js';
import { copyWithFeedback } from './shell.js';

const TRIAL_CURL = `curl -X POST "${API_BASE}/api/v1/trial/b2b" \\
  -H "Content-Type: application/json" \\
  -d '{"domain":"linear.app","targetPersona":"dev_ai_tools"}'`;

const BALANCE_CURL = `curl "${API_BASE}/api/v1/balance" \\
  -H "Authorization: Bearer $SIGNALCRAFT_API_KEY"`;

const HEADS = {
  endpoint: ['Endpoint', '엔드포인트'],
  use: ['Use', '용도'],
  field: ['Field', '필드'],
  type: ['Type', '타입'],
  meaning: ['Meaning', '의미'],
  example: ['Example', '예시'],
  status: ['Status', '상태'],
  code: ['HTTP code', 'HTTP 코드'],
  action: ['What to do', '해결 방법'],
  rule: ['Rule', '규칙'],
  points: ['Points', '점수'],
  when: ['Condition', '조건'],
  tier: ['Tier', '등급'],
  from: ['Score', '점수'],
  shared: ['Every B2B persona', '모든 B2B 기준에 공통'],
};

// On phones a table row becomes a list. Only these cells need their column name repeated there.
const PHONE_LABELS = new Set(['type', 'example', 'points', 'when', 'from', 'action']);

const pick = (pair) => pair[currentLang() === 'ko' ? 1 : 0];
const code = (text) => h('code', {}, text);

function table(heads, rows) {
  return h('table', { class: 'doc-table' },
    h('thead', {}, h('tr', {}, heads.map((key) => h('th', { scope: 'col' }, pick(HEADS[key]))))),
    h('tbody', {}, rows.map((cells) =>
      h('tr', {}, cells.map((cell, index) =>
        index === 0
          ? h('th', { scope: 'row' }, cell)
          : h('td', { 'data-label': PHONE_LABELS.has(heads[index]) ? pick(HEADS[heads[index]]) : null }, cell))))));
}

function example(value) {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) return '{ ... }';
  const text = JSON.stringify(value);
  return text.length > 60 ? `${text.slice(0, 57)}...` : text;
}

const fieldGroups = (groups, record) =>
  groups.flatMap(({ id, title, fields }) => [
    h('h3', { id }, pick(title)),
    table(['field', 'type', 'meaning', 'example'], fields.map(([name, type, meaning]) =>
      [code(name), type, pick(meaning), code(example(record[name]))])),
  ]);

function personaList(engine) {
  return h('ul', { class: 'persona-list' }, PERSONAS[engine].map((id) => h('li', {}, code(id), ' ', t(id))));
}

function tierRows() {
  return TIERS.map(({ id, from }, index) => [tierTag(id), `${from} - ${index === 0 ? 100 : TIERS[index - 1].from - 1}`]);
}

export function setupReference() {
  const [b2b] = SAMPLES;
  const shopify = SAMPLES.find((entry) => entry.engine === 'shopify');
  byId('code-trial').textContent = TRIAL_CURL;
  byId('code-balance').textContent = BALANCE_CURL;
  for (const button of document.querySelectorAll('[data-copy]')) {
    button.addEventListener('click', () => copyWithFeedback(button, byId(button.dataset.copy).textContent, 'copyCode'));
  }

  onLanguageChange(() => {
    const lang = currentLang();
    byId('table-endpoints').replaceChildren(
      table(['endpoint', 'use'], ENDPOINTS.map(([method, path, use]) => [code(`${method} ${path}`), pick(use)])));
    byId('table-body').replaceChildren(
      table(['field', 'type', 'meaning'], BODY_FIELDS.map(([name, type, meaning]) => [code(name), type, pick(meaning)])));
    byId('personas-b2b').replaceChildren(personaList('b2b'));
    byId('personas-shopify').replaceChildren(personaList('shopify'));
    byId('table-status').replaceChildren(
      table(['status', 'meaning'], STATUSES.map(([status, meaning]) => [code(status), pick(meaning)])));
    byId('fields-b2b').replaceChildren(...fieldGroups(B2B_GROUPS, b2b.record));
    byId('fields-shopify').replaceChildren(...fieldGroups(SHOPIFY_GROUPS, shopify.record));
    byId('table-tiers').replaceChildren(table(['tier', 'from'], tierRows()));
    byId('table-rules').replaceChildren(...RULE_POINTS.flatMap(({ persona, rules }) => [
      h('h3', {}, persona ? t(persona) : pick(HEADS.shared)),
      table(['rule', 'points', 'when'], rules.map(([signal, points, when]) => [ruleText(signal, lang), points, pick(when)])),
    ]));
    byId('table-errors').replaceChildren(
      table(['code', 'meaning', 'action'], ERRORS.map(([status, meaning, action, link]) => [
        code(status), pick(meaning), link ? [pick(action), ' ', h('a', { class: 'inline-link', href: link }, t('getKey'))] : pick(action),
      ])));
  });
}
