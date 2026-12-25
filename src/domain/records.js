// Reads an API record (live, saved or sample) without trusting any field to be present.

import { DNS_BILLING_VENDORS, DNS_GTM_VENDORS, scoreAccount } from './scoring.js';

const NO_RECORD = new Set(['invalid_domain', 'blocked_unsafe_target', 'unreachable']);
export const textList = (value) => (Array.isArray(value) ? value.filter((item) => typeof item === 'string') : []);
export const number = (value) => (Number.isFinite(value) ? value : 0);

export const DEPARTMENTS = [
  'engineering_ai', 'sales_gtm', 'operations_finance', 'marketing',
  'security_compliance', 'product_design', 'data_analytics', 'other',
];

/** The only systems the API reads job posts from. */
export const JOB_BOARDS = [
  'Greenhouse', 'Lever', 'Ashby', 'SmartRecruiters', 'Recruitee', 'Workable', 'Breezy', 'Teamtailor', 'BambooHR',
];

/** Without a job board the API answers 0 open roles, which means "not found", not "not hiring". */
export function hasJobBoard(record) {
  return (typeof record.hiringAtsProvider === 'string' && record.hiringAtsProvider !== '') || number(record.openRolesTotal) > 0;
}

/** Every post carries a fresh date, so the 30-day number says that the board was republished, not that hiring grew. */
export function isBoardRepublished(record) {
  const total = number(record.openRolesTotal);
  return total >= 10 && number(record.openRolesLast30d) >= total;
}

/** Without sampled products the catalog numbers are 0 because nothing was read. */
export const hasCatalog = (record) => number(record.sampledProductCount) > 0;

/** The tier to show. A low score that lacks all hiring points is missing data, not a cold company. */
export function shownTier(engine, record, tier) {
  const isLow = tier === 'cold' || tier === 'nurture';
  return engine === 'b2b' && isLow && !hasJobBoard(record) ? 'thin' : tier;
}

// What each DNS-verified tool is for. The API files some of them by where it saw them, not by use.
const MARKETING = new Set([...DNS_GTM_VENDORS, 'Ahrefs', 'Meta Business', 'Pardot']);
const SIGN_IN = new Set(['1Password', 'Auth0', 'Duo', 'JumpCloud', 'Okta', 'OneLogin']);

/** All tools of a company grouped by what they are used for. Every tool appears once. */
export function toolsByUse(record) {
  const dns = textList(record.verifiedSaasVendors);
  const seen = new Set();
  const group = (id, tools) => ({
    id,
    tools: tools.filter((tool) => !seen.has(tool.toLowerCase()) && seen.add(tool.toLowerCase())),
  });
  return [
    group('toolsMarketing', [...textList(record.crmMarketingStack), ...dns.filter((tool) => MARKETING.has(tool))]),
    group('toolsBilling', [...textList(record.billingStack), ...dns.filter((tool) => DNS_BILLING_VENDORS.has(tool))]),
    group('toolsSignIn', [...textList(record.authSsoStack), ...dns.filter((tool) => SIGN_IN.has(tool))]),
    group('toolsWeb', textList(record.cloudInfraStack)),
    group('toolsOther', dns),
  ];
}

/** True when the API answered but has nothing to score. These rows cost 0 credits. */
export function isDiagnostic(record) {
  return NO_RECORD.has(record?.status);
}

/**
 * Score for the chosen persona. A record that the API already scored for this persona keeps the
 * API's numbers; any other B2B combination is worked out here with the same rules.
 */
export function scoreRecord(engine, record, persona) {
  if (engine === 'shopify') return fromApi(record.opportunityScore, record.opportunityTier, record);
  if (record.targetPersona === persona && Number.isFinite(record.buyingIntentScore)) {
    const result = fromApi(record.buyingIntentScore, record.buyingIntentTier, record);
    return { ...result, rules: withKnownIds(result.rules, scoreAccount(record, persona).rules) };
  }
  return { ...scoreAccount(record, persona), source: 'browser' };
}

/**
 * The API names some rules differently from the browser copy. When both list the same points in the
 * same order they are the same rules, so ours name them and the visitor gets translated labels.
 */
function withKnownIds(rules, own) {
  const isSame = rules.length === own.length && rules.every((rule, index) => number(rule.points) === own[index].points);
  return isSame ? rules.map((rule, index) => ({ ...rule, signal: own[index].signal })) : rules;
}

