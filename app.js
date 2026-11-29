// Real live-verified Apify dataset snapshots captured 2026-11-29
const VERIFIED_ACCOUNTS = {
  'linear.app': {
    domain: 'linear.app',
    companyName: 'Linear',
    status: 'ok',
    hiringAtsProvider: 'ashby',
    matchConfidence: 'inferred_slug',
    openRolesTotal: 30,
    openRolesLast30d: 3,
    hiringEngineeringAi: 10,
    hiringSalesGtm: 14,
    hiringSecurityGrc: 0,
    hiringMarketing: 2,
    pricingMotion: 'self_serve',
    hasFreeTrial: false,
    hasTrustCenter: true,
    trustCenterVendor: null,
    complianceCertifications: ['GDPR', 'HIPAA', 'ISO 27001', 'SOC 2 Type II'],
    emailProvider: 'Google Workspace',
    hasSpf: true,
    dmarcPolicy: 'reject',
    crmMarketingStack: [],
    billingStack: [],
    cloudInfraStack: ['Cloudflare', 'Next.js'],
    authSsoStack: [],
    verifiedSaasVendors: [
      'Amazon SES',
      'Apple Business',
      'DocuSign',
      'Google Workspace / Search Console',
      'HubSpot',
      'Linear',
      'Microsoft 365',
      'Notion',
      'OpenAI',
      'Postmark',
      'Slack',
      'Stripe',
      'Zoom',
    ],
    hasLlmsTxt: true,
    hasAgentCard: false,
    hasSecurityTxt: true,
    robotsAiCrawlerPolicy: 'allow_all',
    hasDocsOrGithub: true,
    hasIntegrations: true,
    auditedAt: '2026-11-29T09:09:24Z',
  },
  'vercel.com': {
    domain: 'vercel.com',
    companyName: 'Vercel',
    status: 'ok',
    hiringAtsProvider: 'greenhouse',
    matchConfidence: 'inferred_slug',
    openRolesTotal: 85,
    openRolesLast30d: 85,
    hiringEngineeringAi: 22,
    hiringSalesGtm: 21,
    hiringSecurityGrc: 7,
    hiringMarketing: 6,
    pricingMotion: 'usage_based',
    hasFreeTrial: true,
    hasTrustCenter: true,
    trustCenterVendor: null,
    complianceCertifications: ['GDPR', 'HIPAA', 'ISO 27001', 'ISO 42001', 'PCI DSS', 'SOC 2'],
    emailProvider: 'Google Workspace',
    hasSpf: true,
    dmarcPolicy: 'quarantine',
    crmMarketingStack: [],
    billingStack: [],
    cloudInfraStack: ['Next.js', 'Vercel'],
    authSsoStack: [],
    verifiedSaasVendors: [
      'Ahrefs',
      'Amazon SES',
      'Apple Business',
      'DocuSign',
      'Google Workspace / Search Console',
      'Microsoft 365',
      'OpenAI',
      'Postmark',
      'Salesforce',
      'SendGrid',
      'Stripe',
      'Zoom',
    ],
    hasLlmsTxt: true,
    hasAgentCard: false,
    hasSecurityTxt: true,
    robotsAiCrawlerPolicy: 'allow_all',
    hasDocsOrGithub: true,
    hasIntegrations: true,
    auditedAt: '2026-11-29T09:09:24Z',
  },
  'stripe.com': {
    domain: 'stripe.com',
    companyName: 'Stripe',
    status: 'ok',
    hiringAtsProvider: 'greenhouse',
    matchConfidence: 'inferred_slug',
    openRolesTotal: 771,
    openRolesLast30d: 771,
    hiringEngineeringAi: 181,
    hiringSalesGtm: 219,
    hiringSecurityGrc: 22,
    hiringMarketing: 36,
    pricingMotion: 'usage_based',
    hasFreeTrial: false,
    hasTrustCenter: true,
    trustCenterVendor: null,
    complianceCertifications: ['SOC 2 Type II'],
    emailProvider: 'Google Workspace',
    hasSpf: true,
    dmarcPolicy: 'reject',
    crmMarketingStack: [],
    billingStack: [],
    cloudInfraStack: ['Next.js'],
    authSsoStack: [],
    verifiedSaasVendors: [
      'Apple Business',
      'Atlassian',
      'DocuSign',
      'Google Workspace / Search Console',
      'Linear',
      'Meta Business',
      'Microsoft 365',
      'OpenAI',
      'Postman',
      'Stripe',
    ],
    hasLlmsTxt: true,
    hasAgentCard: false,
    hasSecurityTxt: true,
    robotsAiCrawlerPolicy: 'allow_all',
    hasDocsOrGithub: true,
    hasIntegrations: false,
    auditedAt: '2026-11-29T09:09:24Z',
  },
};

const DNS_BILLING_VENDORS = new Set(['Stripe', 'Paddle', 'Chargebee', 'Recurly', 'Adyen']);
const DNS_GTM_VENDORS = new Set([
  'HubSpot',
  'Salesforce',
  'Marketo',
  'Klaviyo',
  'Intercom',
  'Zendesk',
  'Customer.io',
  'Mailchimp',
  'Brevo',
]);

const API_BASE = 'https://signalcraft-api.vercel.app';
const PAYPAL_ORDER_EMAIL = 'csk917@gmail.com';
const PACK_META = {
  pack_1k: { credits: '1,000', price: '$15', labelEn: 'Starter Pack (1,000 credits · $15)', labelKo: '스타터 팩 (1,000건 · $15)' },
  pack_5k: { credits: '5,000', price: '$65', labelEn: 'Growth Pack (5,000 credits · $65)', labelKo: '그로스 팩 (5,000건 · $65)' },
  pack_20k: { credits: '20,000', price: '$240', labelEn: 'Scale Pack (20,000 credits · $240)', labelKo: '스케일 팩 (20,000건 · $240)' },
};

const SNIPPETS = {
  curl: `# Direct REST API — No Apify account required ($0.015/domain, 0 credits on WAF/errors)
curl -X POST "https://signalcraft-api.vercel.app/api/v1/b2b/enrich" \\
  -H "Authorization: Bearer <YOUR_SIGNALCRAFT_API_KEY>" \\
  -H "Content-Type: application/json" \\
  -d '{
    "domains": ["linear.app", "vercel.com", "stripe.com"],
    "targetPersona": "dev_ai_tools"
  }'

# Same API key also works for Shopify/DTC stores:
curl -X POST "https://signalcraft-api.vercel.app/api/v1/shopify/enrich" \\
  -H "Authorization: Bearer <YOUR_SIGNALCRAFT_API_KEY>" \\
  -H "Content-Type: application/json" \\
  -d '{ "domains": ["allbirds.com", "beardbrand.com"], "targetPersona": "cro_agency" }'`,
  n8n: `{
  "name": "B2B Account Signal Enrichment (SignalCraft API -> Hot Accounts)",
  "nodes": [
    {
      "parameters": {
        "method": "POST",
        "url": "https://signalcraft-api.vercel.app/api/v1/b2b/enrich",
        "sendHeaders": true,
        "headerParameters": {
          "parameters": [
            { "name": "Authorization", "value": "=Bearer {{ $env.SIGNALCRAFT_API_KEY }}" }
          ]
        },
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "={{ JSON.stringify({ domains: ['linear.app', 'vercel.com', 'stripe.com'], targetPersona: 'dev_ai_tools' }) }}"
      },
      "name": "Enrich B2B Accounts",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [240, 300]
    },
    {
      "parameters": {
        "fieldToSplitOut": "results"
      },
      "name": "Split Enriched Accounts",
      "type": "n8n-nodes-base.splitOut",
      "typeVersion": 1,
      "position": [480, 300]
    },
    {
      "parameters": {
        "conditions": {
          "number": [
            { "value1": "={{ $json.buyingIntentScore }}", "operation": "largerEqual", "value2": 70 }
          ]
        }
      },
      "name": "Filter Hot Accounts",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2,
      "position": [720, 300]
    }
  ],
  "connections": {
    "Enrich B2B Accounts": {
      "main": [[{ "node": "Split Enriched Accounts", "type": "main", "index": 0 }]]
    },
    "Split Enriched Accounts": {
      "main": [[{ "node": "Filter Hot Accounts", "type": "main", "index": 0 }]]
    }
  }
}`,
  clay: `# Clay HTTP API Enrichment (No Apify account needed — up to 10 domains/request)
POST https://signalcraft-api.vercel.app/api/v1/b2b/enrich
Authorization: Bearer <YOUR_SIGNALCRAFT_API_KEY>
Content-Type: application/json

{
  "domains": ["{{Company Domain}}"],
  "targetPersona": "dev_ai_tools"
}

# Map flat fields from results[0] straight into Clay columns:
#   results[0].buyingIntentScore        -> Number (0-100)
#   results[0].buyingIntentTier         -> Text ("hot" | "warm" | "nurture" | "cold")
#   results[0].hiringAtsProvider        -> Text ("ashby" | "greenhouse" | "lever" | "workable" | ...)
#   results[0].matchConfidence          -> Text ("verified_link" | "inferred_slug" | "none")
#   results[0].openRolesTotal           -> Number (live open roles)
#   results[0].openRolesLast30d         -> Number (newly posted in last 30d)
#   results[0].verifiedSaasVendors      -> List (DNS/DoH verified backend SaaS)
#   results[0].trustCenterVendor        -> Text ("Vanta" | "Drata" | "SafeBase" | null)
#   results[0].complianceCertifications -> List (SOC 2 Type II, ISO 27001, HIPAA...)
#   results[0].dmarcPolicy              -> Text ("reject" | "quarantine" | "none" | "missing")
#   results[0].pricingMotion            -> Text ("freemium" | "self_serve" | "usage_based" | "enterprise_sales_led")
#   results[0].hasLlmsTxt               -> Checkbox (AI web readiness)
#   results[0].topPitchAngles[0]        -> Text (primary personalized opener)`,
  mcp: `{
  "mcpServers": {
    "apify": {
      "command": "npx",
      "args": ["-y", "@apify/actors-mcp-server"],
      "env": {
        "APIFY_TOKEN": "<YOUR_APIFY_TOKEN>",
        "ACTORS": "signalcraft-labs/b2b-account-signal-enricher"
      }
    }
  }
}`,
  chain: `{
  "sourceDatasetId": "<GOOGLE_MAPS_OR_APOLLO_DATASET_ID>",
  "targetPersona": "sales_gtm_agency",
  "maxDomains": 500,
  "maxConcurrency": 5
}`,
};

