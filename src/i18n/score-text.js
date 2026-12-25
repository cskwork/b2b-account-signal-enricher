// Sentences for scoring rules and outreach angles.

const plain = (value) => String(value).replace(/_/g, ' ');

// The API's wording, kept letter for letter. It goes into JSON and CSV, and proves that a line is one of ours.
const PITCHES = {
  velocity: (d) => `Expanding rapidly with ${d.recentRoles} new/updated roles in the last 30 days (${d.openRoles} total open).`,
  engineering: (d) => `Hiring ${d.engineering} Engineering/AI roles on ${d.provider ?? 'their career portal'}.`,
  aiAdopter: () => 'Already adopted AI-native web standards (llms.txt / agent-card.json).',
  aiGap: () => 'No llms.txt or agent-card.json detected yet — clear AI discoverability gap.',
  gtmTeam: (d) => `Scaling GTM team (${d.sales} Sales, ${d.marketing} Marketing open roles).`,
  gtmGap: () => 'No HubSpot/Salesforce/GA4 tracking detected across HTML or DNS — immediate GTM audit hook.',
  gtmTools: (d) => `Already investing in GTM tooling (${d.vendors.join(', ')}).`,
  llmsGap: () => 'Missing /llms.txt — concrete AI-search (GEO) optimization angle.',
  securityHiring: (d) => `Actively hiring ${d.security} Security/Compliance role(s).`,
  dmarcSecurity: (d) => `DMARC policy is currently '${d.policy}' — immediate email security gap.`,
  noTrustCenter: () => 'Runs an enterprise sales motion without a public Vanta/Drata/SafeBase Trust Center.',
  trustCenter: (d) => `Maintains a public Trust Center (${d.vendor ?? 'self-hosted'}) with ${d.certs.join(', ') || 'security disclosures'}.`,
  headcount: (d) => `Active headcount expansion (${d.engineering} Eng/AI, ${d.sales} Sales/GTM roles).`,
  dmarcOpener: (d) => `DMARC policy is '${d.policy}' — quick technical opener for outreach.`,
  certified: (d) => `Enterprise-ready buyer holding ${d.certs.join(', ')}.`,
  motion: (d) => `Operates a ${plain(d.motion)} pricing motion.`,
};

const MOTIONS = {
  freemium: ['It lets customers start free and pay later (freemium).', '무료로 시작한 뒤 유료로 바꾸는 방식으로 판매합니다(freemium).'],
  self_serve: ['Customers can sign up and pay without talking to sales (self-serve).', '고객이 상담 없이 직접 가입하고 결제하는 방식으로 판매합니다(셀프서비스).'],
  usage_based: ['Customers pay for what they use (usage-based pricing).', '사용한 만큼 요금을 받는 방식으로 판매합니다(사용량 기반).'],
  enterprise_sales_led: ['It sells through sales calls, not a public price list (sales-led).', '공개된 가격 대신 영업 상담을 거쳐 판매합니다(영업 상담형).'],
};

// What the visitor reads: first what it means for the customer, then the technical name in brackets. [en, ko]
const TALK = {
  velocity: (d) => (d.openRoles >= 10 && d.recentRoles >= d.openRoles
    ? [`All ${d.openRoles} open jobs carry a date from the last 30 days, so the whole board was probably republished. Ask which teams are really growing.`,
      `열려 있는 공고 ${d.openRoles}건의 날짜가 모두 최근 30일 안입니다. 채용 보드 전체를 다시 올렸을 가능성이 크므로, 실제로 어느 팀을 키우는지 물어보면 좋습니다.`]
    : [`It is hiring now: ${d.recentRoles} of ${d.openRoles} open jobs were posted or updated in the last 30 days.`,
      `지금 채용하고 있습니다. 열려 있는 공고 ${d.openRoles}건 중 ${d.recentRoles}건을 최근 30일 안에 올리거나 고쳤습니다.`]),
  engineering: (d) => [`It is looking for engineers and AI staff (${d.engineering} open jobs).`, `개발·AI 인력을 뽑고 있습니다(공고 ${d.engineering}건).`],
  aiAdopter: () => ['It already publishes a guide that helps AI services read the company correctly (llms.txt or agent-card.json).',
    'AI 서비스가 회사 정보를 정확히 읽도록 돕는 안내 파일을 이미 공개했습니다(llms.txt 또는 agent-card.json).'],
  aiGap: () => ['It has no guide yet that helps AI search and chatbots describe the company correctly (no llms.txt or agent-card.json).',
    'AI 검색이나 챗봇이 회사를 정확히 소개하도록 돕는 안내 파일이 아직 없습니다(llms.txt, agent-card.json 없음).'],
  gtmTeam: (d) => [`It is hiring for sales and marketing (${d.sales} sales, ${d.marketing} marketing jobs).`, `영업·마케팅 인력을 뽑고 있습니다(공고 영업 ${d.sales}건, 마케팅 ${d.marketing}건).`],
  gtmGap: () => ['We found no customer management or marketing tool. Ask what the team uses today (no HubSpot, Salesforce or GA4 seen).',
    '고객 관리나 마케팅 도구가 확인되지 않았습니다. 지금 무엇을 쓰는지 물어보기 좋습니다(HubSpot, Salesforce, GA4 미확인).'],
  gtmTools: (d) => [`It already pays attention to customer and marketing tools (${d.vendors.join(', ')}).`, `고객 관리·마케팅 도구를 이미 쓰고 있습니다(${d.vendors.join(', ')}).`],
  llmsGap: () => ['It has no guide yet that helps AI search describe the company correctly (no llms.txt).',
    'AI 검색이 회사를 정확히 소개하도록 돕는 안내 파일이 아직 없습니다(llms.txt 없음).'],
  securityHiring: (d) => [`It is looking for security staff (${d.security} open jobs).`, `보안 담당자를 뽑고 있습니다(공고 ${d.security}건).`],
  dmarcSecurity: (d) => forgedMail(d.policy),
  noTrustCenter: () => ['It sells to large companies but has no public page where they can check its security (no Trust Center).',
    '큰 회사를 상대로 판매하지만, 고객이 보안 자료를 확인할 공개 페이지가 없습니다(Trust Center 없음).'],
  trustCenter: (d) => [`It has a public page with its security documents (Trust Center${named(d)}).`, `고객이 보안 자료를 확인하는 공개 페이지를 운영합니다(Trust Center${named(d)}).`],
  headcount: (d) => [`It is hiring for its core teams (${d.engineering} engineering and AI, ${d.sales} sales jobs).`, `핵심 부서의 인력을 뽑고 있습니다(공고 개발·AI ${d.engineering}건, 영업 ${d.sales}건).`],
  dmarcOpener: (d) => forgedMail(d.policy),
  certified: (d) => [`It names security and privacy certifications on its site (${d.certs.join(', ')}).`, `보안·개인정보 관련 인증을 사이트에 공개했습니다(${d.certs.join(', ')}).`],
  motion: (d) => MOTIONS[d.motion] ?? [`Pricing model: ${plain(d.motion)}.`, `가격 모델: ${plain(d.motion)}`],
};

