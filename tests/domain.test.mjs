import assert from 'node:assert/strict';
import test from 'node:test';
import golden from './fixtures/golden-scores.json' with { type: 'json' };
import { SAMPLES } from '../src/data/samples.js';
import { toCsv } from '../src/domain/csv.js';
import { normalizeDomain, parseDomainList, personalMailDomain, toBatches } from '../src/domain/domains.js';
import { HISTORY_LIMIT, addEntry, cleanHistory, restoreEntries, stillRemoved } from '../src/domain/history.js';
import { apifyCost, cheapestPacks, formatUsd, parseCount } from '../src/domain/pricing.js';
import {
  departmentCounts, hasJobBoard, isBoardRepublished, isDiagnostic, scoreRecord, sheetRecord, shownTier, toolsByUse,
} from '../src/domain/records.js';
import { scoreAccount } from '../src/domain/scoring.js';
import { pitchText, talkingPoint } from '../src/i18n/score-text.js';

const record = (domain) => SAMPLES.find((entry) => entry.record.domain === domain).record;

test('normalizeDomain accepts what people paste', () => {
  const cases = {
    'notion.so': 'notion.so',
    '  Notion.SO ': 'notion.so',
    'https://www.vercel.com/pricing?x=1#top': 'vercel.com',
    'http://linear.app:8080': 'linear.app',
    'sales@stripe.com': 'stripe.com',
    'mailto:sales@stripe.com': 'stripe.com',
    '//figma.com/file': 'figma.com',
    'shop.example.co.uk.': 'shop.example.co.uk',
    'www.com': 'www.com',
    '한국.com': 'xn--3e0b707e.com',
  };
  for (const [input, expected] of Object.entries(cases)) assert.equal(normalizeDomain(input), expected, input);
});

test('normalizeDomain rejects what would waste a lookup', () => {
  for (const input of [
    '', '   ', null, undefined, 'notion', 'not a domain', 'localhost', '127.0.0.1', '[::1]', '0x7f.1', 'http://', 'ftp://a.com',
    'javascript:alert(1)', 'a..com', '-a.com', 'a_b.com', 'printer.local', 'db.internal', 'foo.c', `${'a'.repeat(64)}.com`, '1.5',
  ]) assert.equal(normalizeDomain(input), null, String(input));
});

test('parseDomainList cleans a messy list', () => {
  const list = parseDomainList('Name,Site\nLinear,https://linear.app/\n"Vercel";vercel.com\tLINEAR.app\n<sales@stripe.com>');
  assert.deepEqual(list.domains, ['linear.app', 'vercel.com', 'stripe.com']);
  assert.equal(list.duplicates, 1);
  assert.deepEqual(list.rejected, ['Name', 'Site', 'Linear', 'Vercel']);
});

test('parseDomainList stops at the limit and counts the rest', () => {
  const list = parseDomainList(Array.from({ length: 12 }, (_, i) => `a${i}.com`).join('\n'), 10);
  assert.equal(list.domains.length, 10);
  assert.equal(list.overLimit, 2);
});

test('toBatches keeps order and never drops a domain', () => {
  const domains = Array.from({ length: 21 }, (_, i) => `a${i}.com`);
  const batches = toBatches(domains);
  assert.deepEqual(batches.map((batch) => batch.length), [10, 10, 1]);
  assert.deepEqual(batches.flat(), domains);
});

test('scores match the scorer that the site shipped before', () => {
  for (const [key, expected] of Object.entries(golden)) {
    const [domain, persona, lang] = key.split('|');
    const result = scoreAccount(record(domain), persona);
    assert.equal(result.score, expected.score, key);
    assert.equal(result.tier, expected.tier, key);
    if (lang === 'en') assert.deepEqual(result.pitches.map((pitch) => pitchText(pitch)), expected.pitches, key);
    else assert.equal(result.pitches.length, expected.pitches.length, key);
  }
});

test('browser rules reproduce real API answers for two personas, rule by rule', () => {
  for (const [domain, persona] of [['notion.so', 'dev_ai_tools'], ['figma.com', 'security_grc']]) {
    const answer = record(domain);
    assert.equal(answer.targetPersona, persona);
    const result = scoreAccount(answer, persona);
    assert.equal(result.score, answer.buyingIntentScore);
    assert.equal(result.tier, answer.buyingIntentTier);
    assert.deepEqual(result.pitches.map((pitch) => pitchText(pitch)), answer.topPitchAngles);
    assert.deepEqual(
      result.rules.map(({ signal, points }) => ({ signal, points })),
      answer.details.scoreBreakdown.map(({ signal, points }) => ({ signal, points })),
    );
  }
});

test('scoreRecord keeps API numbers for the same persona and rescored ones for another', () => {
  const notion = record('notion.so');
  assert.equal(scoreRecord('b2b', notion, 'dev_ai_tools').source, 'api');
  assert.equal(scoreRecord('b2b', notion, 'security_grc').source, 'browser');
  const allbirds = scoreRecord('shopify', record('allbirds.com'), 'general_dtc');
  assert.equal(allbirds.score, 84);
  assert.equal(allbirds.source, 'api');
});