const I18N = {
  en: {
    skipToContent: 'Skip to main content',
    navLive: 'Live Output',
    navSignals: 'Signals',
    navPricing: 'Pricing',
    navIntegrations: 'Integrations',
    navFaq: 'FAQ',
    navCreator: 'Apify Profile',
    heroTitle: 'Enrich any B2B domain in one zero-proxy pass.',
    heroLead:
      'Replace four separate scrapers with one deterministic Apify Actor. Pull live ATS hiring velocity, DNS and DoH backend SaaS stacks, Trust Center certifications, pricing motion, and persona-weighted buying scores in flat Clay columns and nested JSON.',
    ctaBuyApi: 'Get API Credits ($15 / 1k)',
    ctaPrimary: 'Run on Apify',
    ctaSecondary: 'REST API, n8n & Clay',
    heroFootnote:
      'No Apify account or external API keys required for Direct REST API. Test up to 5 live domains free below. Billed only on successfully enriched domains ($0 on invalid or WAF-blocked targets).',
    trialBadge: 'Live API Tester (Free · No Signup)',
    engineB2b: 'B2B Domain',
    engineShopify: 'Shopify Store',
    trialInputLabel: 'Domain to enrich live',
    trialSubmit: 'Run live',
    trialRunning: 'Enriching...',
    trialHint: 'Calls https://signalcraft-api.vercel.app live (up to 5 free lookups/day per IP).',
    trialEmpty: 'Enter a valid domain such as notion.so or allbirds.com.',
    trialPlaceholderB2b: 'Enter any B2B domain (e.g. notion.so, figma.com)',
    trialPlaceholderShopify: 'Enter any Shopify store (e.g. allbirds.com, beardbrand.com)',
    pack1Eyebrow: 'Starter Pack',
    pack1Credits: '1,000 enrichments ($0.015 / ea)',
    pack1Desc: 'Best for Clay tables, n8n outbound batches, and trying both B2B & Shopify endpoints.',
    pack1Cta: 'Get 1,000 Credits ($15)',
    pack2Eyebrow: 'Growth Pack',
    pack2Credits: '5,000 enrichments ($0.013 / ea)',
    pack2Desc: '13% volume discount for agencies and recurring weekly lead-qualification workflows.',
    pack2Cta: 'Get 5,000 Credits ($65)',
    pack3Eyebrow: 'Scale Pack',
    pack3Credits: '20,000 enrichments ($0.012 / ea)',
    pack3Desc: '20% volume discount for high-frequency CRM syncs, AI agents, and multi-client pipelines.',
    pack3Cta: 'Get 20,000 Credits ($240)',
    copyKey: 'Copy API Key',
    intTabRest: 'Direct REST API',
    viewStructured: 'Structured',
    viewJson: 'Raw JSON',
    personaLabel: 'ICP Scoring Persona',
    personaDev: 'Developer Tools & AI Infra',
    personaGeneral: 'General B2B Outbound',
    personaAgency: 'Marketing / SEO / RevOps Agency',
    personaSecurity: 'Security, Compliance & GRC',
    pitchTitle: 'Data-backed outreach angles',
    copyJson: 'Copy JSON',
    copied: 'Copied',
    copySnippet: 'Copy snippet',
    signalsTitle: 'Four deterministic signal layers in one HTTP run',
    signalsDesc:
      'Every field comes from public endpoints, official ATS JSON feeds, and public DNS/DoH records. No headless browser maintenance and no LLM hallucinations.',
    layer1Title: 'Live ATS hiring velocity',
    layer1Source:
      'Greenhouse · Lever · Ashby · SmartRecruiters · Recruitee · Workable · Breezy · Teamtailor · BambooHR',
    layer1Fields:
      'Open role count, 30-day newly posted velocity, seven department splits (Engineering/AI, Sales/GTM, Security/GRC, Data, Marketing, Product, Ops), remote ratio, salary transparency, and the 10 most recent roles sorted newest-first.',
    layer1Why:
      'Every board match carries a top-level matchConfidence label (verified_link or inferred_slug) with company verification on inferred slugs so outbound pipelines never misattribute jobs on short-slug collisions.',
    layer2Title: 'DNS/DoH & HTML tech stack',
    layer2Source: 'Live HTML · HTTP headers · Node DNS + Cloudflare & Google DoH',
    layer2Fields:
      'Email gateway (Google Workspace, Microsoft 365, Proofpoint, Mimecast), SPF presence, DMARC policy (reject, quarantine, none, missing), 40+ client-side GTM/billing/cloud signatures, and 38 DNS TXT backend SaaS verification tokens.',
    layer2Why:
      'Automatic Cloudflare DoH (with Google DoH failover) merges enterprise TXT sets whenever SPF is missing or 3+ TXT records exist, surfacing OpenAI, Atlassian, Slack, Notion, DocuSign, HubSpot, and Salesforce tokens.',
    layer3Title: 'Commercial, Trust Center & AI readiness',
    layer3Source: '/pricing · /security · /trust · trust.<domain> · /llms.txt · /.well-known/agent-card.json',
    layer3Fields:
      'Pricing motion (freemium, self_serve, usage_based, enterprise_sales_led), free trial flag, Trust Center vendor (Vanta, Drata, SafeBase, Whistic, Secureframe, Conveyor, Sprinto), SOC 2 Type II / ISO 27001 / ISO 42001 / HIPAA / GDPR badges, security.txt, and robots.txt AI crawler rules.',
    layer3Why:
      'Identifies enterprise readiness and AI-search adoption without clicking behind login walls or triggering anti-bot interstitials.',
    layer4Title: 'Persona-weighted scoring & pitch hooks',
    layer4Source: 'Deterministic ruleset · Clay flat columns + nested JSON',
    layer4Fields:
      '0–100 buying-intent score, Hot / Warm / Nurture / Cold tier, itemized scoreBreakdown, and up to three plain-English outreach hooks tailored to general_b2b, dev_ai_tools, sales_gtm_agency, or security_grc.',
    layer4Why:
      'Flat top-level columns map straight into Clay tables and CSV exports, while nested details power autonomous MCP sales and research agents.',
    compareTitle: 'Why one unified pass beats chaining four scrapers',
    compareDesc:
      'Observed during live Apify Cloud execution (Run 1afEhZeH8Yh7VAq9W on 256 MB memory).',
    cmpColMetric: 'Dimension',
    cmpColChain: 'Chaining 4 single-purpose Actors',
    cmpColOurs: 'B2B Account Signal Enricher',
    cmpRow1Label: 'Workflow setup',
    cmpRow1Old: '4 separate runs, 4 schemas to merge in Clay or n8n',
    cmpRow1New: '1 Actor call (or direct sourceDatasetId chain from Google Maps)',
    cmpRow2Label: 'Runtime footprint',
    cmpRow2Old: 'Headless Chromium + residential proxies on multiple steps',
    cmpRow2New: 'Pure HTTP + DNS/DoH on 256 MB RAM ($0.0005 observed platform compute per domain)',
    cmpRow3Label: 'Enterprise DNS TXT coverage',
    cmpRow3Old: 'UDP DNS truncates large TXT sets, missing SPF and SaaS tokens',
    cmpRow3New: 'Automatic Cloudflare + Google DoH JSON merge recovers full enterprise TXT records',
    cmpRow4Label: 'External API keys',
    cmpRow4Old: 'Often requires separate OpenAI, BuiltWith, or DNS keys',
    cmpRow4New: 'Zero external keys required; compatible with Apify MCP and x402',
    cmpRow5Label: 'Failed or WAF-blocked targets',
    cmpRow5Old: 'Charged per start or compute even on malformed URLs or empty WAF blocks',
    cmpRow5New: '$0.00 charged for invalid, blocked, or unreachable WAF targets; serialized maxTotalChargeUsd enforcement',
    pricingTitle: 'Prepaid Direct API credits or Apify Pay-Per-Event',
    pricingDesc:
      'Buy non-expiring Direct REST API credits via PayPal (no Apify account required, works for both B2B and Shopify endpoints) or run directly on Apify Pay-Per-Event. Zero credits charged on invalid or WAF-blocked domains.',
    tierFreeTitle: 'Free plan ($15 / 1k)',
    tierFreeNote: 'Test with Apify free monthly credit, then pay per enriched account.',
    tierBronzeTitle: 'Starter / Bronze tier ($14 / 1k)',
    tierBronzeNote: 'Automatic Bronze discount for Apify Starter accounts running weekly outbound batches.',
    tierSilverTitle: 'Scale / Silver tier ($13.50 / 1k)',
    tierSilverNote: '10% volume discount for recurring agency lists and Clay enrichment tables.',
    tierGoldTitle: 'Business / Gold tier ($12 / 1k)',
    tierGoldNote: '20% volume discount for high-frequency CRM, n8n, and AI agent pipelines.',
    perDomain: '/ domain',
    pricingGuarantee:
      'Includes $0.00005 apify-actor-start per run (waiving the first 5s of Apify platform compute). Invalid URLs, SSRF-blocked targets, and unreachable WAF-blocked sites emit diagnostic rows at $0.00. Set maxTotalChargeUsd on any run to enforce a hard serialized budget stop.',
    calcTitle: 'Estimate run cost',
    calcDomainsLabel: 'Number of B2B domains',
    calcTierLabel: 'Apify pricing tier',
    calcOptFree: 'Free ($0.015 / domain · $15 / 1k)',
    calcOptBronze: 'Starter / Bronze ($0.014 / domain · $14 / 1k)',
    calcOptSilver: 'Scale / Silver ($0.0135 / domain · $13.50 / 1k)',
    calcOptGold: 'Business / Gold ($0.012 / domain · $12 / 1k)',
    calcTotalLabel: 'Estimated event charge',
    calcRecalc: 'Update estimate',
    calcInvalid: 'Enter a whole number between 1 and 100,000 domains.',
    intTitle: 'Connect to MCP agents, n8n, Clay, REST API, or existing datasets',
    intDesc:
      'Invoke signalcraft-labs/b2b-account-signal-enricher directly from Claude, Cursor, ChatGPT, n8n, Clay, or any HTTP client.',
    intTabN8n: 'n8n Workflow JSON',
    intTabClay: 'Clay Column Mapping',
    intTabChain: 'Dataset Chain',
    sisterEyebrow: 'Companion Actor by SignalCraft Labs',
    sisterTitle: 'Auditing e-commerce or DTC storefronts instead?',
    sisterDesc:
      'Try signalcraft-labs/shopify-dtc-revenue-leak-enricher: detects 50+ installed Shopify apps, BNPL options, shipping and return policies, and /products.json merchandising leaks (missing alt text, out-of-stock ratios) in one zero-proxy HTTP pass ($0.015/store).',
    sisterCta: 'View Shopify DTC Enricher',
    faqTitle: 'Security, compliance & operational details',
    faq1Q: 'Does this Actor scrape behind logins or collect personal contact data?',
    faq1A:
      'No. It reads strictly public web pages, public DNS and Cloudflare/Google DoH records, and official unauthenticated ATS job board JSON endpoints. It never bypasses logins, paywalls, or CAPTCHAs, and does not harvest personal phone numbers or private individual profiles.',
    faq2Q: 'How does it prevent SSRF or runaway memory usage on untrusted prospect lists?',
    faq2A:
      'Every input URL is normalized and checked against a strict SSRF guard with full IPv4 and 128-bit IPv6 range blocking (loopback, RFC 1918 private networks, CGNAT, cloud metadata 169.254.169.254, IPv4-mapped/compatible IPv6, NAT64, 6to4, Teredo, ULA) plus pinned DNS lookups to prevent DNS rebinding TOCTOU. Each HTTP stream enforces shared deadlines and byte caps (1.5 MB HTML, 5 MB ATS JSON).',
    faq3Q: 'How does matchConfidence protect against wrong ATS matches?',
    faq3A:
      'The enricher first checks links and embedded board tokens on the target homepage and /careers or /jobs pages and labels direct matches as verified_link. When no link is found, it checks public ATS slugs, verifies company overlap (strictly guarding short slugs), and tags matches as inferred_slug so downstream Clay or CRM rules can filter accordingly.',
    faq4Q: 'How can I cap spend when enriching large domain lists?',
    faq4A:
      'Pass Apify’s standard maxTotalChargeUsd option on any run. Because the Actor charges one account-enriched event per domain through a serialized queue with pre-charge budget checks, concurrent workers stop cleanly the moment your ceiling is reached without over-charging or losing completed rows.',
    footerProfile: 'Creator Profile',
    footerActor: 'Actor Console',
    footerSister: 'Shopify DTC Enricher',
    footerTop: 'Back to top',
    readoutHiring: 'Live ATS Hiring',
    readoutPricing: 'Pricing Motion',
    readoutSecurity: 'Compliance & Email',
    readoutSaas: 'Backend SaaS (DNS/DoH)',
    readoutInfra: 'Web Infrastructure',
    readoutAi: 'AI Web Readiness',
    verifiedMeta: 'Verified live run 2026-11-29',
    liveResultMeta: 'Live API response just now',
    shopifyPlatform: 'Platform & Store',
    shopifyApps: 'Installed DTC Apps',
    shopifyPayments: 'Payments & BNPL',
    shopifyPolicies: 'Shipping & Returns',
    shopifyCatalog: 'Catalog Audit (/products.json)',
    shopifyLeaks: 'Detected Revenue Leaks',
  },
  ko: {
    skipToContent: '본문으로 바로 이동',
    navLive: '실제 출력',
    navSignals: '추출 항목',
    navPricing: '요금 계산',
    navIntegrations: '연동 방법',
    navFaq: '자주 묻는 질문',
    navCreator: 'Apify 프로필',
    heroTitle: '프록시 없이 한 번의 호출로 B2B 도메인을 검증합니다.',
    heroLead:
      '채용 공고, 기술 스택, 보안 인증, 가격 정책 스크래퍼 4개를 따로 연결할 필요가 없습니다. 단 한 번의 Apify Actor 호출로 실시간 ATS 채용 현황, DNS와 DoH 기반 백엔드 SaaS, Trust Center 인증, 가격 정책, 페르소나별 구매 의향 점수를 Clay용 표와 JSON으로 제공합니다.',
    ctaBuyApi: 'API 크레딧 구매 ($15 / 1k)',
    ctaPrimary: 'Apify에서 실행',
    ctaSecondary: 'REST API · n8n · Clay',
    heroFootnote:
      '직접 REST API는 Apify 계정이나 외부 API 키가 필요 없습니다. 아래에서 하루 최대 5개 도메인을 무료로 실시간 테스트하고, 정상 보강된 도메인에만 크레딧이 차감됩니다(오류·WAF 차단 $0).',
    trialBadge: '실시간 API 테스트 (무료 · 가입 불필요)',
    engineB2b: 'B2B 도메인',
    engineShopify: 'Shopify 스토어',
    trialInputLabel: '실시간 보강할 도메인',
    trialSubmit: '실시간 조회',
    trialRunning: '조회 중...',
    trialHint: 'https://signalcraft-api.vercel.app 를 실시간 호출합니다(IP당 하루 최대 5회 무료).',
    trialEmpty: 'notion.so 또는 allbirds.com 같은 유효한 도메인을 입력해 주세요.',
    trialPlaceholderB2b: 'B2B 도메인 입력 (예: notion.so, figma.com)',
    trialPlaceholderShopify: 'Shopify 스토어 입력 (예: allbirds.com, beardbrand.com)',
    pack1Eyebrow: '스타터 팩',
    pack1Credits: '1,000건 보강 (건당 $0.015)',
    pack1Desc: 'Clay 테이블, n8n 아웃바운드 배치, B2B·Shopify 두 API 동시 테스트에 적합합니다.',
    pack1Cta: '1,000 크레딧 받기 ($15)',
    pack2Eyebrow: '그로스 팩',
    pack2Credits: '5,000건 보강 (건당 $0.013)',
    pack2Desc: '에이전시와 주간 리드 자격 검증 파이프라인을 위한 13% 볼륨 할인 팩입니다.',
    pack2Cta: '5,000 크레딧 받기 ($65)',
    pack3Eyebrow: '스케일 팩',
    pack3Credits: '20,000건 보강 (건당 $0.012)',
    pack3Desc: '대규모 CRM 동기화, AI 에이전트, 다중 고객사 파이프라인용 20% 할인 팩입니다.',
    pack3Cta: '20,000 크레딧 받기 ($240)',
    copyKey: 'API 키 복사',
    intTabRest: '직접 REST API',
    viewStructured: '요약 보기',
    viewJson: 'JSON 원본',
    personaLabel: 'ICP 점수 페르소나',
    personaDev: '개발자 도구 및 AI 인프라',
    personaGeneral: '일반 B2B 아웃바운드',
    personaAgency: '마케팅 · SEO · RevOps 에이전시',
    personaSecurity: '보안 · 컴플라이언스 · GRC',
    pitchTitle: '데이터 기반 영업 제안 포인트',
    copyJson: 'JSON 복사',
    copied: '복사 완료',
    copySnippet: '코드 복사',
    signalsTitle: '단일 HTTP 호출로 수집하는 4계층 시그널',
    signalsDesc:
      '모든 항목은 공개 웹페이지, 공식 ATS JSON API, 공개 DNS 및 Cloudflare·Google DoH 레코드에서만 수집합니다. 헤드리스 브라우저 유지보수나 LLM 환각이 없습니다.',
    layer1Title: '실시간 ATS 채용 현황',
    layer1Source:
      'Greenhouse · Lever · Ashby · SmartRecruiters · Recruitee · Workable · Breezy · Teamtailor · BambooHR',
    layer1Fields:
      '전체 채용 공고 수, 최근 30일 신규 공고 수, 7개 직군 분류(엔지니어링·AI, 영업·GTM, 보안·GRC, 데이터, 마케팅, 프로덕트, 운영), 원격 근무 비중, 연봉 공개 여부, 최신순 상위 10개 공고를 반환합니다.',
    layer1Why:
      '최상위 matchConfidence(verified_link 또는 inferred_slug)와 추론 슬러그 회사명 검증을 제공하므로 짧은 도메인 슬러그 충돌로 인한 채용 오매칭을 방지합니다.',
    layer2Title: 'DNS·DoH 및 HTML 기술 스택',
    layer2Source: '실시간 HTML · HTTP 헤더 · Node DNS + Cloudflare·Google DoH',
    layer2Fields:
      '기업 이메일 게이트웨이(Google Workspace, Microsoft 365, Proofpoint, Mimecast), SPF 설정 여부, DMARC 정책(reject, quarantine, none, missing), 40개 이상 클라이언트 태그, 38개 DNS TXT 백엔드 SaaS 인증 토큰을 추출합니다.',
    layer2Why:
      'SPF가 누락되었거나 TXT 레코드가 3개 이상인 대형 도메인에서 Cloudflare DoH(Google DoH 자동 폴백)를 병합해 OpenAI, Atlassian, Slack, Notion, DocuSign, HubSpot, Salesforce 도입 여부를 정확히 파악합니다.',
    layer3Title: '가격 정책, Trust Center 및 AI 웹 대응',
    layer3Source: '/pricing · /security · /trust · trust.<domain> · /llms.txt · /.well-known/agent-card.json',
    layer3Fields:
      '가격 모델(freemium, self_serve, usage_based, enterprise_sales_led), 무료 체험 제공 여부, Trust Center 벤더(Vanta, Drata, SafeBase, Whistic, Secureframe, Conveyor, Sprinto), SOC 2 Type II·ISO 27001·ISO 42001·HIPAA·GDPR 인증, security.txt, robots.txt AI 크롤러 정책을 확인합니다.',
    layer3Why:
      '로그인 우회나 봇 차단 없이 엔터프라이즈 구매 성숙도와 AI 검색 대응 수준을 구조화된 필드로 판별합니다.',
    layer4Title: '페르소나별 점수화 및 아웃바운드 훅',
    layer4Source: '결정론적 규칙 엔진 · Clay 평탄화 컬럼 및 중첩 JSON',
    layer4Fields:
      '0~100 구매 의향 점수, Hot·Warm·Nurture·Cold 등급, 항목별 가점 사유(scoreBreakdown), 선택한 페르소나에 맞춘 최대 3개의 데이터 기반 영업 제안 문구를 생성합니다.',
    layer4Why:
      '최상위 평탄화 컬럼은 Clay 표와 CSV로 바로 연결되고, 하위 details 객체는 MCP 영업·리서치 에이전트가 그대로 참조할 수 있습니다.',
    compareTitle: '단일 통합 실행이 스크래퍼 4개 연결보다 유리한 이유',
    compareDesc:
      '실제 Apify Cloud 실행(Run 1afEhZeH8Yh7VAq9W, 256MB 메모리)에서 관측된 기준입니다.',
    cmpColMetric: '비교 항목',
    cmpColChain: '단일 목적 Actor 4개 직렬 연결',
    cmpColOurs: 'B2B Account Signal Enricher',
    cmpRow1Label: '파이프라인 구성',
    cmpRow1Old: '4회 별도 실행 및 Clay·n8n에서 서로 다른 스키마 4개 병합 필요',
    cmpRow1New: '단일 Actor 호출(또는 Google Maps 데이터셋 sourceDatasetId 직결)',
    cmpRow2Label: '실행 자원 및 원가',
    cmpRow2Old: '다단계 헤드리스 크롬 및 주거용 프록시 비용 누적',
    cmpRow2New: '256MB 순수 HTTP와 DNS·DoH 실행(클라우드 실측 도메인당 $0.0005)',
    cmpRow3Label: '대형 도메인 DNS TXT 정확도',
    cmpRow3Old: 'UDP DNS 분할로 SPF 및 백엔드 SaaS 인증 토큰 다수 누락',
    cmpRow3New: 'Cloudflare + Google DoH JSON 자동 병합으로 대형 도메인 TXT 전체 복구',
    cmpRow4Label: '외부 API 키 의존성',
    cmpRow4Old: '별도의 OpenAI, BuiltWith, DNS API 키 발급과 관리 필요',
    cmpRow4New: '외부 API 키 불필요, Apify MCP 및 x402 자동 결제 즉시 호환',
    cmpRow5Label: '실패·WAF 차단 도메인 과금',
    cmpRow5Old: '잘못된 URL이나 빈 WAF 차단에서도 실행료·컴퓨팅 비용 발생',
    cmpRow5New: '오류·SSRF 차단·WAF 미응답 도메인 $0.00 처리 및 직렬화 maxTotalChargeUsd 준수',
    pricingTitle: '선불 직접 REST API 크레딧 또는 Apify 종량제',
    pricingDesc:
      'Apify 계정 없이 PayPal로 만료 없는 REST API 크레딧 팩을 구매해 B2B·Shopify API를 모두 쓰거나, Apify Pay-Per-Event로 실행할 수 있습니다. 오류·WAF 차단 도메인에는 크레딧이 차감되지 않습니다.',
    tierFreeTitle: 'Free 플랜 (1,000건당 $15)',
    tierFreeNote: 'Apify 무료 월 크레딧으로 테스트한 뒤 보강 건당 요금으로 이용합니다.',
    tierBronzeTitle: 'Starter / Bronze 구간 (1,000건당 $14)',
    tierBronzeNote: '주간 아웃바운드 배치를 운영하는 Starter 계정에 Bronze 할인이 자동 적용됩니다.',
    tierSilverTitle: 'Scale / Silver 구간 (1,000건당 $13.50)',
    tierSilverNote: '반복 에이전시 리스트와 Clay 테이블 운영에 10% 볼륨 할인을 적용합니다.',
    tierGoldTitle: 'Business / Gold 구간 (1,000건당 $12)',
    tierGoldNote: '대량 CRM, n8n, AI 에이전트 파이프라인에 20% 볼륨 할인을 적용합니다.',
    perDomain: '/ 도메인',
    pricingGuarantee:
      '실행당 $0.00005의 apify-actor-start(초기 5초 플랫폼 비용 면제)가 포함됩니다. 잘못된 URL, SSRF 차단 대상, 의미 있는 보강 데이터가 없는 WAF 차단 사이트는 진단 행만 기록하고 $0.00으로 처리합니다. maxTotalChargeUsd를 지정하면 직렬화된 예산 가드가 상한 초과 없이 즉시 중단합니다.',
    calcTitle: '실행 요금 미리 계산하기',
    calcDomainsLabel: '보강할 B2B 도메인 수',
    calcTierLabel: 'Apify 요금제 구간',
    calcOptFree: 'Free (도메인당 $0.015 · 1k당 $15)',
    calcOptBronze: 'Starter / Bronze (도메인당 $0.014 · 1k당 $14)',
    calcOptSilver: 'Scale / Silver (도메인당 $0.0135 · 1k당 $13.50)',
    calcOptGold: 'Business / Gold (도메인당 $0.012 · 1k당 $12)',
    calcTotalLabel: '예상 이벤트 요금',
    calcRecalc: '예상 요금 갱신',
    calcInvalid: '1에서 100,000 사이의 정수를 입력해 주세요.',
    intTitle: 'MCP 에이전트, n8n, Clay, REST API, 기존 데이터셋과 바로 연결합니다',
    intDesc:
      'Claude, Cursor, ChatGPT, n8n, Clay 또는 일반 HTTP 클라이언트에서 signalcraft-labs/b2b-account-signal-enricher를 바로 호출할 수 있습니다.',
    intTabN8n: 'n8n 워크플로우 JSON',
    intTabClay: 'Clay 컬럼 매핑',
    intTabChain: '데이터셋 연결',
    sisterEyebrow: 'SignalCraft Labs 자매 Actor',
    sisterTitle: 'Shopify·DTC 이커머스 스토어를 감사해야 하나요?',
    sisterDesc:
      'signalcraft-labs/shopify-dtc-revenue-leak-enricher를 확인해 보세요. 프록시 없는 단일 HTTP 패스로 50개 이상 설치 앱, BNPL 옵션, 배송·반품 정책, /products.json 수익 누수(alt 텍스트 누락, 품절 비율 등)를 도메인당 $0.015에 추출합니다.',
    sisterCta: 'Shopify DTC Enricher 보기',
    faqTitle: '보안, 준법 및 운영 세부 사항',
    faq1Q: '로그인 내부 페이지를 긁거나 개인 연락처를 수집하나요?',
    faq1A:
      '아니요. 공개 웹페이지, 공개 DNS 및 Cloudflare·Google DoH 레코드, 인증이 필요 없는 공식 ATS 채용 공고 JSON API만 조회합니다. 로그인, 유료 벽, CAPTCHA를 우회하지 않으며 개인 전화번호나 사적 프로필을 수집하지 않습니다.',
    faq2Q: '외부 도메인 목록을 넣었을 때 SSRF 공격이나 메모리 과부하는 어떻게 막나요?',
    faq2A:
      '모든 입력 URL을 정규화하고 IPv4 및 전체 128비트 IPv6 SSRF 가드(루프백, RFC 1918, CGNAT, 클라우드 메타데이터 169.254.169.254, IPv4-매핑·호환 IPv6, NAT64, 6to4, Teredo, ULA 차단)와 고정 DNS 조회로 DNS 리바인딩 TOCTOU를 차단합니다. 모든 HTTP 스트림은 공유 타임아웃과 바이트 상한(HTML 1.5MB, ATS JSON 5MB)을 강제합니다.',
    faq3Q: 'matchConfidence는 채용 보드 오매칭을 어떻게 구분하나요?',
    faq3A:
      '대상 홈페이지와 /careers 또는 /jobs 페이지의 직접 링크와 내장 보드 토큰을 우선 탐색해 verified_link로 표시합니다. 직접 링크가 없어 슬러그로 추론한 경우에는 회사명 일치 여부를 검증(짧은 슬러그 엄격 검증)한 뒤 inferred_slug로 표기하므로 Clay나 CRM 필터에서 신뢰도 기준으로 분기할 수 있습니다.',
    faq4Q: '대량 도메인 실행 시 예상보다 과금이 커지는 것을 막을 수 있나요?',
    faq4A:
      '실행 옵션에 Apify 표준 maxTotalChargeUsd 값을 설정하면 됩니다. 직렬화된 과금 큐와 사전 잔여 한도 확인을 통해 동시 실행 워커가 예산 상한을 초과하지 않고 이미 완료된 데이터를 보존한 채 안전하게 종료합니다.',
    footerProfile: '개발자 프로필',
    footerActor: 'Actor 콘솔',
    footerSister: 'Shopify DTC Enricher',
    footerTop: '맨 위로',
    readoutHiring: '실시간 ATS 채용',
    readoutPricing: '가격 모델',
    readoutSecurity: '보안 인증 및 이메일',
    readoutSaas: '백엔드 SaaS (DNS·DoH)',
    readoutInfra: '웹 인프라',
    readoutAi: 'AI 웹 대응',
    verifiedMeta: '2026-11-29 실데이터 검증 완료',
    liveResultMeta: '방금 실시간 API로 조회됨',
    shopifyPlatform: '플랫폼 및 스토어',
    shopifyApps: '설치된 DTC 앱',
    shopifyPayments: '결제 및 BNPL',
    shopifyPolicies: '배송 및 반품 정책',
    shopifyCatalog: '카탈로그 감사 (/products.json)',
    shopifyLeaks: '탐지된 수익 누수',
  },
};

