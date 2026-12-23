// Recorded API answers, shown as samples and used as test fixtures. Nothing here is edited by hand.
// notion.so, figma.com and allbirds.com are complete trial responses. The three 2026-11-29 records were saved
// without their `details`, so they show fewer facts.

const NOTION = {
  domain: "notion.so",
  companyName: "Notion",
  status: "ok",
  errorReason: null,
  targetPersona: "dev_ai_tools",
  buyingIntentScore: 78,
  buyingIntentTier: "hot",
  hiringAtsProvider: "ashby",
  matchConfidence: "verified_link",
  openRolesTotal: 174,
  openRolesLast30d: 36,
  hiringEngineeringAi: 26,
  hiringSalesGtm: 85,
  hiringSecurityGrc: 8,
  hiringMarketing: 12,
  pricingMotion: "freemium",
  hasFreeTrial: false,
  hasTrustCenter: true,
  trustCenterVendor: null,
  complianceCertifications: [
    "CCPA",
    "GDPR",
    "HIPAA",
    "ISO 27001",
    "SOC 2"
  ],
  emailProvider: null,
  hasSpf: true,
  dmarcPolicy: "quarantine",
  crmMarketingStack: [],
  billingStack: [],
  cloudInfraStack: [
    "Cloudflare",
    "Next.js",
    "Vercel"
  ],
  authSsoStack: [],
  verifiedSaasVendors: [
    "Google Workspace / Search Console",
    "Meta Business"
  ],
  hasLlmsTxt: true,
  hasAgentCard: false,
  hasSecurityTxt: false,
  robotsAiCrawlerPolicy: "allow_all",
  publicEmails: [],
  linkedinUrl: null,
  githubUrl: null,
  topPitchAngles: [
    "Expanding rapidly with 36 new/updated roles in the last 30 days (174 total open).",
    "Hiring 26 Engineering/AI roles on ashby.",
    "Already adopted AI-native web standards (llms.txt / agent-card.json)."
  ],
  auditedAt: "2026-12-23T18:09:38.125Z",
  details: {
    finalUrl: "https://www.notion.com/",
    httpStatus: 200,
    metaDescription: "Notion is where your company’s knowledge and context lives so your team and agents can get more done, faster.",
    keyPages: {
      pricing: null,
      careers: null,
      security: null,
      integrations: null,
      docs: null,
      changelog: null
    },
    socialLinks: {
      linkedin: null,
      twitter: null,
      github: null,
      youtube: null
    },
    httpHeaders: {
      hasHsts: true,
      hasCsp: true,
      server: "cloudflare"
    },
    blockedAiCrawlers: [],
    hiring: {
      provider: "ashby",
      matchConfidence: "verified_link",
      boardSlug: "notion",
      boardUrl: "https://jobs.ashbyhq.com/notion",
      openRolesTotal: 174,
      openRolesLast30d: 36,
      remoteRolesCount: 109,
      hasSalaryTransparency: false,
      departments: {
        engineering_ai: 26,
        sales_gtm: 85,
        security_compliance: 8,
        data_analytics: 2,
        marketing: 12,
        product_design: 4,
        operations_finance: 24,
        other: 13
      },
      sampleRoles: [
        {
          title: "GTM Engineer, Marketing Systems",
          department: "Revenue Operations & Strategy ",
          location: "San Francisco, California",
          url: "https://jobs.ashbyhq.com/notion/c95e9307-edfd-4c4d-8020-1b6eef7c1e26",
          publishedAt: "2026-12-23T14:11:09.797+00:00"
        },
        {
          title: "Outcomes Architect",
          department: "Outcomes Architect",
          location: "Sydney, Australia",
          url: "https://jobs.ashbyhq.com/notion/a944b470-18fc-4f78-985e-b1160d4cb882",
          publishedAt: "2026-12-22T01:40:17.938+00:00"
        },
        {
          title: "GTM Recruiting Lead, APAC",
          department: "People",
          location: "Singapore",
          url: "https://jobs.ashbyhq.com/notion/9707e41b-35f5-4262-8fbc-ea3d0cce715f",
          publishedAt: "2026-12-21T23:37:55.062+00:00"
        },
        {
          title: "People Partner, Foundation",
          department: "People",
          location: "San Francisco, California",
          url: "https://jobs.ashbyhq.com/notion/52fd9d0c-053f-4944-9a0d-edb699c58555",
          publishedAt: "2026-12-21T20:55:53.186+00:00"
        },
        {
          title: "Enterprise Business Development Representative",
          department: "Sales",
          location: "New York, New York",
          url: "https://jobs.ashbyhq.com/notion/9c657032-41df-4799-99e6-28c8da06d5cb",
          publishedAt: "2026-12-21T18:35:42.606+00:00"
        },
        {
          title: "Enterprise Business Development Representative",
          department: "Sales",
          location: "San Francisco, California",
          url: "https://jobs.ashbyhq.com/notion/9a406802-a19e-4b0f-b1e5-340b3a7af6fd",
          publishedAt: "2026-12-21T18:11:45.983+00:00"
        },
        {
          title: "Billing Support Specialist - CX",
          department: "Customer Experience",
          location: "San Francisco, California",
          url: "https://jobs.ashbyhq.com/notion/18af969b-f135-4609-a932-1383cdc75774",
          publishedAt: "2026-12-18T18:10:36.397+00:00"
        },
        {
          title: "Customer Security Assurance Analyst",
          department: "Engineering",
          location: "Seoul, South Korea",
          url: "https://jobs.ashbyhq.com/notion/c2dbf320-838c-4740-8744-54393fc6f823",
          publishedAt: "2026-12-18T00:27:43.050+00:00"
        },
        {
          title: "Applied AI Architect, Enterprise",
          department: "Sales",
          location: "San Francisco, California",
          url: "https://jobs.ashbyhq.com/notion/f1c9385c-3be2-4f91-afdf-dadf302b5fe5",
          publishedAt: "2026-12-17T21:41:08.363+00:00"
        },
        {
          title: "Video Lead",
          department: "Marketing",
          location: "San Francisco, California",
          url: "https://jobs.ashbyhq.com/notion/7fd77861-6fe7-45ba-958a-97ebe33f642d",
          publishedAt: "2026-12-17T01:43:25.133+00:00"
        }
      ]
    },
    scoreBreakdown: [
      {
        signal: "active_hiring_scale",
        points: 22,
        reason: "174 active open roles on ashby"
      },
      {
        signal: "recent_hiring_velocity",
        points: 10,
        reason: "36 roles posted/updated within 30 days"
      },
      {
        signal: "plg_pricing_motion",
        points: 10,
        reason: "Transparent freemium pricing detected"
      },
      {
        signal: "mature_saas_stack",
        points: 10,
        reason: "5 verified SaaS/infrastructure tools detected"
      },
      {
        signal: "engineering_ai_expansion",
        points: 18,
        reason: "Hiring 26 Engineering/AI roles"
      },
      {
        signal: "agentic_web_adopter",
        points: 8,
        reason: "Published llms.txt or A2A agent-card.json (early AI adopter)"
      }
    ]
  }
};

