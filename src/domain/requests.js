// Builds ready-to-run requests for a list of domains. Every function returns plain text.

import { toBatches } from './domains.js';

export const API_BASE = 'https://signalcraft-api.vercel.app';

export const ENGINES = {
  b2b: {
    path: '/api/v1/b2b/enrich',
    trialPath: '/api/v1/trial/b2b',
    actor: 'signalcraft-labs/b2b-account-signal-enricher',
    examples: ['linear.app', 'vercel.com', 'stripe.com'],
    score: 'buyingIntentScore',
    hotFrom: 70,
    chainPersona: 'sales_gtm_agency',
    workflow: {
      name: 'SignalCraft B2B Account Enrichment (Direct REST API -> Hot Accounts)',
      nodes: ['Enrich B2B Accounts', 'Split Enriched Accounts', 'Filter Hot Accounts'],
    },
  },
  shopify: {
    path: '/api/v1/shopify/enrich',
    trialPath: '/api/v1/trial/shopify',
    actor: 'signalcraft-labs/shopify-dtc-revenue-leak-enricher',
    examples: ['allbirds.com', 'beardbrand.com'],
    score: 'opportunityScore',
    hotFrom: 60,
    chainPersona: 'cro_agency',
    workflow: {
      name: 'SignalCraft Shopify DTC Revenue-Leak Audit (Direct REST API)',
      nodes: ['Audit Shopify Stores', 'Split Store Audits', 'Filter High-Opportunity Stores'],
    },
  },
};

const json = (value) => JSON.stringify(value, null, 2);

export function curlRequest({ engine, persona, domains }) {
  const batches = toBatches(domains);
  const call = `curl -sS -X POST "${API_BASE}${ENGINES[engine].path}" \\
  -H "Authorization: Bearer $SIGNALCRAFT_API_KEY" \\
  -H "Content-Type: application/json"`;
  if (batches.length === 1) {
    return `export SIGNALCRAFT_API_KEY="<YOUR_SIGNALCRAFT_API_KEY>"

${call} \\
  -d '${json({ domains: batches[0], targetPersona: persona }).replaceAll('\n', '\n  ')}'`;
  }
  const bodies = batches.map((batch) => JSON.stringify({ domains: batch, targetPersona: persona }));
  return `export SIGNALCRAFT_API_KEY="<YOUR_SIGNALCRAFT_API_KEY>"

# ${batches.length} requests of up to 10 domains, one JSON answer per line in results.jsonl
while read -r body; do
  ${call.replaceAll('\n', '\n  ')} \\
    --fail-with-body -d "$body" >> results.jsonl || { echo "Stopped at $body" >&2; break; }
  echo >> results.jsonl
  sleep 1
done <<'BATCHES'
${bodies.join('\n')}
BATCHES`;
}

export function nodeScript({ engine, persona, domains }) {
  return `// Save as enrich.mjs, then run (Node.js 18 or later):
//   SIGNALCRAFT_API_KEY=<YOUR_SIGNALCRAFT_API_KEY> node enrich.mjs
import { writeFile } from 'node:fs/promises';

const url = '${API_BASE}${ENGINES[engine].path}';
const domains = ${json(domains)};
const results = [];

async function enrich(batch, attempt = 1) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: \`Bearer \${process.env.SIGNALCRAFT_API_KEY}\`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ domains: batch, targetPersona: '${persona}' }),
  });
  // 429 means more than 60 requests in a minute. Wait for the next minute and try again.
  if (response.status === 429 && attempt < 4) {
    await new Promise((resolve) => setTimeout(resolve, 60_000));
    return enrich(batch, attempt + 1);
  }
  const text = await response.text();
  if (!response.ok) throw new Error(\`HTTP \${response.status}: \${text.slice(0, 300)}\`);
  return JSON.parse(text).results;
}

try {
  for (let i = 0; i < domains.length; i += 10) {
    results.push(...(await enrich(domains.slice(i, i + 10))));
    await writeFile('results.json', JSON.stringify(results, null, 2));
    console.log(\`\${results.length} of \${domains.length} saved to results.json\`);
  }
} catch (error) {
  console.error(\`Stopped after \${results.length} records. \${error.message}\`);
  process.exitCode = 1;
}`;
}

