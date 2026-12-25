// Draws one record. The home page reuses the smaller parts to show what each signal looks like.

import {
  JOB_BOARDS, departmentCounts, hasCatalog, hasJobBoard, isBoardRepublished, isDiagnostic, number, recordName, scoreRecord, shopifyApps, shownTier,
  textList, toolsByUse,
} from '../domain/records.js';
import { scoreAccount, TIERS } from '../domain/scoring.js';
import { pitchText, ruleText, talkingPoint } from '../i18n/score-text.js';
import { h, safeLink } from './dom.js';
import { currentLang, formatDate, t } from './language.js';

const DMARC = { reject: 'dmarcReject', quarantine: 'dmarcQuarantine', none: 'dmarcNone', missing: 'dmarcMissing' };

const chips = (items) =>
  items.length > 0
    ? h('ul', { class: 'chips' }, items.map((item) => h('li', {}, item)))
    : h('span', { class: 'is-missing' }, t('noneFound'));

const yesNo = (value) => h('span', { class: value ? 'is-yes' : 'is-missing' }, t(value ? 'yes' : 'no'));

const known = (key) => (t(key) === key ? String(key ?? t('unknown')).replace(/_/g, ' ') : t(key));

const factList = (rows) =>
  h('dl', { class: 'facts' }, rows.map(([label, value]) => h('div', {}, h('dt', {}, label), h('dd', {}, value))));

const block = (title, ...children) => h('section', { class: 'record-block' }, h('h3', {}, title), children);

const stat = (value, label) => h('p', { class: 'stat' }, h('strong', {}, value), ' ', h('span', {}, label));

const meter = (share) => h('span', { class: 'meter', style: { '--share': `${Math.min(100, Math.max(0, share))}%` } });

export function tierTag(tier) {
  return h('span', { class: 'tier-tag', 'data-tier': tier }, known(tier));
}

/** Labels, counts and bars, scaled to the largest row. */
function barRows(rows) {
  const largest = Math.max(1, ...rows.map((row) => row.value));
  return h(
    'ul',
    { class: 'bars' },
    rows.map((row) =>
      h('li', {}, h('span', { class: 'bar-label' }, row.label), meter((row.value / largest) * 100), h('span', { class: 'bar-value' }, row.text)),
    ),
  );
}

export function hiringBars(record, limit = 8) {
  const rows = departmentCounts(record).slice(0, limit);
  return barRows(rows.map(({ id, count }) => ({ label: t(id), value: count, text: String(count) })));
}

export function latestRoles(record, limit) {
  const listed = record.details?.hiring?.sampleRoles;
  const roles = Array.isArray(listed) ? listed.filter((role) => typeof role?.title === 'string') : [];
  if (roles.length === 0) return null;
  return h(
    'div',
    { class: 'roles' },
    h('h4', {}, t('latestRoles')),
    h('ul', {}, roles.slice(0, limit).map((role) => {
      const url = safeLink(role.url);
      const title = url
        ? h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, role.title)
        : h('span', {}, role.title);
      const meta = [role.location, formatDate(role.publishedAt)].filter(Boolean).join(', ');
      return h('li', {}, title, h('span', {}, meta));
    })),
  );
}

export function breakdown(result) {
  const lang = currentLang();
  if (result.rules.length === 0) return h('p', { class: 'fine' }, t('noRules'));
  return barRows(result.rules.map((rule) => ({
    label: ruleText(rule.signal, lang, rule.reason),
    value: number(rule.points),
    text: t('points', { points: number(rule.points) }),
  })));
}

/** Score on a 0 to 100 line with the points where one tier ends and the next begins. */
export function scoreLine(score) {
  return h(
    'div',
    { class: 'score-line', style: { '--score': `${score}%` }, 'aria-hidden': 'true' },
    h('span', { class: 'score-dot' }),
    TIERS.filter((tier) => tier.from > 0).map((tier) => h('span', { class: 'score-tick', style: { '--at': `${tier.from}%` } }, String(tier.from))),
  );
}

export const stackFacts = (record) => factList(toolsByUse(record).map(({ id, tools }) => [t(id), chips(tools)]));

/** What the DMARC setting does to a forged email, with the technical value behind it. */
export function dmarcText(policy) {
  return Object.hasOwn(DMARC, policy ?? '') ? t(DMARC[policy]) : t('unknown');
}

const pricingRow = (record) => [t('pricingModel'), known(record.pricingMotion)];
const crawlerRow = (record) => [t('aiCrawlers'), known(record.robotsAiCrawlerPolicy)];

export const trustFacts = (record, extraRows = []) => factList([
  [t('certifications'), chips(textList(record.complianceCertifications))],
  [t('trustCenter'), record.hasTrustCenter ? h('span', { class: 'is-yes' }, record.trustCenterVendor ?? t('selfHosted')) : yesNo(false)],
  [t('dmarc'), dmarcText(record.dmarcPolicy)],
  [t('spf'), yesNo(record.hasSpf)],
  [t('emailProvider'), record.emailProvider ?? h('span', { class: 'is-missing' }, t('unknown'))],
  ...extraRows,
]);

