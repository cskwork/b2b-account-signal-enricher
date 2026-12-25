// Content of docs.html. Text is [English, Korean]. Limits and types follow the public OpenAPI file.

export const ENDPOINTS = [
  ['POST', '/api/v1/trial/b2b', ['One company, free. 5 lookups per IP address in 24 hours.', '회사 1곳 무료 조회. IP 주소마다 24시간에 5회']],
  ['POST', '/api/v1/trial/shopify', ['One store, free. Shares the same 5 lookups.', '스토어 1곳 무료 조회. 위의 5회를 함께 사용']],
  ['POST', '/api/v1/b2b/enrich', ['1 to 10 companies. Needs a key.', '회사 1~10곳 조회. 키 필요']],
  ['POST', '/api/v1/shopify/enrich', ['1 to 10 stores. Needs a key.', '스토어 1~10곳 조회. 키 필요']],
  ['GET', '/api/v1/balance', ['Credits left and usage. Needs a key.', '남은 크레딧과 사용량. 키 필요']],
  ['GET', '/api/health', ['Service status and credit packs.', '서비스 상태와 크레딧 팩']],
];

export const BODY_FIELDS = [
  ['domains', 'string[]', ['1 to 10 domains or URLs. Required.', '도메인 또는 URL 1~10개. 필수']],
  ['targetPersona', 'string', ['Who you sell to. Changes the score and outreach angles.', '판매 대상. 점수와 제안 포인트가 달라집니다']],
  ['includeHiringSignals', 'boolean', ['B2B only. Default true.', 'B2B 전용. 기본값 true']],
  ['includeTechAndDns', 'boolean', ['B2B only. Default true.', 'B2B 전용. 기본값 true']],
  ['includeCommercialAndAiReadiness', 'boolean', ['B2B only. Default true.', 'B2B 전용. 기본값 true']],
  ['includeCatalogAudit', 'boolean', ['Shopify only. Default true.', 'Shopify 전용. 기본값 true']],
  ['includePolicies', 'boolean', ['Shopify only. Default true.', 'Shopify 전용. 기본값 true']],
  ['requestTimeoutMs', 'integer', ['3,000 to 15,000. Default 10,000.', '3,000~15,000. 기본값 10,000']],
];

export const STATUSES = [
  ['ok', ['Record is complete. Costs 1 credit.', '레코드가 완전합니다. 1크레딧 차감']],
  ['partial', ['Some sources could not be read. Costs 1 credit.', '일부 정보를 읽지 못했습니다. 1크레딧 차감']],
  ['invalid_domain', ['Not a valid domain. 0 credits.', '올바른 도메인이 아닙니다. 0크레딧']],
  ['blocked_unsafe_target', ['Private or unsafe address. 0 credits.', '사설망이거나 안전하지 않은 주소입니다. 0크레딧']],
  ['unreachable', ['Site is down or blocks automated requests. 0 credits.', '사이트가 응답하지 않거나 자동 요청을 차단합니다. 0크레딧']],
];

export const ERRORS = [
  ['401', ['Key is missing or wrong.', '키가 없거나 잘못되었습니다.'], ['Check the Authorization header. No key yet?', 'Authorization 헤더를 확인해 주세요. 키가 아직 없다면 먼저 받아 주세요.'], './index.html#before-buying'],
  ['402', ['Not enough credits.', '크레딧이 부족합니다.'], ['Buy a pack, then send the remaining domains.', '크레딧 팩을 구매한 뒤 남은 도메인을 보내 주세요.']],
  ['422', ['Request body is not valid.', '요청 본문이 올바르지 않습니다.'], ['Send 1 to 10 domains and a persona from this page.', '도메인 1~10개와 이 문서에 있는 persona를 보내 주세요.']],
  ['429', ['Over 60 requests a minute, or the free lookups are used up.', '1분에 60회를 넘었거나 무료 조회를 모두 사용했습니다.'], ['Paid: wait a minute. Free: wait for resetAt.', '유료는 1분 뒤에, 무료는 resetAt 이후에 다시 시도해 주세요.']],
  ['500', ['The API failed internally.', 'API 내부에서 오류가 났습니다.'], ['Send the same request again.', '같은 요청을 다시 보내 주세요.']],
];