const FIGMA = {
  domain: "figma.com",
  companyName: "Figma",
  status: "ok",
  errorReason: null,
  targetPersona: "security_grc",
  buyingIntentScore: 94,
  buyingIntentTier: "hot",
  hiringAtsProvider: "greenhouse",
  matchConfidence: "verified_link",
  openRolesTotal: 152,
  openRolesLast30d: 38,
  hiringEngineeringAi: 38,
  hiringSalesGtm: 58,
  hiringSecurityGrc: 5,
  hiringMarketing: 14,
  pricingMotion: "self_serve",
  hasFreeTrial: false,
  hasTrustCenter: true,
  trustCenterVendor: null,
  complianceCertifications: [
    "FedRAMP",
    "GDPR",
    "ISO 27001",
    "ISO 42001",
    "SOC 2 Type II"
  ],
  emailProvider: "Google Workspace",
  hasSpf: true,
  dmarcPolicy: "quarantine",
  crmMarketingStack: [],
  billingStack: [],
  cloudInfraStack: [
    "AWS CloudFront",
    "Netlify",
    "Next.js"
  ],
  authSsoStack: [],
  verifiedSaasVendors: [
    "1Password",
    "Apple Business",
    "Atlassian",
    "DocuSign",
    "Figma",
    "Google Workspace / Search Console",
    "Linear",
    "Microsoft 365",
    "Notion",
    "OpenAI",
    "Postman",
    "Stripe",
    "Zendesk",
    "Zoom"
  ],
  hasLlmsTxt: false,
  hasAgentCard: false,
  hasSecurityTxt: true,
  robotsAiCrawlerPolicy: "block_major_ai",
  publicEmails: [],
  linkedinUrl: null,
  githubUrl: null,
  topPitchAngles: [
    "Expanding rapidly with 38 new/updated roles in the last 30 days (152 total open).",
    "Actively hiring 5 Security/Compliance role(s).",
    "Maintains a public Trust Center (self-hosted) with FedRAMP, GDPR, ISO 27001, ISO 42001, SOC 2 Type II."
  ],
  auditedAt: "2026-12-23T22:31:16.883Z",
  details: {
    finalUrl: "https://www.figma.com/",
    httpStatus: 200,
    metaDescription: "Figma is the canvas where design, code, and AI come together. From first idea to shipped product — go from concept to production with your whole team, in one place.",
    keyPages: {
      pricing: "https://www.figma.com/pricing/",
      careers: "https://www.figma.com/careers/",
      security: null,
      integrations: null,
      docs: "https://www.figma.com/developers",
      changelog: null
    },
    socialLinks: {
      linkedin: null,
      twitter: "https://x.com/figma",
      github: null,
      youtube: null
    },
    httpHeaders: {
      hasHsts: true,
      hasCsp: true,
      server: null
    },
    blockedAiCrawlers: [
      "ccbot",
      "claudebot",
      "google-extended",
      "gptbot"
    ],
    hiring: {
      provider: "greenhouse",
      matchConfidence: "verified_link",
      boardSlug: "figma",
      boardUrl: "https://boards.greenhouse.io/figma",
      openRolesTotal: 152,
      openRolesLast30d: 38,
      remoteRolesCount: 0,
      hasSalaryTransparency: true,
      departments: {
        engineering_ai: 38,
        sales_gtm: 58,
        security_compliance: 5,
        data_analytics: 1,
        marketing: 14,
        product_design: 16,
        operations_finance: 19,
        other: 1
      },
      sampleRoles: [
        {
          title: "Technical Program Manager, Business Systems ",
          department: "Business Operations",
          location: "San Francisco, CA • New York, NY • United States",
          url: "https://boards.greenhouse.io/figma/jobs/6298084004?gh_jid=6298084004",
          publishedAt: "2026-12-18T09:11:21-05:00"
        },
        {
          title: "Sales Operations Manager (London, United Kingdom)",
          department: "Sales",
          location: "London, England",
          url: "https://boards.greenhouse.io/figma/jobs/6295398004?gh_jid=6295398004",
          publishedAt: "2026-12-18T04:57:33-05:00"
        },
        {
          title: "International Communications Manager (London, United Kingdom)",
          department: "Marketing",
          location: "London, England",
          url: "https://boards.greenhouse.io/figma/jobs/6293029004?gh_jid=6293029004",
          publishedAt: "2026-12-17T10:31:03-05:00"
        },
        {
          title: "Growth Marketing Manager",
          department: "Marketing",
          location: "San Francisco, CA • New York, NY • United States",
          url: "https://boards.greenhouse.io/figma/jobs/6281440004?gh_jid=6281440004",
          publishedAt: "2026-12-17T10:30:35-05:00"
        },
        {
          title: "Manager, Sales - Figma Weave (New York, United States)",
          department: "Figma Weave",
          location: "New York, NY • United States",
          url: "https://boards.greenhouse.io/figma/jobs/6291572004?gh_jid=6291572004",
          publishedAt: "2026-12-16T16:17:31-05:00"
        },
        {
          title: "Senior Revenue Accountant",
          department: "Business Operations",
          location: "San Francisco, CA • New York, NY • United States",
          url: "https://boards.greenhouse.io/figma/jobs/6290596004?gh_jid=6290596004",
          publishedAt: "2026-12-16T14:24:29-05:00"
        },
        {
          title: "HRIS Program Manager, Integrations",
          department: "People",
          location: "San Francisco, CA • New York, NY • United States",
          url: "https://boards.greenhouse.io/figma/jobs/6290543004?gh_jid=6290543004",
          publishedAt: "2026-12-15T10:18:36-05:00"
        },
        {
          title: "Events Manager, Partnerships",
          department: "Marketing",
          location: "San Francisco, CA • New York, NY • United States",
          url: "https://boards.greenhouse.io/figma/jobs/6286031004?gh_jid=6286031004",
          publishedAt: "2026-12-15T08:55:39-05:00"
        },
        {
          title: "Communications Manager (São Paulo, Brazil)",
          department: "Marketing",
          location: "São Paulo, Brazil",
          url: "https://boards.greenhouse.io/figma/jobs/6291419004?gh_jid=6291419004",
          publishedAt: "2026-12-15T07:28:09-05:00"
        },
        {
          title: "Senior Account Executive - Figma Weave (Singapore)",
          department: "Figma Weave",
          location: "Singapore",
          url: "https://boards.greenhouse.io/figma/jobs/6288962004?gh_jid=6288962004",
          publishedAt: "2026-12-14T21:52:38-05:00"
        }
      ]
    },
    scoreBreakdown: [
      {
        signal: "active_hiring_scale",
        points: 22,
        reason: "152 active open roles on greenhouse"
      },
      {
        signal: "recent_hiring_velocity",
        points: 10,
        reason: "38 roles posted/updated within 30 days"
      },
      {
        signal: "plg_pricing_motion",
        points: 10,
        reason: "Transparent self_serve pricing detected"
      },
      {
        signal: "billing_stack",
        points: 8,
        reason: "Active billing stack: Stripe"
      },
      {
        signal: "business_email",
        points: 6,
        reason: "Verified business email on Google Workspace"
      },
      {
        signal: "mature_saas_stack",
        points: 10,
        reason: "17 verified SaaS/infrastructure tools detected"
      },
      {
        signal: "security_hiring",
        points: 18,
        reason: "Hiring 5 Security/GRC role(s)"
      },
      {
        signal: "active_trust_program",
        points: 10,
        reason: "Public Trust Center detected (self-hosted)"
      }
    ]
  }
};