function computePersonaScore(acc, persona, lang) {
  let score = 0;
  const pitches = [];
  const isKo = lang === 'ko';

  const effectiveBillingStack = [
    ...new Set([
      ...(acc.billingStack ?? []),
      ...(acc.verifiedSaasVendors ?? []).filter((v) => DNS_BILLING_VENDORS.has(v)),
    ]),
  ].sort();

  const effectiveGtmStack = [
    ...new Set([
      ...(acc.crmMarketingStack ?? []),
      ...(acc.verifiedSaasVendors ?? []).filter((v) => DNS_GTM_VENDORS.has(v)),
    ]),
  ].sort();

  // 1. Active hiring & budget expansion signals
  if (acc.openRolesTotal >= 10) score += 22;
  else if (acc.openRolesTotal >= 3) score += 14;
  else if (acc.openRolesTotal >= 1) score += 7;

  if (acc.openRolesLast30d >= 3) {
    score += 10;
    pitches.push(
      isKo
        ? `최근 30일간 ${acc.openRolesLast30d}건의 신규·갱신 공고(전체 ${acc.openRolesTotal}건)로 빠르게 채용을 확대하고 있습니다.`
        : `Expanding rapidly with ${acc.openRolesLast30d} new/updated roles in the last 30 days (${acc.openRolesTotal} total open).`,
    );
  }

  // 2. Commercial & GTM maturity
  if (['self_serve', 'freemium', 'usage_based'].includes(acc.pricingMotion)) {
    score += 10;
  } else if (acc.pricingMotion === 'enterprise_sales_led') {
    score += 12;
  }

  if (effectiveBillingStack.length > 0) {
    score += 8;
  }

  if (acc.emailProvider === 'Google Workspace' || acc.emailProvider === 'Microsoft 365') {
    score += 6;
  } else if (acc.emailProvider && acc.emailProvider.includes('Enterprise Email Security')) {
    score += 10;
  }

  const techCount = new Set([
    ...(acc.crmMarketingStack ?? []),
    ...(acc.billingStack ?? []),
    ...(acc.cloudInfraStack ?? []),
    ...(acc.authSsoStack ?? []),
    ...(acc.verifiedSaasVendors ?? []),
  ]).size;
  if (techCount >= 5) score += 10;
  else if (techCount >= 2) score += 5;

  // 3. Persona-specific high-signal scoring & pitch hooks (synced with src/scoring/intentScorer.ts)
  if (persona === 'dev_ai_tools') {
    if (acc.hiringEngineeringAi >= 3) {
      score += 18;
      pitches.push(
        isKo
          ? `${acc.hiringAtsProvider ?? '채용 포털'} 보드에서 엔지니어링·AI 직군 ${acc.hiringEngineeringAi}명을 채용 중입니다.`
          : `Hiring ${acc.hiringEngineeringAi} Engineering/AI roles on ${acc.hiringAtsProvider ?? 'their career portal'}.`,
      );
    } else if (acc.hiringEngineeringAi >= 1) {
      score += 10;
    }
    if (acc.hasDocsOrGithub) score += 10;
    if (acc.hasLlmsTxt || acc.hasAgentCard) {
      score += 8;
      pitches.push(
        isKo
          ? '이미 /llms.txt 또는 agent-card.json을 공개해 AI 친화적 웹 표준을 도입한 얼리 어답터입니다.'
          : 'Already adopted AI-native web standards (llms.txt / agent-card.json).',
      );
    } else {
      pitches.push(
        isKo
          ? '/llms.txt와 agent-card.json이 아직 없어 AI 검색 대응 개선 제안이 가능합니다.'
          : 'No llms.txt or agent-card.json detected yet — clear AI discoverability gap.',
      );
    }
  } else if (persona === 'sales_gtm_agency') {
    if (acc.hiringSalesGtm + acc.hiringMarketing >= 2) {
      score += 16;
      pitches.push(
        isKo
          ? `GTM 조직을 확장 중입니다(영업 ${acc.hiringSalesGtm}건, 마케팅 ${acc.hiringMarketing}건).`
          : `Scaling GTM team (${acc.hiringSalesGtm} Sales, ${acc.hiringMarketing} Marketing open roles).`,
      );
    }
    if (effectiveGtmStack.length === 0) {
      score += 14;
      pitches.push(
        isKo
          ? 'HTML 및 DNS에서 HubSpot·Salesforce·GA4 흔적이 감지되지 않아 즉각적인 GTM 진단 제안이 가능합니다.'
          : 'No HubSpot/Salesforce/GA4 tracking detected across HTML or DNS — immediate GTM audit hook.',
      );
    } else {
      score += 10;
      const topGtm = effectiveGtmStack.slice(0, 3).join(', ');
      pitches.push(
        isKo
          ? `이미 GTM 도구(${topGtm})에 투자하고 있는 성숙한 아웃바운드 조직입니다.`
          : `Already investing in GTM tooling (${topGtm}).`,
      );
    }
    if (!acc.hasLlmsTxt) {
      score += 6;
      pitches.push(
        isKo
          ? '/llms.txt가 없어 AI 검색(GEO) 최적화 제안이 유효합니다.'
          : 'Missing /llms.txt — concrete AI-search (GEO) optimization angle.',
      );
    }
  } else if (persona === 'security_grc') {
    if (acc.hiringSecurityGrc >= 1) {
      score += 18;
      pitches.push(
        isKo
          ? `보안·GRC 전담 인력 ${acc.hiringSecurityGrc}명을 직접 채용 중입니다.`
          : `Actively hiring ${acc.hiringSecurityGrc} Security/Compliance role(s).`,
      );
    }
    if (acc.dmarcPolicy === 'missing' || acc.dmarcPolicy === 'none') {
      score += 14;
      pitches.push(
        isKo
          ? `현재 DMARC 정책이 '${acc.dmarcPolicy}' 상태이므로 이메일 스푸핑 보안 보강 제안이 유효합니다.`
          : `DMARC policy is currently '${acc.dmarcPolicy}' — immediate email security gap.`,
      );
    }
    if (!acc.hasTrustCenter && acc.pricingMotion === 'enterprise_sales_led') {
      score += 14;
      pitches.push(
        isKo
          ? '엔터프라이즈 영업 모델이지만 공개 Trust Center가 확인되지 않았습니다.'
          : 'Runs an enterprise sales motion without a public Vanta/Drata/SafeBase Trust Center.',
      );
    } else if (acc.hasTrustCenter) {
      score += 10;
      const certs = acc.complianceCertifications.join(', ') || (isKo ? '보안 문서' : 'security disclosures');
      const vendorLabel = acc.trustCenterVendor ?? (isKo ? '자체 구축' : 'self-hosted');
      pitches.push(
        isKo
          ? `공개 Trust Center(${vendorLabel})를 운영하며 ${certs} 인증을 보유하고 있습니다.`
          : `Maintains a public Trust Center (${vendorLabel}) with ${certs}.`,
      );
    }
    if (!acc.hasSecurityTxt) {
      score += 4;
    }
  } else {
    if (acc.hiringSalesGtm >= 1 || acc.hiringEngineeringAi >= 2) {
      score += 14;
      pitches.push(
        isKo
          ? `핵심 조직이 확장 중입니다(엔지니어링·AI ${acc.hiringEngineeringAi}건, 영업·GTM ${acc.hiringSalesGtm}건).`
          : `Active headcount expansion (${acc.hiringEngineeringAi} Eng/AI, ${acc.hiringSalesGtm} Sales/GTM roles).`,
      );
    }
    if (acc.hasTrustCenter || acc.complianceCertifications.length > 0) score += 10;
    if (acc.hasIntegrations || acc.hasDocsOrGithub) score += 6;
    if (acc.dmarcPolicy === 'missing' || acc.dmarcPolicy === 'none') {
      pitches.push(
        isKo
          ? `DMARC 정책이 '${acc.dmarcPolicy}' 상태여서 기술적 오프너로 활용하기 좋습니다.`
          : `DMARC policy is '${acc.dmarcPolicy}' — quick technical opener for outreach.`,
      );
    }
  }

  if (pitches.length < 2 && acc.complianceCertifications.length > 0) {
    pitches.push(
      isKo
        ? `${acc.complianceCertifications.join(', ')} 인증을 보유한 엔터프라이즈 구매 성숙도입니다.`
        : `Enterprise-ready buyer holding ${acc.complianceCertifications.join(', ')}.`,
    );
  }
  if (pitches.length < 2 && acc.pricingMotion !== 'unknown') {
    pitches.push(
      isKo
        ? `${acc.pricingMotion.replace(/_/g, ' ')} 가격 모델을 운영 중입니다.`
        : `Operates a ${acc.pricingMotion.replace(/_/g, ' ')} pricing motion.`,
    );
  }

  const finalScore = Math.max(0, Math.min(100, score));
  let tier = 'cold';
  if (finalScore >= 70) tier = 'hot';
  else if (finalScore >= 45) tier = 'warm';
  else if (finalScore >= 20) tier = 'nurture';

  return { score: finalScore, tier, pitches: pitches.slice(0, 3) };
}