export const B2B_GROUPS = [
  { id: 'fields-identity', title: ['Company and status', '회사와 상태'], fields: [
    ['domain', 'string', ['Domain that was read', '조회한 도메인']],
    ['companyName', 'string | null', ['Name found on the site', '사이트에서 찾은 회사 이름']],
    ['status', 'string', ['Result of the lookup, see Response', '조회 결과. 응답 형식 참고']],
    ['errorReason', 'string | null', ['Why there is no record', '레코드가 없는 이유']],
    ['auditedAt', 'date', ['When the site was read, UTC', '사이트를 읽은 시각(UTC)']],
  ] },
  { id: 'fields-hiring', title: ['Hiring', '채용'], fields: [
    ['hiringAtsProvider', 'string | null', ['Job board system', '채용 시스템']],
    ['matchConfidence', 'string', ['verified_link, inferred_slug or none', 'verified_link, inferred_slug 또는 none']],
    ['openRolesTotal', 'number', ['Open roles now', '진행 중인 공고 수']],
    ['openRolesLast30d', 'number', ['Roles posted or updated in 30 days', '30일 안에 올리거나 갱신한 공고 수']],
    ['hiringEngineeringAi', 'number', ['Engineering and AI roles', '엔지니어링·AI 공고 수']],
    ['hiringSalesGtm', 'number', ['Sales and go-to-market roles', '영업·GTM 공고 수']],
    ['hiringSecurityGrc', 'number', ['Security and compliance roles', '보안·컴플라이언스 공고 수']],
    ['hiringMarketing', 'number', ['Marketing roles', '마케팅 공고 수']],
  ] },
  { id: 'fields-stack', title: ['Tech stack', '기술 스택'], fields: [
    ['verifiedSaasVendors', 'string[]', ['Tools confirmed by DNS records', 'DNS 레코드로 확인한 도구']],
    ['cloudInfraStack', 'string[]', ['Hosting and web framework', '호스팅과 웹 프레임워크']],
    ['crmMarketingStack', 'string[]', ['CRM and marketing tags', 'CRM·마케팅 태그']],
    ['billingStack', 'string[]', ['Billing tools', '결제 도구']],
    ['authSsoStack', 'string[]', ['Sign-in providers', '로그인 서비스']],
    ['emailProvider', 'string | null', ['Mail service from MX records', 'MX 레코드로 확인한 메일 서비스']],
  ] },
  { id: 'fields-trust', title: ['Security and pricing', '보안과 가격'], fields: [
    ['hasTrustCenter', 'boolean', ['Public Trust Center found', '공개 Trust Center 확인 여부']],
    ['trustCenterVendor', 'string | null', ['Vanta, Drata, SafeBase and others. null for its own page', 'Vanta, Drata, SafeBase 등. 자체 페이지는 null']],
    ['complianceCertifications', 'string[]', ['Certifications the site names. Not an audit.', '사이트에 표시된 인증. 심사 결과가 아닙니다']],
    ['hasSpf', 'boolean', ['SPF record exists', 'SPF 레코드 유무']],
    ['dmarcPolicy', 'string', ['reject, quarantine, none, missing or unknown', 'reject, quarantine, none, missing 또는 unknown']],
    ['hasSecurityTxt', 'boolean', ['security.txt exists', 'security.txt 유무']],
    ['pricingMotion', 'string', ['freemium, self_serve, usage_based, enterprise_sales_led or unknown', 'freemium, self_serve, usage_based, enterprise_sales_led 또는 unknown']],
    ['hasFreeTrial', 'boolean', ['Free trial offered', '무료 체험 제공 여부']],
  ] },
  { id: 'fields-web', title: ['AI readiness and contacts', 'AI 대응과 연락처'], fields: [
    ['hasLlmsTxt', 'boolean', ['llms.txt exists', 'llms.txt 유무']],
    ['hasAgentCard', 'boolean', ['agent-card.json exists', 'agent-card.json 유무']],
    ['robotsAiCrawlerPolicy', 'string', ['allow_all, block_major_ai or unspecified', 'allow_all, block_major_ai 또는 unspecified']],
    ['publicEmails', 'string[]', ['Addresses the company published', '회사가 공개한 이메일 주소']],
    ['linkedinUrl', 'string | null', ['Company page linked from the site', '사이트에 연결된 회사 페이지']],
    ['githubUrl', 'string | null', ['GitHub page linked from the site', '사이트에 연결된 GitHub 페이지']],
  ] },
  { id: 'fields-score', title: ['Score', '점수'], fields: [
    ['targetPersona', 'string', ['Persona the score is for', '점수 기준']],
    ['buyingIntentScore', 'number', ['0 to 100', '0~100']],
    ['buyingIntentTier', 'string', ['hot, warm, nurture or cold', 'hot, warm, nurture 또는 cold']],
    ['topPitchAngles', 'string[]', ['Up to three outreach angles, in English', '영어로 된 제안 포인트 최대 3개']],
    ['details', 'object', ['Latest roles, key pages, headers and scoreBreakdown', '최근 공고, 주요 페이지, 헤더, scoreBreakdown']],
  ] },
];