export function pythonScript({ engine, persona, domains }) {
  return `# Save as enrich.py, then run (Python 3.9 or later, no packages needed):
#   SIGNALCRAFT_API_KEY=<YOUR_SIGNALCRAFT_API_KEY> python3 enrich.py
import json, os, sys, time, urllib.error, urllib.request

URL = "${API_BASE}${ENGINES[engine].path}"
DOMAINS = ${json(domains)}


def enrich(batch, attempt=1):
    request = urllib.request.Request(
        URL,
        data=json.dumps({"domains": batch, "targetPersona": "${persona}"}).encode(),
        headers={
            "Authorization": f"Bearer {os.environ['SIGNALCRAFT_API_KEY']}",
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            return json.load(response)["results"]
    except urllib.error.HTTPError as error:
        # 429 means more than 60 requests in a minute. Wait for the next minute and try again.
        if error.code == 429 and attempt < 4:
            time.sleep(60)
            return enrich(batch, attempt + 1)
        sys.exit(f"Stopped after {len(results)} records. HTTP {error.code}: {error.read().decode()[:300]}")


results = []
for start in range(0, len(DOMAINS), 10):
    results += enrich(DOMAINS[start : start + 10])
    with open("results.json", "w", encoding="utf-8") as file:
        json.dump(results, file, ensure_ascii=False, indent=2)
    print(f"{len(results)} of {len(DOMAINS)} saved to results.json")`;
}

export function n8nWorkflow({ engine, persona, domains }) {
  const { path, score, hotFrom, workflow } = ENGINES[engine];
  const [enrich, split, filter] = workflow.nodes;
  const names = ['Run manually', 'Domain batches', enrich, split, filter];
  const node = (index, type, typeVersion, parameters) => ({
    parameters,
    id: `signalcraft-${engine}-${index + 1}`,
    name: names[index],
    type: `n8n-nodes-base.${type}`,
    typeVersion,
    position: [index * 240, 300],
  });
  const link = (index) => [names[index], { main: [[{ node: names[index + 1], type: 'main', index: 0 }]] }];
  return {
    name: workflow.name,
    nodes: [
      node(0, 'manualTrigger', 1, {}),
      node(1, 'code', 2, {
        jsCode: `const domains = ${json(domains)};
const batches = [];
for (let i = 0; i < domains.length; i += 10) {
  batches.push({ json: { domains: domains.slice(i, i + 10) } });
}
return batches;`,
      }),
      node(2, 'httpRequest', 4.2, {
        method: 'POST',
        url: `${API_BASE}${path}`,
        authentication: 'genericCredentialType',
        genericAuthType: 'httpHeaderAuth',
        sendBody: true,
        specifyBody: 'json',
        jsonBody: `={{ JSON.stringify({ domains: $json.domains, targetPersona: '${persona}' }) }}`,
        options: { batching: { batch: { batchSize: 1, batchInterval: 1000 } } },
      }),
      node(3, 'splitOut', 1, { fieldToSplitOut: 'results', options: {} }),
      node(4, 'if', 2.2, {
        conditions: {
          options: { caseSensitive: true, leftValue: '', typeValidation: 'strict', version: 2 },
          conditions: [
            {
              id: 'score-threshold',
              leftValue: `={{ $json.${score} }}`,
              rightValue: hotFrom,
              operator: { type: 'number', operation: 'gte' },
            },
          ],
          combinator: 'and',
        },
        options: {},
      }),
    ],
    connections: Object.fromEntries([0, 1, 2, 3].map(link)),
    settings: { executionOrder: 'v1' },
  };
}