function named({ vendor, certs }) {
  const details = [vendor, ...certs].filter(Boolean).join(', ');
  return details ? `: ${details}` : '';
}

const forgedMail = (policy) => (policy === 'missing'
  ? ['It has no setting that stops emails sent in its name by somebody else (no DMARC record).',
    '다른 사람이 회사 이름을 사칭해 보낸 메일을 막는 설정이 없습니다(DMARC 기록 없음).']
  : ['Emails sent in its name by somebody else are not blocked. The protection is only watching (DMARC policy: none).',
    '다른 사람이 회사 이름을 사칭해 메일을 보내도 차단되지 않습니다. 보호 설정이 지켜보기만 하는 상태입니다(DMARC 정책: none).']);

// [en, ko] per rule id.
const RULES = {
  active_hiring_scale: ['Open roles', '진행 중인 채용 규모'],
  recent_hiring_velocity: ['Posted or updated in 30 days', '30일 내 신규·갱신 공고'],
  plg_pricing_motion: ['Public self-serve pricing', '공개된 셀프서비스 요금제'],
  mature_saas_stack: ['Number of online tools', '사용 중인 온라인 도구 수'],
  engineering_ai_expansion: ['Hiring engineering and AI', '엔지니어링·AI 채용'],
  agentic_web_adopter: ['Guide for AI services', 'AI 안내 파일 공개'],
  enterprise_pricing_motion: ['Sales-led pricing', '영업 상담형 요금제'],
  billing_stack: ['Billing tool in use', '결제 도구 사용'],
  business_email: ['Business email provider', '기업용 이메일 사용'],
  developer_docs: ['Public docs or GitHub', '공개 문서 또는 GitHub'],
  gtm_team_expansion: ['Hiring sales and marketing', '영업·마케팅 채용'],
  gtm_tool_gap: ['No marketing tools found', '마케팅 도구 미확인'],
  gtm_tools_in_use: ['Marketing tools in use', '마케팅 도구 사용'],
  missing_llms_txt: ['No guide for AI services', 'AI 안내 파일 없음'],
  security_hiring: ['Hiring security', '보안 직군 채용'],
  weak_dmarc: ['Forged email not blocked', '사칭 메일을 막지 않음'],
  no_trust_center: ['No public Trust Center', '공개 Trust Center 없음'],
  active_trust_program: ['Public Trust Center', '공개 Trust Center 운영'],
  no_security_txt: ['No contact for security reports', '보안 신고 창구 없음'],
  core_team_expansion: ['Hiring in core teams', '핵심 직군 채용'],
  trust_or_certifications: ['Trust Center or certifications', 'Trust Center 또는 인증'],
  integrations_or_docs: ['Integrations or docs', '연동 페이지 또는 문서'],
  shopify_storefront: ['Shopify storefront', 'Shopify 스토어 확인'],
  active_sku_catalog: ['Active catalog', '판매 중인 상품 규모'],
  strong_aov_margin: ['Average product price', '평균 상품 가격'],
  catalog_seo_cro_gap: ['Alt text or description gaps', 'alt 텍스트·설명 누락'],
  missing_reviews_app: ['No reviews app', '리뷰 앱 없음'],
  oos_revenue_leak: ['Out-of-stock variants', '품절된 옵션 비율'],
};

export function pitchText(pitch) {
  return PITCHES[pitch.id](pitch.data);
}

export function talkingPoint(pitch, lang) {
  return TALK[pitch.id](pitch.data)[lang === 'ko' ? 1 : 0];
}

export function ruleText(signal, lang, fallback = '') {
  const pair = Object.hasOwn(RULES, signal) ? RULES[signal] : null;
  if (pair) return pair[lang === 'ko' ? 1 : 0];
  return fallback || plain(signal);
}
