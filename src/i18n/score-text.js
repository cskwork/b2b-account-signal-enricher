// Sentences for scoring rules and outreach angles. The English angles match the API's wording.

const plain = (value) => String(value).replace(/_/g, ' ');

const PITCHES = {
  en: {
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
  },
  ko: {
    velocity: (d) => `최근 30일 동안 공고 ${d.recentRoles}건을 새로 올리거나 갱신했습니다(전체 ${d.openRoles}건).`,
    engineering: (d) => `${d.provider ?? '채용 페이지'}에서 엔지니어링·AI 직군 공고 ${d.engineering}건을 게시하고 있습니다.`,
    aiAdopter: () => '/llms.txt 또는 agent-card.json을 이미 공개하고 있어 AI 웹 표준을 일찍 도입한 회사입니다.',
    aiGap: () => '/llms.txt와 agent-card.json이 아직 없으므로 AI 검색 대응을 제안할 수 있습니다.',
    gtmTeam: (d) => `영업·마케팅 조직을 확장하고 있습니다(영업 ${d.sales}건, 마케팅 ${d.marketing}건).`,
    gtmGap: () => 'HTML과 DNS에서 HubSpot·Salesforce·GA4가 감지되지 않아 GTM 진단을 제안할 수 있습니다.',
    gtmTools: (d) => `이미 GTM 도구(${d.vendors.join(', ')})에 투자하고 있습니다.`,
    llmsGap: () => '/llms.txt가 없으므로 AI 검색(GEO) 최적화를 제안할 수 있습니다.',
    securityHiring: (d) => `보안·컴플라이언스 직군 공고 ${d.security}건을 게시하고 있습니다.`,
    dmarcSecurity: (d) => `DMARC 정책이 '${d.policy}' 상태이므로 이메일 보안 강화를 제안할 수 있습니다.`,
    noTrustCenter: () => '엔터프라이즈 영업 모델을 운영하지만 공개된 Trust Center가 없습니다.',
    trustCenter: (d) => `공개 Trust Center(${d.vendor ?? '자체 구축'})에서 ${d.certs.join(', ') || '보안 문서'} 정보를 제공합니다.`,
    headcount: (d) => `핵심 조직이 확장되고 있습니다(엔지니어링·AI ${d.engineering}건, 영업·GTM ${d.sales}건).`,
    dmarcOpener: (d) => `DMARC 정책이 '${d.policy}' 상태이므로 첫 연락에서 언급하기 좋은 기술 주제입니다.`,
    certified: (d) => `${d.certs.join(', ')} 인증 정보를 공개한 회사입니다.`,
    motion: (d) => `${plain(d.motion)} 가격 모델을 운영하고 있습니다.`,
  },
};

// [en, ko] per rule id.
const RULES = {
  active_hiring_scale: ['Open roles', '진행 중인 채용 규모'],
  recent_hiring_velocity: ['Posted or updated in 30 days', '30일 내 신규·갱신 공고'],
  plg_pricing_motion: ['Public self-serve pricing', '공개된 셀프서비스 요금제'],
  mature_saas_stack: ['Breadth of SaaS stack', '사용 중인 SaaS 규모'],
  engineering_ai_expansion: ['Hiring engineering and AI', '엔지니어링·AI 채용'],
  agentic_web_adopter: ['llms.txt or agent card', 'llms.txt 또는 agent card'],
  enterprise_pricing_motion: ['Sales-led pricing', '영업 상담형 요금제'],
  billing_stack: ['Billing tool in use', '결제 도구 사용'],
  business_email: ['Business email provider', '기업용 이메일 사용'],
  developer_docs: ['Public docs or GitHub', '공개 문서 또는 GitHub'],
  gtm_team_expansion: ['Hiring sales and marketing', '영업·마케팅 채용'],
  gtm_tool_gap: ['No GTM tools detected', 'GTM 도구 미감지'],
  gtm_tools_in_use: ['GTM tools in use', 'GTM 도구 사용'],
  missing_llms_txt: ['No llms.txt', 'llms.txt 없음'],
  security_hiring: ['Hiring security', '보안 직군 채용'],
  weak_dmarc: ['Weak DMARC policy', '취약한 DMARC 정책'],
  no_trust_center: ['No public Trust Center', '공개 Trust Center 없음'],
  active_trust_program: ['Public Trust Center', '공개 Trust Center 운영'],
  no_security_txt: ['No security.txt', 'security.txt 없음'],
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

export function pitchText(pitch, lang) {
  return PITCHES[lang][pitch.id](pitch.data);
}

export function ruleText(signal, lang, fallback = '') {
  const pair = Object.hasOwn(RULES, signal) ? RULES[signal] : null;
  if (pair) return pair[lang === 'ko' ? 1 : 0];
  return fallback || plain(signal);
}
