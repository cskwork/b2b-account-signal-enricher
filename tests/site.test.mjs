// Checks that text, links and reference data stay in step with each other.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { B2B_GROUPS, RULE_POINTS, SHOPIFY_GROUPS } from '../src/data/reference.js';
import { SAMPLES } from '../src/data/samples.js';
import { APIFY_TIERS, PACKS } from '../src/domain/pricing.js';
import { COLUMNS } from '../src/domain/records.js';
import { PERSONAS } from '../src/domain/scoring.js';
import { MESSAGES } from '../src/i18n/messages.js';
import { PAGE_KO } from '../src/i18n/page-ko.js';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const pages = { 'index.html': await read('index.html'), 'docs.html': await read('docs.html'), '404.html': await read('404.html') };
const matches = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);

test('both languages have the same messages', () => {
  assert.deepEqual(Object.keys(MESSAGES.ko).sort(), Object.keys(MESSAGES.en).sort());
  for (const key of Object.keys(MESSAGES.en)) assert.equal(typeof MESSAGES.ko[key], typeof MESSAGES.en[key], key);
});

test('every translated element has Korean, and no Korean is left over', () => {
  const used = new Set(Object.values(pages).flatMap((html) => matches(html, /data-i18n(?:-label|-content)?="([^"]+)"/g)));
  for (const key of used) assert.ok(PAGE_KO[key] ?? MESSAGES.ko[key], key);
  for (const key of Object.keys(PAGE_KO)) assert.ok(used.has(key), `${key} is not used`);
});

test('one key never stands for two English texts', () => {
  const texts = new Map();
  for (const html of Object.values(pages)) {
    for (const [, key, text] of html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
      const clean = text.trim().replace(/\s+/g, ' ');
      if (texts.has(key)) assert.equal(clean, texts.get(key), key);
      texts.set(key, clean);
    }
  }
});

test('scripts only ask for messages that exist, and every message is used', async () => {
  const files = [...(await readdir(new URL('src/ui/', root))).map((file) => `src/ui/${file}`), 'src/data/reference.js', 'src/domain/records.js', 'src/domain/scoring.js'];
  const source = (await Promise.all(files.map(read))).join('\n') + Object.values(pages).join('\n');
  for (const key of matches(source, /\bt\('([A-Za-z_0-9]+)'/g)) assert.ok(key in MESSAGES.en, key);
  const codes = await read('src/io/api.js');
  const dynamic = new Set([
    'errorOffline', 'errorNetwork', 'errorTimeout', 'errorServer', 'errorUnexpected', 'errorRejected', 'errorCancelled', 'errorQuota',
    ...PACKS.map((pack) => pack.id), ...['hot', 'warm', 'nurture', 'cold'], ...['freemium', 'self_serve', 'usage_based', 'enterprise_sales_led'],
    'allow_all', 'block_major_ai', 'unspecified', 'shopify', 'invalid_domain', 'blocked_unsafe_target', 'unreachable',
  ]);
  for (const key of Object.keys(MESSAGES.en)) {
    assert.ok(dynamic.has(key) || new RegExp(`['"]${key}['"]`).test(source), `${key} is not used`);
  }
  for (const code of new Set(matches(codes, /code: (?:[^'\n]*\? )?'([a-z]+)'/g))) {
    assert.ok(`error${code[0].toUpperCase()}${code.slice(1)}` in MESSAGES.en, code);
  }
});

test('local links and fragments lead somewhere', () => {
  const groups = [...B2B_GROUPS, ...SHOPIFY_GROUPS].map((group) => `id="${group.id}"`).join(' ');
  for (const [page, html] of Object.entries(pages)) {
    for (const href of matches(html, /(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|data:|mailto:)/.test(href)) continue;
      const [address, hash] = href.replace('/b2b-account-signal-enricher/', './').split('#');
      const path = address.split('?')[0];
      const file = path === '' ? page : path === './' ? 'index.html' : path.replace('./', '');
      assert.ok(existsSync(new URL(file, root)), `${page}: ${href}`);
      if (hash) assert.ok((pages[file] + (file === 'docs.html' ? groups : '')).includes(`id="${hash}"`), `${page}: ${href}`);
    }
  }
});

test('the reference describes every field the API returned', () => {
  for (const [groups, domain] of [[B2B_GROUPS, 'notion.so'], [SHOPIFY_GROUPS, 'allbirds.com']]) {
    const { record } = SAMPLES.find((entry) => entry.record.domain === domain);
    const documented = groups.flatMap((group) => group.fields.map(([name]) => name));
    assert.deepEqual(documented.toSorted(), Object.keys(record).toSorted());
  }
  for (const [engine, domain] of [['b2b', 'notion.so'], ['shopify', 'allbirds.com']]) {
    const { record } = SAMPLES.find((entry) => entry.record.domain === domain);
    for (const column of COLUMNS[engine]) assert.ok(column in record, column);
  }
});

test('documented points match the scoring code', async () => {
  const source = await read('src/domain/scoring.js');
  const documented = new Map(RULE_POINTS.flatMap(({ rules }) => rules.map(([signal, points]) => [signal, points.split(' / ').map(Number)])));
  const coded = new Map();
  for (const [, signal, expression] of source.matchAll(/add\('([a-z_]+)', ([^,)]+)/g)) {
    const numbers = expression.replace(/>= \d+/g, '').match(/\d+/g).map(Number);
    coded.set(signal, [...new Set([...(coded.get(signal) ?? []), ...numbers])].sort((a, b) => a - b));
  }
  assert.deepEqual(Object.fromEntries(coded), Object.fromEntries(documented));
  for (const { persona } of RULE_POINTS) assert.ok(persona === null || PERSONAS.b2b.includes(persona));
});

test('prices on the page match the price list', () => {
  const html = pages['index.html'];
  for (const { id, credits, price } of PACKS) {
    assert.match(html, new RegExp(`data-pack="${id}"[^>]*>Get ${credits.toLocaleString('en-US')} Credits \\(\\$${price}\\)`));
    assert.ok(html.includes(`${credits.toLocaleString('en-US')} enrichments ($${price / credits} / ea)`));
  }
  for (const { id, microPerRecord } of APIFY_TIERS) {
    assert.match(html, new RegExp(`<option value="${id}"[^>]*>[^<]*\\$${microPerRecord / 1e6} / domain`));
  }
});

// Credits only work with an API key in another tool, so nobody may reach a buy button without having read that.
test('the price list says where credits work before the first buy button', () => {
  const html = pages['index.html'];
  const pricing = html.slice(html.indexOf('id="pricing"'), html.indexOf('id="estimator-form"'));
  const beforeButtons = pricing.slice(0, pricing.indexOf('pack-buy-btn'));
  assert.match(beforeButtons, /data-i18n="creditUse">\s*Credits do not work in the lookup box on this page\./);
  assert.match(beforeButtons, /href="\.\/docs\.html#n8n"/);
  assert.match(PAGE_KO.creditUse, /이 페이지의 조회 칸에서 쓸 수 없습니다/);
  const facts = pricing.slice(pricing.indexOf('id="before-buying"'));
  assert.match(facts, /<dl>\s*<div>\s*<dt data-i18n="buyWhereTerm">/);
  for (const text of [beforeButtons, facts.match(/data-i18n="buyWhere">([^<]+)/)[1], PAGE_KO.creditUse, PAGE_KO.buyWhere]) {
    for (const word of ['n8n', 'Clay']) assert.ok(text.includes(word), word);
    assert.match(text, /developer|개발자/);
  }
});

test('the contact address is the same everywhere', async () => {
  const [, orderEmail] = (await read('src/ui/checkout.js')).match(/ORDER_EMAIL = '([^']+)'/);
  for (const page of ['index.html', 'docs.html']) {
    const addresses = matches(pages[page], /mailto:([^"?]+)/g);
    assert.ok(addresses.length > 0, page);
    for (const address of addresses) assert.equal(address, orderEmail, page);
  }
});

// Browsers put old values back into these controls after the scripts ran, so the page would show one thing and use another.
test('the browser does not refill controls that scripts own', () => {
  const html = pages['index.html'];
  for (const id of ['list-input', 'persona-select', 'builder-persona', 'plan-tier-select', 'domain-count', 'accounts-sort', 'show-samples']) {
    assert.match(html.match(new RegExp(`<[^>]*id="${id}"[^>]*>`))[0], /autocomplete="off"/, id);
  }
});