const state = {
  lang: 'en',
  domain: 'linear.app',
  persona: 'dev_ai_tools',
  view: 'structured',
  snippet: 'curl',
  liveEngine: 'b2b',
  liveRecord: null,
  liveRecordEngine: null,
};

function t(key) {
  return I18N[state.lang][key] ?? I18N.en[key] ?? key;
}

function updateTrialPlaceholder() {
  const input = document.getElementById('live-domain-input');
  if (!input) return;
  input.setAttribute(
    'placeholder',
    state.liveEngine === 'shopify' ? t('trialPlaceholderShopify') : t('trialPlaceholderB2b'),
  );
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = t(key);
    }
  }
  for (const btn of document.querySelectorAll('.lang-btn')) {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === state.lang));
  }
  updateTrialPlaceholder();
  renderDossier();
  renderEstimate();
}

function buildReadoutNodes(rows) {
  return rows.map((row) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'readout-item';
    const dt = document.createElement('dt');
    dt.textContent = row.label;
    const dd = document.createElement('dd');
    dd.textContent = row.value;
    wrapper.appendChild(dt);
    wrapper.appendChild(dd);
    return wrapper;
  });
}

function renderLiveShopifyDossier(rec, els) {
  const isKo = state.lang === 'ko';
  els.heading.textContent = rec.storeName || rec.domain;
  els.meta.textContent = `${rec.domain} · ${t('liveResultMeta')} · ${rec.status}`;
  els.scoreEl.textContent = String(rec.opportunityScore ?? 0);
  const tier = rec.opportunityTier || 'cold';
  els.tierEl.dataset.tier = tier;
  els.tierEl.textContent = tier.charAt(0).toUpperCase() + tier.slice(1);

  const apps = [
    ...(rec.emailSmsApps || []),
    ...(rec.reviewsApps || []),
    ...(rec.returnsPostPurchaseApps || []),
    ...(rec.subscriptionLoyaltyApps || []),
    ...(rec.helpdeskApps || []),
  ];
  const uniqueApps = [...new Set(apps)];
  const shippingPart =
    rec.freeShippingThreshold != null
      ? isKo
        ? `무료배송 기준 ${rec.storeCurrency || ''}${rec.freeShippingThreshold}`
        : `Free shipping at ${rec.storeCurrency || ''}${rec.freeShippingThreshold}`
      : isKo
        ? '무료배송 기준 미표시'
        : 'No free-shipping threshold found';
  const returnPart =
    rec.returnWindowDays != null
      ? isKo
        ? `${rec.returnWindowDays}일 반품${rec.hasFreeReturns ? ' (무료)' : ''}`
        : `${rec.returnWindowDays}d returns${rec.hasFreeReturns ? ' (free)' : ''}`
      : isKo
        ? '반품 기간 미표시'
        : 'Return window not detected';

  const rows = [
    {
      label: t('shopifyPlatform'),
      value: `${rec.platform || 'unknown'}${rec.isShopifyPlus ? ' · Shopify Plus' : ''}${rec.storeCurrency ? ` · ${rec.storeCurrency}` : ''}`,
    },
    {
      label: t('shopifyApps'),
      value:
        uniqueApps.length > 0
          ? `${uniqueApps.slice(0, 6).join(', ')}${uniqueApps.length > 6 ? ` (+${uniqueApps.length - 6})` : ''}`
          : isKo
            ? '감지된 앱 없음'
            : 'No known apps detected',
    },
    {
      label: t('shopifyPayments'),
      value:
        (rec.paymentBnplMethods || []).length > 0
          ? rec.paymentBnplMethods.join(', ')
          : isKo
            ? '공개 결제 배지 미감지'
            : 'No public payment badges detected',
    },
    {
      label: t('shopifyPolicies'),
      value: `${shippingPart} · ${returnPart}`,
    },
    {
      label: t('shopifyCatalog'),
      value: isKo
        ? `샘플 ${rec.sampledProductCount ?? 0}개 · 품절률 ${rec.outOfStockRatePct ?? 0}% · alt 누락 ${rec.missingAltImagesCount ?? 0}건`
        : `${rec.sampledProductCount ?? 0} sampled · ${rec.outOfStockRatePct ?? 0}% OOS · ${rec.missingAltImagesCount ?? 0} missing alt tags`,
    },
    {
      label: t('shopifyLeaks'),
      value:
        (rec.revenueLeaks || []).length > 0
          ? rec.revenueLeaks.slice(0, 3).join(' · ')
          : isKo
            ? '주요 누수 항목 없음'
            : 'No major leaks flagged',
    },
  ];

  els.readout.replaceChildren(...buildReadoutNodes(rows));
  const pitches = (rec.topPitchAngles || []).length > 0
    ? rec.topPitchAngles
    : [rec.errorReason || (isKo ? '상세 항목은 JSON 원본 탭에서 확인하세요.' : 'Inspect full store fields in Raw JSON.')];
  els.pitchList.replaceChildren(
    ...pitches.map((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      return li;
    }),
  );
  els.jsonFilename.textContent = `${rec.domain}-shopify.json`;
  els.jsonCode.textContent = JSON.stringify(rec, null, 2);
}