/** The trust facts with the two commercial facts that the home page tile also names. */
export const trustTileFacts = (record) => trustFacts(record, [pricingRow(record), crawlerRow(record)]);

const commercialFacts = (record) => factList([
  pricingRow(record),
  [t('freeTrial'), yesNo(record.hasFreeTrial)],
  [t('llmsTxt'), yesNo(record.hasLlmsTxt)],
  [t('securityTxt'), yesNo(record.hasSecurityTxt)],
  [t('agentCard'), yesNo(record.hasAgentCard)],
  crawlerRow(record),
]);

function hiringBlock(record) {
  const board = record.hiringAtsProvider;
  if (!hasJobBoard(record)) {
    const careers = safeLink(record.details?.keyPages?.careers);
    return h('section', { class: 'record-block record-block-wide' },
      h('h3', {}, t('hiring')),
      h('p', {}, t('noBoard')),
      h('p', { class: 'fine' }, t('boardsChecked', { boards: JOB_BOARDS.join(', ') })),
      careers && h('a', { class: 'text-link', href: careers, target: '_blank', rel: 'noopener noreferrer' }, t('openCareers')));
  }
  const provider = typeof board === 'string' && board ? board.charAt(0).toUpperCase() + board.slice(1) : t('unknown');
  const remote = record.details?.hiring?.remoteRolesCount;
  return h(
    'section',
    { class: 'record-block record-block-wide' },
    h('h3', {}, t('hiring')),
    h('p', { class: 'fine' }, t(record.matchConfidence === 'verified_link' ? 'boardVerified' : 'boardInferred', { provider })),
    h(
      'div',
      { class: 'stats' },
      stat(String(number(record.openRolesTotal)), t('openRoles')),
      stat(String(number(record.openRolesLast30d)), t('recentRoles')),
      Number.isFinite(remote) && stat(String(remote), t('remoteRoles')),
    ),
    isBoardRepublished(record) && h('p', { class: 'notice' }, t('boardRepublished')),
    h('div', { class: 'split' }, hiringBars(record), latestRoles(record, 4)),
  );
}

/** The API's own lines are short and technical. Ours say the same in plain words, but only when our rules produce exactly those lines. */
function angleLines(engine, record, result, lang) {
  if (!result.angles) return result.pitches.map((pitch) => talkingPoint(pitch, lang));
  if (engine !== 'b2b') return result.angles;
  const { pitches } = scoreAccount(record, record.targetPersona);
  const isSame = pitches.map(pitchText).join('\n') === result.angles.join('\n');
  return isSame ? pitches.map((pitch) => talkingPoint(pitch, lang)) : result.angles;
}

function anglesBlock(engine, record, result) {
  const lang = currentLang();
  const lines = angleLines(engine, record, result, lang);
  const isUntranslated = lang === 'ko' && lines === result.angles && lines.length > 0;
  return h(
    'section',
    { class: 'record-block record-block-wide angles' },
    h('h3', {}, t('angles')),
    lines.length > 0 ? h('ul', {}, lines.map((line) => h('li', {}, line))) : h('p', { class: 'is-missing' }, t('noAngles')),
    isUntranslated && h('p', { class: 'fine' }, t('anglesEnglish')),
  );
}

function money(amount, currency) {
  if (!Number.isFinite(amount)) return h('span', { class: 'is-missing' }, t('noneFound'));
  const text = amount.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 });
  return currency ? `${text} ${currency}` : text;
}

function shopifyBlocks(record) {
  const outOfStock = number(record.outOfStockRatePct);
  const leaks = textList(record.revenueLeaks);
  const read = (value) => (hasCatalog(record) ? value : h('span', { class: 'is-missing' }, t('notRead')));
  return [
    h(
      'section',
      { class: 'record-block record-block-wide' },
      h('h3', {}, t('catalog')),
      h(
        'div',
        { class: 'stats' },
        stat(String(number(record.sampledProductCount)), t('sampledProducts')),
        Number.isFinite(record.avgProductPrice) && stat(money(record.avgProductPrice, record.storeCurrency), t('averagePrice')),
      ),
      h(
        'div',
        { class: 'split' },
        factList([
          [t('outOfStock'), read(h('span', { class: 'with-meter' }, `${outOfStock}%`, meter(outOfStock)))],
          [t('missingAlt'), read(String(number(record.missingAltImagesCount)))],
          [t('thinDescriptions'), read(String(number(record.thinDescriptionsCount)))],
        ]),
        h('div', { class: 'leaks' }, h('h4', {}, t('leaks')),
          leaks.length > 0 ? h('ul', {}, leaks.map((leak) => h('li', {}, leak))) : h('p', { class: 'is-missing' }, t('noLeaks'))),
      ),
    ),
    block(t('apps'), factList(shopifyApps(record).map(({ id, apps }) => [t(id), chips(apps)]))),
    block(t('policies'), factList([
      [t('freeShipping'), money(record.freeShippingThreshold, record.storeCurrency)],
      [t('returnWindow'), Number.isFinite(record.returnWindowDays) ? t('days', { count: record.returnWindowDays }) : h('span', { class: 'is-missing' }, t('noneFound'))],
      [t('freeReturns'), yesNo(record.hasFreeReturns)],
      [t('restockingFee'), yesNo(record.hasRestockingFee)],
      [t('international'), yesNo(record.offersInternationalShipping)],
      [t('payments'), chips(textList(record.paymentBnplMethods))],
      [t('platform'), `${known(record.platform)}${record.isShopifyPlus ? ' Plus' : ''}`],
      [t('storeCountry'), [record.storeCountry, record.storeCurrency].filter(Boolean).join(', ') || t('unknown')],
    ])),
  ];
}