const ALLBIRDS = {
  domain: "allbirds.com",
  storeName: "Allbirds",
  status: "ok",
  errorReason: null,
  platform: "shopify",
  storeCurrency: "USD",
  storeCountry: "US",
  myshopifyDomain: "weareallbirds.myshopify.com",
  isShopifyPlus: true,
  targetPersona: "cro_agency",
  opportunityScore: 84,
  opportunityTier: "hot",
  sampledProductCount: 50,
  avgProductPrice: 71.6,
  outOfStockRatePct: 55.7,
  missingAltImagesCount: 208,
  thinDescriptionsCount: 3,
  zeroPriceVariantsCount: 0,
  freeShippingThreshold: 100,
  returnWindowDays: 15,
  hasFreeReturns: true,
  hasRestockingFee: false,
  offersInternationalShipping: false,
  emailSmsApps: [
    "Attentive"
  ],
  reviewsApps: [],
  returnsPostPurchaseApps: [
    "Redo"
  ],
  subscriptionLoyaltyApps: [],
  helpdeskApps: [],
  adsAnalyticsApps: [
    "Google Tag Manager",
    "Triple Whale"
  ],
  paymentBnplMethods: [
    "Amazon Pay",
    "Apple Pay",
    "Shop Pay"
  ],
  carriersDetected: [],
  publicEmails: [
    "help@allbirds.com"
  ],
  revenueLeaks: [
    "208 product images missing alt text in sampled catalog",
    "High out-of-stock rate (55.7% of sampled variants unavailable)"
  ],
  topPitchAngles: [
    "Found 208 missing product alt tags across 50 sampled SKUs.",
    "Running storefront without a detectable reviews/UGC engine (Judge.me, Okendo, Yotpo, Loox).",
    "55.7% of sampled product variants are out of stock: back-in-stock flow opportunity."
  ],
  auditedAt: "2026-12-23T18:09:40.279Z",
  details: {
    finalUrl: "https://www.allbirds.com/",
    httpStatus: 200,
    metaDescription: "Allbirds: The world’s most comfortable shoes, flats, and clothing made with natural materials like merino wool and eucalyptus. FREE shipping & returns.",
    storeCurrency: "USD",
    storeCountry: "US",
    myshopifyDomain: "weareallbirds.myshopify.com",
    isShopifyPlus: true,
    shopifyThemeName: "[DNAM Theme July 2026]",
    socialLinks: {
      instagram: "https://www.instagram.com/allbirds",
      tiktok: "https://www.tiktok.com/@weareallbirds",
      facebook: "https://www.facebook.com/weareallbirds",
      youtube: "https://www.youtube.com/channel/UCnGErLCau5qNJ0Xwe6uEyTw"
    },
    catalog: {
      catalogAccessible: true,
      sampledProductCount: 50,
      sampledVariantCount: 352,
      avgProductPrice: 71.6,
      minProductPrice: 14,
      maxProductPrice: 130,
      outOfStockVariantsCount: 196,
      outOfStockRatePct: 55.7,
      missingAltImagesCount: 208,
      thinDescriptionsCount: 3,
      zeroPriceVariantsCount: 0,
      vendorsCount: 1,
      sampleProductTitles: [
        "Women's Wool Cruiser Slip On - Shadow Blue (Natural White Sole)",
        "Men's Cruiser Slip On - Deep Navy (Natural White Sole)",
        "Men's Tree Runner - Wheat (Beige Sole)",
        "Men's Wool Runner - Natural Grey (Light Grey Sole)",
        "Anytime No Show Heel Grip Sock - Blizzard"
      ]
    },
    policies: {
      shippingPolicyUrl: "https://www.allbirds.com/policies/shipping-policy",
      returnPolicyUrl: "https://www.allbirds.com/pages/returns-exchanges",
      freeShippingThreshold: 100,
      returnWindowDays: 15,
      hasFreeReturns: true,
      hasRestockingFee: false,
      offersInternationalShipping: false,
      carriersDetected: []
    },
    scoreBreakdown: [
      {
        signal: "shopify_storefront",
        points: 14,
        reason: "Confirmed Shopify storefront"
      },
      {
        signal: "active_sku_catalog",
        points: 14,
        reason: "50+ active products in public catalog"
      },
      {
        signal: "strong_aov_margin",
        points: 10,
        reason: "Healthy average SKU price ($71.6)"
      },
      {
        signal: "catalog_seo_cro_gap",
        points: 20,
        reason: "Verified product alt-text or description leaks"
      },
      {
        signal: "missing_reviews_app",
        points: 14,
        reason: "No dedicated review/UGC app detected"
      },
      {
        signal: "oos_revenue_leak",
        points: 12,
        reason: "55.7% variant out-of-stock rate"
      }
    ]
  }
};