function renderDossier() {
  const heading = document.getElementById('dossier-heading');
  const meta = document.getElementById('dossier-meta');
  const scoreEl = document.getElementById('dossier-score');
  const tierEl = document.getElementById('dossier-tier');
  const readout = document.getElementById('dossier-readout');
  const pitchList = document.getElementById('dossier-pitches');
  const jsonCode = document.getElementById('dossier-json-code');
  const jsonFilename = document.getElementById('json-filename');
  const structuredView = document.getElementById('structured-view');
  const jsonView = document.getElementById('json-view');

  if (!heading || !meta || !scoreEl || !tierEl || !readout || !pitchList || !jsonCode || !jsonFilename) {
    return;
  }

  if (state.liveRecord && state.liveRecordEngine === 'shopify') {
    renderLiveShopifyDossier(state.liveRecord, {
      heading,
      meta,
      scoreEl,
      tierEl,
      readout,
      pitchList,
      jsonCode,
      jsonFilename,
    });
    if (structuredView && jsonView) {
      structuredView.hidden = state.view !== 'structured';
      jsonView.hidden = state.view !== 'json';
    }
    return;
  }

  const isLiveB2b = Boolean(state.liveRecord && state.liveRecordEngine === 'b2b');
  const acc = isLiveB2b ? state.liveRecord : VERIFIED_ACCOUNTS[state.domain];
  if (!acc) return;

  const computed = isLiveB2b
    ? {
        score: acc.buyingIntentScore ?? 0,
        tier: acc.buyingIntentTier || 'cold',
        pitches:
          (acc.topPitchAngles || []).length > 0
            ? acc.topPitchAngles
            : [acc.errorReason || (state.lang === 'ko' ? '상세 내용은 JSON 원본에서 확인하세요.' : 'Inspect Raw JSON for full fields.')],
      }
    : computePersonaScore(acc, state.persona, state.lang);
  const { score, tier, pitches } = computed;

  heading.textContent = acc.companyName || acc.domain;
  meta.textContent = isLiveB2b
    ? `${acc.domain} · ${t('liveResultMeta')} · ${acc.status}`
    : `${acc.domain} · ${t('verifiedMeta')}`;
  scoreEl.textContent = String(score);
  tierEl.dataset.tier = tier;
  tierEl.textContent = tier.charAt(0).toUpperCase() + tier.slice(1);

  const isKo = state.lang === 'ko';
  const spfLabel = acc.hasSpf
    ? isKo
      ? 'SPF 설정'
      : 'SPF present'
    : isKo
      ? 'SPF 미설정'
      : 'No SPF';
  const llmsLabel = acc.hasLlmsTxt
    ? isKo
      ? 'llms.txt 확인'
      : 'llms.txt present'
    : isKo
      ? 'llms.txt 없음'
      : 'no llms.txt';
  const secTxtLabel = acc.hasSecurityTxt
    ? isKo
      ? 'security.txt 확인'
      : 'security.txt present'
    : isKo
      ? 'security.txt 없음'
      : 'no security.txt';
  const agentCardSuffix = acc.hasAgentCard
    ? isKo
      ? ' · agent-card 확인'
      : ' · agent-card present'
    : '';
  const certs = acc.complianceCertifications || [];
  const saas = acc.verifiedSaasVendors || [];
  const infra = acc.cloudInfraStack || [];

  const rows = [
    {
      label: t('readoutHiring'),
      value: acc.hiringAtsProvider
        ? isKo
          ? `${acc.hiringAtsProvider} (${acc.matchConfidence || 'none'}) · 총 ${acc.openRolesTotal ?? 0}건 (30일 ${acc.openRolesLast30d ?? 0}건 · Eng/AI ${acc.hiringEngineeringAi ?? 0} · Sales ${acc.hiringSalesGtm ?? 0})`
          : `${acc.hiringAtsProvider} (${acc.matchConfidence || 'none'}) · ${acc.openRolesTotal ?? 0} open (${acc.openRolesLast30d ?? 0} in 30d · ${acc.hiringEngineeringAi ?? 0} Eng/AI · ${acc.hiringSalesGtm ?? 0} Sales)`
        : isKo
          ? '공개 ATS 보드 미감지'
          : 'No public ATS board detected',
    },
    {
      label: t('readoutPricing'),
      value: isKo
        ? `${acc.pricingMotion || 'unknown'} · ${acc.hasFreeTrial ? '무료 체험 제공' : '무료 체험 미표시'}`
        : `${acc.pricingMotion || 'unknown'} · ${acc.hasFreeTrial ? 'Free trial detected' : 'No free trial detected'}`,
    },
    {
      label: t('readoutSecurity'),
      value: `${certs.length > 0 ? certs.join(', ') : isKo ? '공개 인증 미표시' : 'No badges'} · DMARC ${acc.dmarcPolicy || 'unknown'} · ${spfLabel}`,
    },
    {
      label: t('readoutSaas'),
      value:
        saas.length > 0
          ? `${saas.slice(0, 6).join(', ')}${saas.length > 6 ? ` (+${saas.length - 6})` : ''}`
          : isKo
            ? 'DNS SaaS 토큰 없음'
            : 'No DNS SaaS tokens detected',
    },
    {
      label: t('readoutInfra'),
      value: `${infra.length > 0 ? infra.join(', ') : 'HTTP'} · ${acc.emailProvider || (isKo ? '이메일 미감지' : 'Unknown email')}`,
    },
    {
      label: t('readoutAi'),
      value: isKo
        ? `${llmsLabel} · ${secTxtLabel}${agentCardSuffix} · AI 크롤러 ${acc.robotsAiCrawlerPolicy || 'unspecified'}`
        : `${llmsLabel} · ${secTxtLabel}${agentCardSuffix} · robots ${acc.robotsAiCrawlerPolicy || 'unspecified'}`,
    },
  ];

  readout.replaceChildren(...buildReadoutNodes(rows));

  const pitchNodes = pitches.map((line) => {
    const li = document.createElement('li');
    li.textContent = line;
    return li;
  });
  pitchList.replaceChildren(...pitchNodes);

  const jsonPayload = isLiveB2b
    ? acc
    : {
        domain: acc.domain,
        companyName: acc.companyName,
        status: acc.status,
        targetPersona: state.persona,
        buyingIntentScore: score,
        buyingIntentTier: tier,
        hiringAtsProvider: acc.hiringAtsProvider,
        matchConfidence: acc.matchConfidence,
        openRolesTotal: acc.openRolesTotal,
        openRolesLast30d: acc.openRolesLast30d,
        hiringEngineeringAi: acc.hiringEngineeringAi,
        hiringSalesGtm: acc.hiringSalesGtm,
        hiringSecurityGrc: acc.hiringSecurityGrc,
        hiringMarketing: acc.hiringMarketing,
        pricingMotion: acc.pricingMotion,
        hasFreeTrial: acc.hasFreeTrial,
        hasTrustCenter: acc.hasTrustCenter,
        complianceCertifications: acc.complianceCertifications,
        emailProvider: acc.emailProvider,
        hasSpf: acc.hasSpf,
        dmarcPolicy: acc.dmarcPolicy,
        cloudInfraStack: acc.cloudInfraStack,
        verifiedSaasVendors: acc.verifiedSaasVendors,
        hasLlmsTxt: acc.hasLlmsTxt,
        hasAgentCard: acc.hasAgentCard,
        hasSecurityTxt: acc.hasSecurityTxt,
        robotsAiCrawlerPolicy: acc.robotsAiCrawlerPolicy,
        topPitchAngles: pitches,
        auditedAt: acc.auditedAt,
      };
  jsonFilename.textContent = `${acc.domain}.json`;
  jsonCode.textContent = JSON.stringify(jsonPayload, null, 2);

  if (structuredView && jsonView) {
    structuredView.hidden = state.view !== 'structured';
    jsonView.hidden = state.view !== 'json';
  }
}

