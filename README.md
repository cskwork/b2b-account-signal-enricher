# SignalCraft Labs — B2B Account & Shopify DTC Enrichment API

Zero-proxy HTTP enrichment API for **B2B domains** and **Shopify / DTC storefronts** built for **Clay**, **n8n**, **Make**, and **AI agents** — no external API keys, no headless browser bloat, and **$0 charged on invalid or WAF-blocked targets**.

- **Live Interactive Tester (5 free lookups/day, no signup)**: https://cskwork.github.io/b2b-account-signal-enricher/
- **Production REST API**: https://signalcraft-api.vercel.app
- **OpenAPI 3.1 Spec**: https://signalcraft-api.vercel.app/api/openapi.json
- **AI / Agent Directory (`llms.txt`)**: https://cskwork.github.io/b2b-account-signal-enricher/llms.txt

---

## Try It in 5 Seconds (No API Key Needed)

```bash
# Free B2B Domain Enrichment (5 free lookups/day per IP)
curl -X POST "https://signalcraft-api.vercel.app/api/v1/trial/b2b" \
  -H "Content-Type: application/json" \
  -d '{"domain":"linear.app","targetPersona":"dev_ai_tools"}'

# Free Shopify / DTC Store Audit
curl -X POST "https://signalcraft-api.vercel.app/api/v1/trial/shopify" \
  -H "Content-Type: application/json" \
  -d '{"domain":"allbirds.com","targetPersona":"cro_agency"}'
```

## What Each Endpoint Extracts

### 1. B2B Account Signal Enricher (`POST /api/v1/b2b/enrich`)
- **Live ATS Hiring Velocity (9 Public Boards)**: Greenhouse, Lever, Ashby, SmartRecruiters, Recruitee, Workable, Breezy, Teamtailor, BambooHR — open roles, 30-day newly posted velocity, 7 department splits, and `matchConfidence` (`verified_link` vs `inferred_slug`).
- **DNS + Cloudflare/Google DoH Tech Stack**: Resolves enterprise TXT records past UDP's 512-byte truncation limit to detect SPF, DMARC policy, email gateway, and 38 backend SaaS verification tokens (OpenAI, Atlassian, Slack, Notion, DocuSign, HubSpot, Salesforce, Stripe, etc.).
- **Trust Center, Compliance & Pricing**: Vanta / Drata / SafeBase / Secureframe Trust Center detection, SOC 2 Type II / ISO 27001 / HIPAA / GDPR badges, pricing motion (`freemium`, `self_serve`, `usage_based`, `enterprise_sales_led`), `/llms.txt`, `security.txt`, and AI crawler policy.
- **Deterministic 0–100 ICP Score & Outreach Hooks**: Tailored for `general_b2b`, `dev_ai_tools`, `sales_gtm_agency`, or `security_grc`.

### 2. Shopify / DTC Revenue-Leak Enricher (`POST /api/v1/shopify/enrich`)
- **Storefront & Tech Stack**: Shopify Plus detection, currency/country, 50+ installed DTC apps (email/SMS, reviews, returns, loyalty, subscriptions, helpdesk), and BNPL/payment badges.
- **Shipping & Return Policies**: Free shipping threshold, return window days, free returns flag, restocking fees, international shipping.
- **Catalog Audit (`/products.json`)**: Sampled product count, average price, out-of-stock rate %, missing alt-text count, thin descriptions, and agency pitch angles.

## Batch Production Call (`Authorization: Bearer <API_KEY>`)

```bash
curl -X POST "https://signalcraft-api.vercel.app/api/v1/b2b/enrich" \
  -H "Authorization: Bearer <YOUR_SIGNALCRAFT_API_KEY>" \
  -H "Content-Type: application/json" \
  -d '{
    "domains": ["linear.app", "vercel.com", "stripe.com"],
    "targetPersona": "dev_ai_tools"
  }'
```

## Ready-to-Import n8n Workflows
- [workflows/n8n-b2b-enrichment.json](./workflows/n8n-b2b-enrichment.json)
- [workflows/n8n-shopify-audit.json](./workflows/n8n-shopify-audit.json)

## Prepaid API Credit Packs (Non-Expiring · Shared Across Both Endpoints)

| Pack | Credits | Price (USD) | Unit Cost |
| --- | ---: | ---: | ---: |
| Starter Pack | 1,000 | $15.00 | $0.015 / domain |
| Growth Pack | 5,000 | $65.00 | $0.013 / domain |
| Scale Pack | 20,000 | $240.00 | $0.012 / domain |

- Invalid domains, SSRF-blocked targets, and strict WAF-blocked (`unreachable`) sites automatically refund **0 credits**.
- Also available on Apify Store: [B2B Account Signal Enricher](https://apify.com/signalcraft-labs/b2b-account-signal-enricher) · [Shopify DTC Enricher](https://apify.com/signalcraft-labs/shopify-dtc-revenue-leak-enricher).