test('an API answer with other rule ids gets our names only when the points line up', () => {
  const figma = record('figma.com');
  const renamed = (change) => ({
    ...figma,
    details: { ...figma.details, scoreBreakdown: figma.details.scoreBreakdown.map((rule, index) => ({ ...rule, signal: `api_${index}`, ...change })) },
  });
  assert.deepEqual(
    scoreRecord('b2b', renamed({}), 'security_grc').rules.map((rule) => rule.signal),
    figma.details.scoreBreakdown.map((rule) => rule.signal),
  );
  assert.equal(scoreRecord('b2b', renamed({ points: 1 }), 'security_grc').rules[0].signal, 'api_0');
});

test('a record with missing or broken fields never throws', () => {
  for (const broken of [{ domain: 'a.com' }, { domain: 'a.com', details: null, complianceCertifications: 'x', emailProvider: 5, hiringAtsProvider: 5 }]) {
    assert.equal(scoreRecord('b2b', broken, 'security_grc').tier, 'cold');
    assert.equal(scoreRecord('shopify', broken, 'cro_agency').score, 0);
    assert.deepEqual(departmentCounts(broken), []);
  }
});

test('departmentCounts adds up to the open roles', () => {
  for (const domain of ['notion.so', 'linear.app', 'stripe.com']) {
    const total = departmentCounts(record(domain)).reduce((sum, row) => sum + row.count, 0);
    assert.equal(total, record(domain).openRolesTotal, domain);
  }
});

test('isDiagnostic covers the three free statuses only', () => {
  assert.deepEqual(['invalid_domain', 'blocked_unsafe_target', 'unreachable', 'ok', 'partial'].map((status) => isDiagnostic({ status })),
    [true, true, true, false, false]);
});

test('cheapestPacks finds the lowest price', () => {
  const price = (count) => cheapestPacks(count).price;
  assert.equal(price(1), 15);
  assert.equal(price(1000), 15);
  assert.equal(price(1001), 30);
  assert.equal(price(4001), 65); // five Starter Packs would be $75
  assert.equal(price(17000), 225);
  assert.equal(price(18001), 240); // one Scale Pack beats 3 Growth + 4 Starter at $255
  assert.equal(price(25000), 305);
  assert.equal(price(100000), 1200);
  for (const count of [1, 999, 4001, 18001, 99999]) assert.ok(cheapestPacks(count).credits >= count);
});

test('apifyCost adds one start event', () => {
  assert.equal(apifyCost(1000, 'free'), 15.00005);
  assert.equal(apifyCost(1, 'gold'), 0.01205);
  assert.equal(formatUsd(15.00005), '$15.00');
  assert.equal(formatUsd(0.01205), '$0.01205');
  assert.equal(formatUsd(1200), '$1,200.00');
});

test('parseCount accepts whole numbers from 1 to 100,000', () => {
  assert.equal(parseCount(' 250 '), 250);
  for (const bad of ['', '0', '-5', '1.5', '1e3', 'abc', '100001']) assert.equal(parseCount(bad), null, bad);
});

test('toCsv quotes, joins lists and disarms formulas', () => {
  const csv = toCsv([{ a: 'x,"y"', b: ['p', 'q'], c: '=HYPERLINK("x")', d: -5, e: null }], ['a', 'b', 'c', 'd', 'e']);
  assert.equal(csv, '\uFEFFa,b,c,d,e\r\n"x,""y""",p; q,"\'=HYPERLINK(""x"")",-5,\r\n');
});

test('history keeps one entry per domain, newest first, and drops damaged ones', () => {
  const entry = (domain, engine = 'b2b') => ({ engine, record: { domain }, savedAt: '2026-12-24T00:00:00Z' });
  let history = [];
  for (let i = 0; i < 25; i += 1) history = addEntry(history, entry(`a${i}.com`));
  assert.equal(history.length, HISTORY_LIMIT);
  assert.equal(history[0].record.domain, 'a24.com');
  history = addEntry(history, entry('a20.com'));
  assert.equal(history[0].record.domain, 'a20.com');
  assert.equal(history.length, HISTORY_LIMIT);
  assert.deepEqual(cleanHistory([null, 5, {}, { ...entry('b.com'), savedAt: 'x' }, { ...entry('c.com'), record: null }]), []);
  assert.deepEqual(cleanHistory('broken'), []);
});

test('undo brings removed lookups back but never replaces a newer one', () => {
  const entry = (domain, minute, engine = 'b2b') => ({
    engine, record: { domain, version: minute }, savedAt: new Date(Date.UTC(2026, 11, 24, 0, minute)).toISOString(),
  });
  const removed = [entry('a.com', 1), entry('b.com', 2)];
  const history = [entry('a.com', 4), entry('c.com', 3)];
  assert.deepEqual(stillRemoved(history, removed), [removed[1]]);
  assert.deepEqual(stillRemoved([entry('a.com', 4)], [removed[0]]), []);
  assert.deepEqual(restoreEntries(history, removed).map(({ record: item }) => [item.domain, item.version]), [['a.com', 4], ['c.com', 3], ['b.com', 2]]);
  assert.equal(restoreEntries(history, [entry('a.com', 1, 'shopify')]).length, 3);

  const full = Array.from({ length: HISTORY_LIMIT }, (_, index) => entry(`d${index}.com`, 10 + index));
  assert.equal(restoreEntries(full, [entry('e.com', 40)]).length, HISTORY_LIMIT);
});