function renderSnippet() {
  const codeEl = document.getElementById('snippet-code');
  if (!codeEl) return;
  codeEl.textContent = SNIPPETS[state.snippet] ?? SNIPPETS.mcp;
}

function renderEstimate() {
  const countInput = document.getElementById('domain-count');
  const tierSelect = document.getElementById('plan-tier-select');
  const totalEl = document.getElementById('estimate-total');
  const subEl = document.getElementById('estimate-sub');
  const errorEl = document.getElementById('domain-count-error');

  if (!countInput || !tierSelect || !totalEl || !subEl || !errorEl) return;

  const raw = Number(countInput.value);
  const unitPrice = Number(tierSelect.value);

  if (!Number.isInteger(raw) || raw < 1 || raw > 100000) {
    errorEl.textContent = t('calcInvalid');
    errorEl.hidden = false;
    totalEl.textContent = '$0.00';
    subEl.textContent = '-';
    return;
  }

  errorEl.hidden = true;
  const total = raw * unitPrice;
  totalEl.textContent = `$${total.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
  const unitStr = unitPrice.toFixed(unitPrice === 0.0135 ? 4 : 3);
  subEl.textContent =
    state.lang === 'ko'
      ? `${raw.toLocaleString('ko-KR')}개 도메인 × $${unitStr} (+ 실행 시작 $0.00005)`
      : `${raw.toLocaleString('en-US')} domains × $${unitStr} (+ $0.00005 run start)`;

  for (const btn of document.querySelectorAll('.preset-btn')) {
    const presetVal = Number(btn.getAttribute('data-count'));
    btn.setAttribute('aria-pressed', String(presetVal === raw));
  }
}

async function copyTextWithFeedback(text, buttonEl, defaultKey) {
  try {
    await navigator.clipboard.writeText(text);
    buttonEl.textContent = t('copied');
    window.setTimeout(() => {
      buttonEl.textContent = t(defaultKey);
    }, 1800);
  } catch {
    buttonEl.textContent = t(defaultKey);
  }
}

async function runLiveTrial() {
  const input = document.getElementById('live-domain-input');
  const submitBtn = document.getElementById('live-trial-submit');
  const statusEl = document.getElementById('live-trial-status');
  if (!input || !submitBtn || !statusEl) return;

  const domain = input.value.trim();
  if (!domain) {
    statusEl.dataset.state = 'error';
    statusEl.textContent = t('trialEmpty');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = t('trialRunning');
  statusEl.dataset.state = '';
  statusEl.textContent =
    state.lang === 'ko'
      ? `${domain} 실시간 조회 중...`
      : `Enriching ${domain} live via signalcraft-api.vercel.app...`;

  const endpoint =
    state.liveEngine === 'shopify'
      ? `${API_BASE}/api/v1/trial/shopify`
      : `${API_BASE}/api/v1/trial/b2b`;
  const payload =
    state.liveEngine === 'shopify'
      ? { domain, targetPersona: 'cro_agency' }
      : { domain, targetPersona: state.persona };

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      statusEl.dataset.state = 'error';
      statusEl.textContent =
        data?.error?.message ||
        (state.lang === 'ko' ? `요청 실패 (HTTP ${res.status})` : `Request failed (HTTP ${res.status})`);
      return;
    }
    state.liveRecord = data.result;
    state.liveRecordEngine = state.liveEngine;
    for (const item of document.querySelectorAll('.domain-tabs .tab-btn')) {
      item.setAttribute('aria-selected', 'false');
    }
    renderDossier();
    statusEl.dataset.state = 'ok';
    const rem = data.remainingTrialLookups ?? 0;
    statusEl.textContent =
      state.lang === 'ko'
        ? `실시간 조회 완료 (${data.result?.status || 'ok'}) · 오늘 남은 무료 횟수 ${rem} / 5회`
        : `Live lookup complete (${data.result?.status || 'ok'}) · ${rem} / 5 free lookups left today`;
  } catch {
    statusEl.dataset.state = 'error';
    statusEl.textContent =
      state.lang === 'ko'
        ? 'API 연결에 실패했습니다. 잠시 후 다시 시도해 주세요.'
        : 'Could not reach signalcraft-api.vercel.app. Please try again.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = t('trialSubmit');
  }
}

function showCheckoutStatus({ title, message, apiKey, actions }) {
  const box = document.getElementById('checkout-status-box');
  const titleEl = document.getElementById('checkout-status-title');
  const msgEl = document.getElementById('checkout-status-msg');
  const keyRow = document.getElementById('checkout-key-row');
  const keyCode = document.getElementById('checkout-api-key');
  const actionsEl = document.getElementById('checkout-actions');
  if (!box || !titleEl || !msgEl || !keyRow || !keyCode || !actionsEl) return;

  titleEl.textContent = title;
  msgEl.textContent = message;
  if (apiKey) {
    keyCode.textContent = apiKey;
    keyRow.hidden = false;
  } else {
    keyCode.textContent = '';
    keyRow.hidden = true;
  }
  actionsEl.replaceChildren(...(actions || []));
  box.hidden = false;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function handlePackBuy(packId, btn) {
  const meta = PACK_META[packId];
  if (!meta) return;
  const origText = btn.textContent;
  btn.disabled = true;
  btn.textContent = state.lang === 'ko' ? '주문 확인 중...' : 'Starting checkout...';

  try {
    const res = await fetch(`${API_BASE}/api/v1/checkout/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ packId }),
    });
    const data = await res.json();
    if (res.ok && data.approveUrl && data.approveUrl.startsWith('https://www.paypal.com/')) {
      window.location.assign(data.approveUrl);
      return;
    }

    const packLabel = state.lang === 'ko' ? meta.labelKo : meta.labelEn;
    const subject = encodeURIComponent(`SignalCraft API Credit Pack Order: ${meta.labelEn}`);
    const body = encodeURIComponent(
      `Hi SignalCraft Labs,\n\nI would like to order ${meta.labelEn} (${meta.credits} non-expiring API credits for ${meta.price} USD).\nPlease send a PayPal invoice so I can receive my sc_live API key.\n`,
    );
    const mailLink = document.createElement('a');
    mailLink.className = 'btn btn-primary';
    mailLink.setAttribute('href', `mailto:${PAYPAL_ORDER_EMAIL}?subject=${subject}&body=${body}`);
    mailLink.textContent =
      state.lang === 'ko'
        ? `PayPal 인보이스 요청 (${meta.price})`
        : `Request PayPal Invoice (${meta.price})`;

    const apifyLink = document.createElement('a');
    apifyLink.className = 'btn btn-secondary';
    apifyLink.setAttribute('href', 'https://apify.com/signalcraft-labs/b2b-account-signal-enricher');
    apifyLink.setAttribute('target', '_blank');
    apifyLink.setAttribute('rel', 'noopener noreferrer');
    apifyLink.textContent = state.lang === 'ko' ? 'Apify에서 즉시 실행' : 'Run immediately on Apify';

    showCheckoutStatus({
      title:
        state.lang === 'ko'
          ? `${packLabel} 주문 안내`
          : `Order ${packLabel}`,
      message:
        state.lang === 'ko'
          ? `자동 PayPal 결제가 아직 활성화되지 않아 PayPal 인보이스(${PAYPAL_ORDER_EMAIL})로 즉시 발급해 드립니다. 결제 확인 즉시 B2B·Shopify API 공용 키를 전달해 드립니다.`
          : `Instant PayPal checkout is awaiting API activation. Request a PayPal invoice (${PAYPAL_ORDER_EMAIL}) below and we will issue your shared B2B + Shopify API key right away.`,
      actions: [mailLink, apifyLink],
    });
  } catch {
    showCheckoutStatus({
      title: state.lang === 'ko' ? '결제 연결 오류' : 'Checkout temporarily unavailable',
      message:
        state.lang === 'ko'
          ? `${PAYPAL_ORDER_EMAIL}로 원하시는 크레딧 팩(${meta.labelKo})을 알려주시면 PayPal 인보이스와 API 키를 보내드립니다.`
          : `Email ${PAYPAL_ORDER_EMAIL} with ${meta.labelEn} to receive a PayPal invoice and API key.`,
      actions: [],
    });
  } finally {
    btn.disabled = false;
    btn.textContent = origText;
  }
}