export const SHOPIFY_GROUPS = [
  { id: 'fields-store', title: ['Store and status', '스토어와 상태'], fields: [
    ['domain', 'string', ['Domain that was read', '조회한 도메인']],
    ['storeName', 'string | null', ['Store name', '스토어 이름']],
    ['status', 'string', ['Result of the lookup, see Response', '조회 결과. 응답 형식 참고']],
    ['errorReason', 'string | null', ['Why there is no record', '레코드가 없는 이유']],
    ['platform', 'string', ['shopify when confirmed', 'Shopify로 확인되면 shopify']],
    ['isShopifyPlus', 'boolean', ['Runs on Shopify Plus', 'Shopify Plus 사용 여부']],
    ['myshopifyDomain', 'string | null', ['Internal store address', '내부 스토어 주소']],
    ['storeCurrency', 'string | null', ['Currency code', '통화 코드']],
    ['storeCountry', 'string | null', ['Country code', '국가 코드']],
    ['publicEmails', 'string[]', ['Addresses the store published', '스토어가 공개한 이메일 주소']],
    ['auditedAt', 'date', ['When the store was read, UTC', '스토어를 읽은 시각(UTC)']],
  ] },
  { id: 'fields-catalog', title: ['Catalog', '카탈로그'], fields: [
    ['sampledProductCount', 'number', ['Products read from products.json', 'products.json에서 읽은 상품 수']],
    ['avgProductPrice', 'number', ['Average price in the store currency', '스토어 통화 기준 평균 가격']],
    ['outOfStockRatePct', 'number', ['Percent of sampled variants out of stock', '표본 옵션 중 품절 비율(%)']],
    ['missingAltImagesCount', 'number', ['Images without alt text', 'alt 텍스트가 없는 이미지 수']],
    ['thinDescriptionsCount', 'number', ['Products with very short text', '설명이 부족한 상품 수']],
    ['zeroPriceVariantsCount', 'number', ['Variants priced at zero', '가격이 0인 옵션 수']],
  ] },
  { id: 'fields-apps', title: ['Apps and payments', '앱과 결제'], fields: [
    ['emailSmsApps', 'string[]', ['Email and SMS', '이메일·SMS']],
    ['reviewsApps', 'string[]', ['Reviews', '리뷰']],
    ['returnsPostPurchaseApps', 'string[]', ['Returns and post-purchase', '반품·구매 후 관리']],
    ['subscriptionLoyaltyApps', 'string[]', ['Subscriptions and loyalty', '구독·적립']],
    ['helpdeskApps', 'string[]', ['Helpdesk', '고객 상담']],
    ['adsAnalyticsApps', 'string[]', ['Ads and analytics', '광고·분석']],
    ['paymentBnplMethods', 'string[]', ['Payment and pay-later options', '결제·후불 결제 수단']],
  ] },
  { id: 'fields-policies', title: ['Shipping and returns', '배송과 반품'], fields: [
    ['freeShippingThreshold', 'number | null', ['Order value for free shipping', '무료 배송 기준 금액']],
    ['returnWindowDays', 'number | null', ['Days to return an order', '반품 가능 일수']],
    ['hasFreeReturns', 'boolean', ['Returns are free', '무료 반품 여부']],
    ['hasRestockingFee', 'boolean', ['Restocking fee is charged', '재입고 수수료 여부']],
    ['offersInternationalShipping', 'boolean', ['Ships abroad', '해외 배송 여부']],
    ['carriersDetected', 'string[]', ['Carriers named in the policy', '정책에 표시된 배송사']],
  ] },
  { id: 'fields-opportunity', title: ['Score', '점수'], fields: [
    ['targetPersona', 'string', ['Persona the score is for', '점수 기준']],
    ['opportunityScore', 'number', ['0 to 100', '0~100']],
    ['opportunityTier', 'string', ['hot, warm, nurture or cold', 'hot, warm, nurture 또는 cold']],
    ['revenueLeaks', 'string[]', ['Problems found in the catalog and policies', '카탈로그와 정책에서 찾은 문제']],
    ['topPitchAngles', 'string[]', ['Up to three outreach angles, in English', '영어로 된 제안 포인트 최대 3개']],
    ['details', 'object', ['Theme, catalog sample, policy pages and scoreBreakdown', '테마, 카탈로그 표본, 정책 페이지, scoreBreakdown']],
  ] },
];