test('private mailboxes are left out of a list, company addresses and bare domains stay', () => {
  const list = parseDomainList('kim@gmail.com, sales@stripe.com; lee@naver.com naver.com mailto:park@hanmail.net');
  assert.deepEqual(list.domains, ['stripe.com', 'naver.com']);
  assert.deepEqual(list.personal, ['kim@gmail.com', 'lee@naver.com', 'mailto:park@hanmail.net']);
  assert.deepEqual(list.rejected, []);
  assert.equal(personalMailDomain(' Kim@Gmail.com '), 'gmail.com');
  for (const other of ['gmail.com', 'https://gmail.com/', 'kim@monami.com', 'https://medium.com/@kim', '', null]) assert.equal(personalMailDomain(other), null, String(other));
});

// The parts of a real answer for a company without a readable job board.
const unread = {
  domain: 'a.com', status: 'ok', targetPersona: 'general_b2b', buyingIntentScore: 6, buyingIntentTier: 'cold', hiringAtsProvider: null,
  matchConfidence: 'none', openRolesTotal: 0, openRolesLast30d: 0, hiringEngineeringAi: 0, dmarcPolicy: 'none', emailProvider: 'Microsoft 365',
};

test('a company without a readable job board is missing data, not a cold company with 0 jobs', () => {
  assert.equal(hasJobBoard(unread), false);
  assert.equal(shownTier('b2b', unread, 'cold'), 'thin');
  assert.equal(shownTier('b2b', unread, 'nurture'), 'thin');
  assert.equal(shownTier('b2b', unread, 'warm'), 'warm');
  const emptyBoard = { ...unread, hiringAtsProvider: 'lever' };
  assert.equal(shownTier('b2b', emptyBoard, 'cold'), 'cold');
  assert.equal(shownTier('shopify', { domain: 'a.com' }, 'cold'), 'cold');
  assert.equal(sheetRecord('b2b', unread).openRolesTotal, null);
  assert.equal(sheetRecord('b2b', emptyBoard).openRolesTotal, 0);
  assert.equal(sheetRecord('shopify', { domain: 'a.com', outOfStockRatePct: 0 }).outOfStockRatePct, null);
  assert.equal(unread.openRolesTotal, 0); // the record itself keeps the API's value
});

test('isBoardRepublished marks boards where every post looks new', () => {
  assert.deepEqual(['stripe.com', 'vercel.com', 'figma.com'].map((domain) => isBoardRepublished(record(domain))), [true, true, false]);
  assert.equal(isBoardRepublished({ openRolesTotal: 3, openRolesLast30d: 3 }), false);
  assert.equal(isBoardRepublished(unread), false);
});

test('toolsByUse files each tool by its use, once, wherever the API saw it', () => {
  const groups = (item) => Object.fromEntries(toolsByUse(item).map(({ id, tools }) => [id, tools]));
  assert.deepEqual(groups(record('figma.com')).toolsBilling, ['Stripe']);
  assert.deepEqual(groups({ verifiedSaasVendors: ['HubSpot', 'Zoom'] }).toolsMarketing, ['HubSpot']);
  assert.deepEqual(groups({ verifiedSaasVendors: ['HubSpot'], crmMarketingStack: ['HubSpot'] }).toolsMarketing, ['HubSpot']);
  for (const domain of ['figma.com', 'linear.app', 'vercel.com', 'stripe.com', 'notion.so']) {
    const item = record(domain);
    const all = [...new Set([item.verifiedSaasVendors, item.crmMarketingStack, item.billingStack, item.authSsoStack, item.cloudInfraStack].flat())];
    assert.deepEqual(toolsByUse(item).flatMap(({ tools }) => tools).sort(), all.sort(), domain);
  }
});

test('every talking point says what it means before the technical name', () => {
  const ids = new Set();
  const check = (item) => {
    for (const persona of ['general_b2b', 'dev_ai_tools', 'sales_gtm_agency', 'security_grc']) {
      for (const pitch of scoreAccount(item, persona).pitches) {
        ids.add(pitch.id);
        for (const lang of ['ko', 'en']) {
          const line = talkingPoint(pitch, lang);
          assert.doesNotMatch(line, /undefined|null|NaN/, line);
          assert.doesNotMatch(line.replace(/\([^)]*\)/g, ''), /DMARC|llms\.txt|agent-card|GTM|Trust Center/, line);
        }
      }
    }
  };
  for (const domain of ['notion.so', 'figma.com', 'linear.app', 'vercel.com', 'stripe.com']) check(record(domain));
  check(unread);
  check({ ...unread, dmarcPolicy: 'missing', pricingMotion: 'enterprise_sales_led' });
  assert.ok(ids.has('dmarcOpener') && ids.has('aiGap') && ids.has('noTrustCenter') && ids.has('gtmGap'));
});