async function handleCheckoutReturn(params) {
  if (params.get('checkout') !== 'return') return;
  const orderId = params.get('token')?.trim();
  if (!orderId) return;
  try {
    const res = await fetch(`${API_BASE}/api/v1/checkout/capture`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId }),
    });
    const data = await res.json();
    if (res.ok && data.apiKey) {
      showCheckoutStatus({
        title: state.lang === 'ko' ? 'API 키 발급 완료' : 'Your SignalCraft API Key is ready',
        message:
          state.lang === 'ko'
            ? `잔여 크레딧: ${data.creditsRemaining}건. 이 키는 해시 저장되므로 지금 반드시 복사해 보관하세요.`
            : `${data.creditsRemaining} credits loaded. Save this key now — it is stored hashed and will not be shown again.`,
        apiKey: data.apiKey,
        actions: [],
      });
      window.history.replaceState({}, '', window.location.pathname);
    }
  } catch {
    // Fail silently on transient network issue
  }
}

function init() {
  // Language toggle
  for (const btn of document.querySelectorAll('.lang-btn')) {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang');
      if (next === 'en' || next === 'ko') {
        state.lang = next;
        applyLanguage();
      }
    });
  }

  // Live API Tester engine switch + form
  const engineBtns = [...document.querySelectorAll('.engine-btn')];
  for (const btn of engineBtns) {
    btn.addEventListener('click', () => {
      const eng = btn.getAttribute('data-engine');
      if (eng !== 'b2b' && eng !== 'shopify') return;
      state.liveEngine = eng;
      for (const item of engineBtns) {
        item.setAttribute('aria-pressed', String(item === btn));
      }
      updateTrialPlaceholder();
    });
  }

  const trialForm = document.getElementById('live-trial-form');
  const trialInput = document.getElementById('live-domain-input');
  if (trialForm) {
    trialForm.addEventListener('submit', (event) => {
      event.preventDefault();
      void runLiveTrial();
    });
  }
  if (trialInput) {
    trialInput.addEventListener('keydown', (event) => {
      if (event.isComposing || event.keyCode === 229) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        void runLiveTrial();
      }
    });
  }

  // Prepaid pack checkout buttons
  for (const btn of document.querySelectorAll('.pack-buy-btn')) {
    btn.addEventListener('click', () => {
      const packId = btn.getAttribute('data-pack');
      if (packId) void handlePackBuy(packId, btn);
    });
  }

  const copyApiKeyBtn = document.getElementById('copy-api-key-btn');
  if (copyApiKeyBtn) {
    copyApiKeyBtn.addEventListener('click', () => {
      const key = document.getElementById('checkout-api-key')?.textContent ?? '';
      if (key) void copyTextWithFeedback(key, copyApiKeyBtn, 'copyKey');
    });
  }

  // Domain tabs
  const domainTabs = [...document.querySelectorAll('.domain-tabs .tab-btn')];
  for (const tab of domainTabs) {
    tab.addEventListener('click', () => {
      const domain = tab.getAttribute('data-domain');
      if (!domain || !VERIFIED_ACCOUNTS[domain]) return;
      state.liveRecord = null;
      state.liveRecordEngine = null;
      state.domain = domain;
      for (const item of domainTabs) {
        item.setAttribute('aria-selected', String(item === tab));
      }
      const panel = document.getElementById('dossier-panel');
      if (panel) panel.setAttribute('aria-labelledby', tab.id);
      renderDossier();
    });
  }

  // View switch
  const viewButtons = [...document.querySelectorAll('.view-btn')];
  for (const btn of viewButtons) {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view');
      if (view !== 'structured' && view !== 'json') return;
      state.view = view;
      for (const item of viewButtons) {
        item.setAttribute('aria-pressed', String(item === btn));
      }
      renderDossier();
    });
  }

  // Persona selector
  const personaSelect = document.getElementById('persona-select');
  if (personaSelect) {
    personaSelect.addEventListener('change', () => {
      state.persona = personaSelect.value;
      renderDossier();
    });
  }

  // Copy JSON
  const copyJsonBtn = document.getElementById('copy-json-btn');
  if (copyJsonBtn) {
    copyJsonBtn.addEventListener('click', () => {
      const code = document.getElementById('dossier-json-code')?.textContent ?? '';
      void copyTextWithFeedback(code, copyJsonBtn, 'copyJson');
    });
  }

  // Integration snippet tabs
  const snippetTabs = [...document.querySelectorAll('.snippet-tabs .tab-btn')];
  for (const tab of snippetTabs) {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-snippet');
      if (!key || !SNIPPETS[key]) return;
      state.snippet = key;
      for (const item of snippetTabs) {
        item.setAttribute('aria-selected', String(item === tab));
      }
      const panel = document.getElementById('snippet-panel');
      if (panel) panel.setAttribute('aria-labelledby', tab.id);
      renderSnippet();
    });
  }

  // Copy snippet
  const copySnippetBtn = document.getElementById('copy-snippet-btn');
  if (copySnippetBtn) {
    copySnippetBtn.addEventListener('click', () => {
      const code = document.getElementById('snippet-code')?.textContent ?? '';
      void copyTextWithFeedback(code, copySnippetBtn, 'copySnippet');
    });
  }

  // Cost estimator form + IME-safe Enter handling + accessible steppers
  const estimatorForm = document.getElementById('estimator-form');
  const countInput = document.getElementById('domain-count');
  const tierSelect = document.getElementById('plan-tier-select');
  const stepDown = document.getElementById('step-down');
  const stepUp = document.getElementById('step-up');

  if (estimatorForm) {
    estimatorForm.addEventListener('submit', (event) => {
      event.preventDefault();
      renderEstimate();
    });
  }

  if (countInput) {
    countInput.addEventListener('input', () => renderEstimate());
    countInput.addEventListener('keydown', (event) => {
      // Mandatory Korean IME safety guard
      if (event.isComposing || event.keyCode === 229) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        renderEstimate();
      }
    });
  }

  if (tierSelect) {
    tierSelect.addEventListener('change', () => renderEstimate());
  }

  if (stepDown && countInput) {
    stepDown.addEventListener('click', () => {
      const current = Number(countInput.value) || 0;
      countInput.value = String(Math.max(1, current - 100));
      renderEstimate();
    });
  }

  if (stepUp && countInput) {
    stepUp.addEventListener('click', () => {
      const current = Number(countInput.value) || 0;
      countInput.value = String(Math.min(100000, current + 100));
      renderEstimate();
    });
  }

  for (const btn of document.querySelectorAll('.preset-btn')) {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-count');
      if (val && countInput) {
        countInput.value = val;
        renderEstimate();
      }
    });
  }

  // Initial URL locale check (?lang=ko) & PayPal return check
  const params = new URLSearchParams(window.location.search);
  if (params.get('lang') === 'ko') {
    state.lang = 'ko';
  }

  renderSnippet();
  applyLanguage();
  void handleCheckoutReturn(params);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