function scorePanel(engine, record, persona, result) {
  const tier = shownTier(engine, record, result.tier);
  const note = engine === 'shopify'
    ? t('shopifyPersonaNote', { persona: known(record.targetPersona) })
    : t(result.source === 'api' ? 'scoredByApi' : 'scoredHere');
  return h(
    'div',
    { class: 'score-panel', 'data-tier': tier },
    h('p', { class: 'score', 'aria-label': t('scoreOf', { score: result.score }) },
      h('strong', {}, String(result.score)), h('span', {}, '/ 100'), tierTag(tier)),
    scoreLine(result.score),
    tier === 'thin' && h('p', { class: 'notice' }, t('thinScore')),
    h('h3', {}, t('whyScore')),
    breakdown(result),
    result.total > 100 && h('p', { class: 'fine' }, t('capped', { total: result.total })),
    h('p', { class: 'fine' }, note),
  );
}

function diagnosticView(record) {
  return h(
    'div',
    { class: 'no-record' },
    h('h3', {}, t('noRecordTitle')),
    h('p', {}, t(record.status)),
    typeof record.errorReason === 'string' && h('p', { class: 'fine' }, t('apiReason', { reason: record.errorReason })),
    h('p', { class: 'fine' }, t('noRecordCost')),
  );
}

export function recordHeading(entry) {
  const { record, isSample, savedAt } = entry;
  return {
    name: recordName(record),
    meta: [
      recordName(record) === record.domain ? null : record.domain,
      t(isSample ? 'sampleOn' : 'liveOn', { date: formatDate(savedAt, !isSample) }),
    ].filter(Boolean).join(' · '),
  };
}

export function recordBody({ engine, record }, persona) {
  if (isDiagnostic(record)) return diagnosticView(record);
  const result = scoreRecord(engine, record, persona);
  const blocks = engine === 'shopify'
    ? shopifyBlocks(record)
    : [hiringBlock(record), block(t('stack'), stackFacts(record), h('p', { class: 'fine' }, t('stackSource'))), block(t('trust'), trustFacts(record)), h('section', { class: 'record-block record-block-wide' }, h('h3', {}, t('commercial')), commercialFacts(record))];
  return h(
    'div',
    { class: 'record' },
    scorePanel(engine, record, persona, result),
    h('div', { class: 'record-blocks' },
      record.status === 'partial' && h('p', { class: 'notice' }, t('partial')),
      anglesBlock(engine, record, result), blocks),
  );
}

/** Shown when a shared link names a domain that was never looked up in this browser. */
export function notSavedBody() {
  return h('div', { class: 'no-record' }, h('h3', {}, t('linkNoRecordTitle')), h('p', {}, t('linkNoRecordText')));
}

export function skeletonBody() {
  const bones = (count) => Array.from({ length: count }, () => h('span', { class: 'bone' }));
  return h('div', { class: 'record is-loading', 'aria-hidden': 'true' },
    h('div', { class: 'score-panel' }, bones(6)), h('div', { class: 'record-blocks' }, h('div', { class: 'record-block record-block-wide' }, bones(8))));
}

/** JSON as the API sends it. Rescored records carry the persona and score that are on screen. */
export function recordJson({ engine, record }, persona) {
  if (engine === 'shopify' || isDiagnostic(record)) return JSON.stringify(record, null, 2);
  const result = scoreRecord(engine, record, persona);
  if (result.source === 'api') return JSON.stringify(record, null, 2);
  const { details, ...flat } = record;
  // The old breakdown explains another persona's score, so it is left out.
  const { scoreBreakdown, ...facts } = details ?? {};
  return JSON.stringify({
    ...flat,
    targetPersona: persona,
    buyingIntentScore: result.score,
    buyingIntentTier: result.tier,
    topPitchAngles: result.pitches.map(pitchText),
    ...(details && { details: facts }),
  }, null, 2);
}