/** Points per rule id, as written in src/domain/scoring.js. The last column is the condition. */
export const RULE_POINTS = [
  { persona: null, rules: [
    ['active_hiring_scale', '7 / 14 / 22', ['1, 3 or 10 open roles and more', '공고 1건, 3건, 10건 이상']],
    ['recent_hiring_velocity', '10', ['3 or more in 30 days', '30일 안에 3건 이상']],
    ['plg_pricing_motion', '10', ['freemium, self_serve or usage_based', 'freemium, self_serve 또는 usage_based']],
    ['enterprise_pricing_motion', '12', ['enterprise_sales_led', 'enterprise_sales_led']],
    ['billing_stack', '8', ['Stripe, Paddle, Chargebee, Recurly or Adyen', 'Stripe, Paddle, Chargebee, Recurly 또는 Adyen']],
    ['business_email', '6 / 10', ['Google or Microsoft mail, or a security gateway', 'Google·Microsoft 메일, 또는 보안 게이트웨이']],
    ['mature_saas_stack', '5 / 10', ['2 or 5 tools and more', '도구 2개, 5개 이상']],
  ] },
  { persona: 'dev_ai_tools', rules: [
    ['engineering_ai_expansion', '10 / 18', ['1 or 3 roles and more', '공고 1건, 3건 이상']],
    ['developer_docs', '10', ['Docs or GitHub linked', '문서 또는 GitHub 링크 확인']],
    ['agentic_web_adopter', '8', ['Either file exists', '둘 중 하나가 있음']],
  ] },
  { persona: 'general_b2b', rules: [
    ['core_team_expansion', '14', ['1 sales or 2 engineering roles', '영업 1건 또는 엔지니어링 2건 이상']],
    ['trust_or_certifications', '10', ['Either is public', '둘 중 하나가 공개됨']],
    ['integrations_or_docs', '6', ['Either page exists', '둘 중 하나가 있음']],
  ] },
  { persona: 'sales_gtm_agency', rules: [
    ['gtm_team_expansion', '16', ['2 or more roles', '공고 2건 이상']],
    ['gtm_tool_gap', '14', ['No CRM or marketing tool found', 'CRM·마케팅 도구가 없음']],
    ['gtm_tools_in_use', '10', ['At least one found', '도구가 하나 이상 있음']],
    ['missing_llms_txt', '6', ['File is missing', '파일이 없음']],
  ] },
  { persona: 'security_grc', rules: [
    ['security_hiring', '18', ['1 or more roles', '공고 1건 이상']],
    ['weak_dmarc', '14', ['none or missing', 'none 또는 missing']],
    ['no_trust_center', '14', ['Sales-led company without one', '영업 상담형 회사인데 없음']],
    ['active_trust_program', '10', ['Found', '확인됨']],
    ['no_security_txt', '4', ['File is missing', '파일이 없음']],
  ] },
];