const CLAY_FIELDS = {
  b2b: [
    ['buyingIntentScore', 'Number (0-100)'],
    ['buyingIntentTier', 'Text ("hot" | "warm" | "nurture" | "cold")'],
    ['hiringAtsProvider', 'Text ("ashby" | "greenhouse" | "lever" | "workable" | ...)'],
    ['matchConfidence', 'Text ("verified_link" | "inferred_slug" | "none")'],
    ['openRolesTotal', 'Number (live open roles)'],
    ['openRolesLast30d', 'Number (posted or updated in the last 30 days)'],
    ['verifiedSaasVendors', 'List (SaaS tools confirmed by DNS records)'],
    ['trustCenterVendor', 'Text ("Vanta" | "Drata" | "SafeBase" | null)'],
    ['complianceCertifications', 'List (SOC 2 Type II, ISO 27001, HIPAA...)'],
    ['dmarcPolicy', 'Text ("reject" | "quarantine" | "none" | "missing")'],
    ['pricingMotion', 'Text ("freemium" | "self_serve" | "usage_based" | "enterprise_sales_led")'],
    ['hasLlmsTxt', 'Checkbox (AI web readiness)'],
    ['topPitchAngles[0]', 'Text (first outreach angle)'],
  ],
  shopify: [
    ['opportunityScore', 'Number (0-100)'],
    ['opportunityTier', 'Text ("hot" | "warm" | "nurture" | "cold")'],
    ['isShopifyPlus', 'Checkbox'],
    ['outOfStockRatePct', 'Number (percent of sampled variants)'],
    ['missingAltImagesCount', 'Number (images without alt text)'],
    ['emailSmsApps', 'List (email and SMS apps found)'],
    ['reviewsApps', 'List (review apps found)'],
    ['paymentBnplMethods', 'List (Shop Pay, Klarna, Afterpay...)'],
    ['freeShippingThreshold', 'Number (store currency)'],
    ['returnWindowDays', 'Number (days)'],
    ['revenueLeaks', 'List (catalog and policy problems)'],
    ['topPitchAngles[0]', 'Text (first outreach angle)'],
  ],
};

export function clayMapping({ engine, persona }) {
  const column = engine === 'shopify' ? 'Store Domain' : 'Company Domain';
  const fields = CLAY_FIELDS[engine];
  const width = Math.max(...fields.map(([name]) => name.length));
  return `# Clay: add an "HTTP API" enrichment. Clay sends one request per row.
POST ${API_BASE}${ENGINES[engine].path}
Authorization: Bearer <YOUR_SIGNALCRAFT_API_KEY>
Content-Type: application/json

{
  "domains": ["{{${column}}}"],
  "targetPersona": "${persona}"
}

# Map these fields from the answer to Clay columns:
${fields.map(([name, type]) => `#   results[0].${name.padEnd(width)}  -> ${type}`).join('\n')}`;
}

export function mcpConfig({ engine }) {
  return json({
    mcpServers: {
      apify: {
        command: 'npx',
        args: ['-y', '@apify/actors-mcp-server', '--tools', ENGINES[engine].actor],
        env: { APIFY_TOKEN: '<YOUR_APIFY_TOKEN>' },
      },
    },
  });
}

export function chainInput({ engine, persona }) {
  return json({
    sourceDatasetId: '<GOOGLE_MAPS_OR_APOLLO_DATASET_ID>',
    targetPersona: persona,
    maxDomains: 500,
    maxConcurrency: 5,
  });
}

/** `usesList`: contains the visitor's own domains. `usesKey`: needs a SignalCraft key, not an Apify token. */
export const FORMATS = {
  curl: { build: curlRequest, usesList: true, usesKey: true, file: 'enrich.sh' },
  node: { build: nodeScript, usesList: true, usesKey: true, file: 'enrich.mjs' },
  python: { build: pythonScript, usesList: true, usesKey: true, file: 'enrich.py' },
  n8n: { build: (request) => json(n8nWorkflow(request)), usesList: true, usesKey: true, file: 'signalcraft-n8n-workflow.json' },
  clay: { build: clayMapping, usesList: false, usesKey: true, file: 'clay-mapping.txt' },
  mcp: { build: mcpConfig, usesList: false, usesKey: false, file: 'mcp-config.json' },
  chain: { build: chainInput, usesList: false, usesKey: false, file: 'apify-input.json' },
};
