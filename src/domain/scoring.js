// Browser copy of the API's B2B scoring rules (src/scoring/intentScorer.ts in the API repository).
// It returns rule ids and numbers only; src/i18n/score-text.js turns them into sentences.
// tests/domain.test.mjs compares it with recorded API answers for two personas. Ids of rules that no
// recording contains are ours, so they are never written into exported JSON.

export const DNS_BILLING_VENDORS = new Set(['Stripe', 'Paddle', 'Chargebee', 'Recurly', 'Adyen']);
export const DNS_GTM_VENDORS = new Set([
  'HubSpot', 'Salesforce', 'Marketo', 'Klaviyo', 'Intercom', 'Zendesk', 'Customer.io', 'Mailchimp', 'Brevo',
]);

export const PERSONAS = {
  b2b: ['dev_ai_tools', 'general_b2b', 'sales_gtm_agency', 'security_grc'],
  shopify: ['cro_agency', 'general_dtc', 'email_sms_agency', 'logistics_returns_sales', 'payments_bnpl_sales'],
};

export const TIERS = [
  { id: 'hot', from: 70 },
  { id: 'warm', from: 45 },
  { id: 'nurture', from: 20 },
  { id: 'cold', from: 0 },
];

export function tierOf(score) {
  return TIERS.find((tier) => score >= tier.from).id;
}

const list = (value) => (Array.isArray(value) ? value : []);

function withDnsVendors(stack, vendors, wanted) {
  return [...new Set([...list(stack), ...list(vendors).filter((name) => wanted.has(name))])].sort();
}

/** The oldest samples carry these two flags directly; full records list the pages that were found. */
function siteFlags(account) {
  const pages = account.details?.keyPages ?? {};
  return {
    docs: account.hasDocsOrGithub ?? Boolean(pages.docs || account.githubUrl),
    integrations: account.hasIntegrations ?? Boolean(pages.integrations),
  };
}

export function scoreAccount(account, persona) {
  const rules = [];
  const pitches = [];
  const add = (signal, points, data = {}) => rules.push({ signal, points, data });
  const pitch = (id, data = {}) => pitches.push({ id, data });

  const openRoles = account.openRolesTotal ?? 0;
  const recentRoles = account.openRolesLast30d ?? 0;
  const engineering = account.hiringEngineeringAi ?? 0;
  const sales = account.hiringSalesGtm ?? 0;
  const marketing = account.hiringMarketing ?? 0;
  const security = account.hiringSecurityGrc ?? 0;
  const provider = typeof account.hiringAtsProvider === 'string' ? account.hiringAtsProvider : null;
  const certs = list(account.complianceCertifications);
  const motion = account.pricingMotion ?? 'unknown';
  const email = typeof account.emailProvider === 'string' ? account.emailProvider : '';
  const weakDmarc = account.dmarcPolicy === 'missing' || account.dmarcPolicy === 'none';
  const billing = withDnsVendors(account.billingStack, account.verifiedSaasVendors, DNS_BILLING_VENDORS);
  const gtm = withDnsVendors(account.crmMarketingStack, account.verifiedSaasVendors, DNS_GTM_VENDORS);
  const site = siteFlags(account);

  // Rules every persona shares.
  if (openRoles >= 1) add('active_hiring_scale', openRoles >= 10 ? 22 : openRoles >= 3 ? 14 : 7, { openRoles });
  if (recentRoles >= 3) {
    add('recent_hiring_velocity', 10, { recentRoles });
    pitch('velocity', { recentRoles, openRoles });
  }
  if (['self_serve', 'freemium', 'usage_based'].includes(motion)) add('plg_pricing_motion', 10, { motion });
  else if (motion === 'enterprise_sales_led') add('enterprise_pricing_motion', 12, { motion });
  if (billing.length > 0) add('billing_stack', 8, { vendors: billing });
  if (email === 'Google Workspace' || email === 'Microsoft 365') add('business_email', 6, { email });
  else if (email.includes('Enterprise Email Security')) add('business_email', 10, { email });
  const tools = new Set([
    ...list(account.crmMarketingStack), ...list(account.billingStack), ...list(account.cloudInfraStack),
    ...list(account.authSsoStack), ...list(account.verifiedSaasVendors),
  ]).size;
  if (tools >= 2) add('mature_saas_stack', tools >= 5 ? 10 : 5, { tools });

  if (persona === 'dev_ai_tools') {
    if (engineering >= 1) add('engineering_ai_expansion', engineering >= 3 ? 18 : 10, { engineering });
    if (engineering >= 3) pitch('engineering', { engineering, provider });
    if (site.docs) add('developer_docs', 10);
    if (account.hasLlmsTxt || account.hasAgentCard) {
      add('agentic_web_adopter', 8);
      pitch('aiAdopter');
    } else {
      pitch('aiGap');
    }
  } else if (persona === 'sales_gtm_agency') {
    if (sales + marketing >= 2) {
      add('gtm_team_expansion', 16, { sales, marketing });
      pitch('gtmTeam', { sales, marketing });
    }
    if (gtm.length === 0) {
      add('gtm_tool_gap', 14);
      pitch('gtmGap');
    } else {
      add('gtm_tools_in_use', 10, { vendors: gtm });
      pitch('gtmTools', { vendors: gtm.slice(0, 3) });
    }
    if (!account.hasLlmsTxt) {
      add('missing_llms_txt', 6);
      pitch('llmsGap');
    }
  } else if (persona === 'security_grc') {
    if (security >= 1) {
      add('security_hiring', 18, { security });
      pitch('securityHiring', { security });
    }
    if (weakDmarc) {
      add('weak_dmarc', 14, { policy: account.dmarcPolicy });
      pitch('dmarcSecurity', { policy: account.dmarcPolicy });
    }
    if (!account.hasTrustCenter && motion === 'enterprise_sales_led') {
      add('no_trust_center', 14);
      pitch('noTrustCenter');
    } else if (account.hasTrustCenter) {
      add('active_trust_program', 10);
      pitch('trustCenter', { vendor: account.trustCenterVendor ?? null, certs });
    }
    if (!account.hasSecurityTxt) add('no_security_txt', 4);
  } else {
    if (sales >= 1 || engineering >= 2) {
      add('core_team_expansion', 14, { engineering, sales });
      pitch('headcount', { engineering, sales });
    }
    if (account.hasTrustCenter || certs.length > 0) add('trust_or_certifications', 10);
    if (site.integrations || site.docs) add('integrations_or_docs', 6);
    if (weakDmarc) pitch('dmarcOpener', { policy: account.dmarcPolicy });
  }

  if (pitches.length < 2 && certs.length > 0) pitch('certified', { certs });
  if (pitches.length < 2 && motion !== 'unknown') pitch('motion', { motion });

  const total = rules.reduce((sum, rule) => sum + rule.points, 0);
  const score = Math.min(100, total);
  return { score, total, tier: tierOf(score), rules, pitches: pitches.slice(0, 3) };
}