const NOVEMBER_ACCOUNTS = [
  {
    domain: "linear.app",
    companyName: "Linear",
    status: "ok",
    hiringAtsProvider: "ashby",
    matchConfidence: "inferred_slug",
    openRolesTotal: 30,
    openRolesLast30d: 3,
    hiringEngineeringAi: 10,
    hiringSalesGtm: 14,
    hiringSecurityGrc: 0,
    hiringMarketing: 2,
    pricingMotion: "self_serve",
    hasFreeTrial: false,
    hasTrustCenter: true,
    trustCenterVendor: null,
    complianceCertifications: [
      "GDPR",
      "HIPAA",
      "ISO 27001",
      "SOC 2 Type II"
    ],
    emailProvider: "Google Workspace",
    hasSpf: true,
    dmarcPolicy: "reject",
    crmMarketingStack: [],
    billingStack: [],
    cloudInfraStack: [
      "Cloudflare",
      "Next.js"
    ],
    authSsoStack: [],
    verifiedSaasVendors: [
      "Amazon SES",
      "Apple Business",
      "DocuSign",
      "Google Workspace / Search Console",
      "HubSpot",
      "Linear",
      "Microsoft 365",
      "Notion",
      "OpenAI",
      "Postmark",
      "Slack",
      "Stripe",
      "Zoom"
    ],
    hasLlmsTxt: true,
    hasAgentCard: false,
    hasSecurityTxt: true,
    robotsAiCrawlerPolicy: "allow_all",
    hasDocsOrGithub: true,
    hasIntegrations: true,
    auditedAt: "2026-11-29T09:09:24Z"
  },
  {
    domain: "vercel.com",
    companyName: "Vercel",
    status: "ok",
    hiringAtsProvider: "greenhouse",
    matchConfidence: "inferred_slug",
    openRolesTotal: 85,
    openRolesLast30d: 85,
    hiringEngineeringAi: 22,
    hiringSalesGtm: 21,
    hiringSecurityGrc: 7,
    hiringMarketing: 6,
    pricingMotion: "usage_based",
    hasFreeTrial: true,
    hasTrustCenter: true,
    trustCenterVendor: null,
    complianceCertifications: [
      "GDPR",
      "HIPAA",
      "ISO 27001",
      "ISO 42001",
      "PCI DSS",
      "SOC 2"
    ],
    emailProvider: "Google Workspace",
    hasSpf: true,
    dmarcPolicy: "quarantine",
    crmMarketingStack: [],
    billingStack: [],
    cloudInfraStack: [
      "Next.js",
      "Vercel"
    ],
    authSsoStack: [],
    verifiedSaasVendors: [
      "Ahrefs",
      "Amazon SES",
      "Apple Business",
      "DocuSign",
      "Google Workspace / Search Console",
      "Microsoft 365",
      "OpenAI",
      "Postmark",
      "Salesforce",
      "SendGrid",
      "Stripe",
      "Zoom"
    ],
    hasLlmsTxt: true,
    hasAgentCard: false,
    hasSecurityTxt: true,
    robotsAiCrawlerPolicy: "allow_all",
    hasDocsOrGithub: true,
    hasIntegrations: true,
    auditedAt: "2026-11-29T09:09:24Z"
  },
  {
    domain: "stripe.com",
    companyName: "Stripe",
    status: "ok",
    hiringAtsProvider: "greenhouse",
    matchConfidence: "inferred_slug",
    openRolesTotal: 771,
    openRolesLast30d: 771,
    hiringEngineeringAi: 181,
    hiringSalesGtm: 219,
    hiringSecurityGrc: 22,
    hiringMarketing: 36,
    pricingMotion: "usage_based",
    hasFreeTrial: false,
    hasTrustCenter: true,
    trustCenterVendor: null,
    complianceCertifications: [
      "SOC 2 Type II"
    ],
    emailProvider: "Google Workspace",
    hasSpf: true,
    dmarcPolicy: "reject",
    crmMarketingStack: [],
    billingStack: [],
    cloudInfraStack: [
      "Next.js"
    ],
    authSsoStack: [],
    verifiedSaasVendors: [
      "Apple Business",
      "Atlassian",
      "DocuSign",
      "Google Workspace / Search Console",
      "Linear",
      "Meta Business",
      "Microsoft 365",
      "OpenAI",
      "Postman",
      "Stripe"
    ],
    hasLlmsTxt: true,
    hasAgentCard: false,
    hasSecurityTxt: true,
    robotsAiCrawlerPolicy: "allow_all",
    hasDocsOrGithub: true,
    hasIntegrations: false,
    auditedAt: "2026-11-29T09:09:24Z"
  }
];

const asEntry = (engine) => (record) => ({ engine, record, savedAt: record.auditedAt });

export const SAMPLES = [
  ...[NOTION, FIGMA, ...NOVEMBER_ACCOUNTS].map(asEntry('b2b')),
  asEntry('shopify')(ALLBIRDS),
];