function fromApi(score, tier, record) {
  const breakdown = Array.isArray(record.details?.scoreBreakdown) ? record.details.scoreBreakdown : [];
  const rules = breakdown.filter((rule) => rule && typeof rule.signal === 'string');
  return {
    score: number(score),
    tier: typeof tier === 'string' ? tier : 'cold',
    total: rules.reduce((sum, rule) => sum + number(rule.points), 0),
    rules,
    angles: textList(record.topPitchAngles),
    source: 'api',
  };
}

/** Open roles per department, largest first. The oldest samples only list four departments. */
export function departmentCounts(record) {
  const detailed = record.details?.hiring?.departments;
  const counts = detailed ?? {
    engineering_ai: record.hiringEngineeringAi,
    sales_gtm: record.hiringSalesGtm,
    security_compliance: record.hiringSecurityGrc,
    marketing: record.hiringMarketing,
  };
  const rows = DEPARTMENTS.map((id) => ({ id, count: number(counts[id]) }));
  if (!detailed) {
    const known = rows.reduce((sum, row) => sum + row.count, 0);
    rows.at(-1).count = Math.max(0, number(record.openRolesTotal) - known);
  }
  return rows.filter((row) => row.count > 0).sort((a, b) => b.count - a.count);
}

export function shopifyApps(record) {
  return [
    ['email', record.emailSmsApps],
    ['reviews', record.reviewsApps],
    ['returns', record.returnsPostPurchaseApps],
    ['loyalty', record.subscriptionLoyaltyApps],
    ['helpdesk', record.helpdeskApps],
    ['analytics', record.adsAnalyticsApps],
  ].map(([id, apps]) => ({ id, apps: textList(apps) }));
}

export const recordName = (record) => record.companyName || record.storeName || record.domain;

const HIRING_COUNTS = [
  'openRolesTotal', 'openRolesLast30d', 'hiringEngineeringAi', 'hiringSalesGtm', 'hiringSecurityGrc', 'hiringMarketing',
];
const CATALOG_COUNTS = ['outOfStockRatePct', 'missingAltImagesCount', 'thinDescriptionsCount'];

/** A record for the spreadsheet: counts that could not be read are empty cells, never a 0 that looks like a finding. */
export function sheetRecord(engine, record) {
  const isRead = engine === 'b2b' ? hasJobBoard(record) : hasCatalog(record);
  if (isRead) return record;
  const unread = engine === 'b2b' ? HIRING_COUNTS : CATALOG_COUNTS;
  return { ...record, ...Object.fromEntries(unread.map((name) => [name, null])) };
}

export const COLUMNS = {
  b2b: [
    'domain', 'companyName', 'status', 'targetPersona', 'buyingIntentScore', 'buyingIntentTier', 'hiringAtsProvider',
    'matchConfidence', 'openRolesTotal', 'openRolesLast30d', 'hiringEngineeringAi', 'hiringSalesGtm',
    'hiringSecurityGrc', 'hiringMarketing', 'pricingMotion', 'hasFreeTrial', 'hasTrustCenter', 'trustCenterVendor',
    'complianceCertifications', 'emailProvider', 'hasSpf', 'dmarcPolicy', 'cloudInfraStack', 'verifiedSaasVendors',
    'hasLlmsTxt', 'hasAgentCard', 'hasSecurityTxt', 'robotsAiCrawlerPolicy', 'topPitchAngles', 'auditedAt',
  ],
  shopify: [
    'domain', 'storeName', 'status', 'targetPersona', 'opportunityScore', 'opportunityTier', 'platform',
    'isShopifyPlus', 'storeCurrency', 'storeCountry', 'sampledProductCount', 'avgProductPrice', 'outOfStockRatePct',
    'missingAltImagesCount', 'thinDescriptionsCount', 'freeShippingThreshold', 'returnWindowDays', 'hasFreeReturns',
    'emailSmsApps', 'reviewsApps', 'returnsPostPurchaseApps', 'subscriptionLoyaltyApps', 'helpdeskApps',
    'adsAnalyticsApps', 'paymentBnplMethods', 'revenueLeaks', 'topPitchAngles', 'auditedAt',
  ],
};
