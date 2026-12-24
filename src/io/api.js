// Every call to the enrichment API. Failures come back as values with a `code`, never as exceptions.

import { API_BASE, ENGINES } from '../domain/requests.js';

export const LOOKUP_TIMEOUT_MS = 40_000;

async function post(path, body, signal) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });
  const data = await response.json().catch((error) => {
    if (error instanceof SyntaxError) return null;
    throw error; // cancelled, timed out or cut off while the body was arriving
  });
  return { response, data };
}

/** Codes: cancelled, timeout, offline, network, quota, server, unexpected, rejected. */
export async function lookupDomain({ engine, domain, persona }, cancelSignal) {
  const timeout = AbortSignal.timeout(LOOKUP_TIMEOUT_MS);
  try {
    const { response, data } = await post(
      ENGINES[engine].trialPath,
      { domain, targetPersona: persona },
      AbortSignal.any([cancelSignal, timeout]),
    );
    if (response.status === 429) return { ok: false, code: 'quota' };
    if (response.status >= 500) return { ok: false, code: 'server', status: response.status };
    if (!response.ok) {
      return { ok: false, code: 'rejected', status: response.status, detail: textOrEmpty(data?.error?.message) };
    }
    const record = data?.result;
    if (!record || typeof record !== 'object' || typeof record.domain !== 'string') return { ok: false, code: 'unexpected' };
    return { ok: true, record, quota: readQuota(data) };
  } catch {
    if (cancelSignal.aborted) return { ok: false, code: 'cancelled' };
    if (timeout.aborted) return { ok: false, code: 'timeout' };
    return { ok: false, code: navigator.onLine === false ? 'offline' : 'network' };
  }
}

const textOrEmpty = (value) => (typeof value === 'string' ? value.slice(0, 300) : '');

function readQuota(data) {
  if (!Number.isInteger(data.remainingTrialLookups)) return null;
  const resetAt = Number.isNaN(Date.parse(data.resetAt)) ? null : data.resetAt;
  return { left: data.remainingTrialLookups, resetAt };
}

/** Returns a PayPal approval URL, or null when instant checkout is not switched on. Throws when unreachable. */
export async function startCheckout(packId) {
  const { response, data } = await post('/api/v1/checkout/orders', { packId });
  const url = data?.approveUrl;
  return response.ok && typeof url === 'string' && url.startsWith('https://www.paypal.com/') ? url : null;
}

/** Returns the new API key, or null when the payment could not be confirmed yet. */
export async function captureOrder(orderId) {
  try {
    const { response, data } = await post('/api/v1/checkout/capture', { orderId });
    if (!response.ok || typeof data?.apiKey !== 'string') return null;
    return { apiKey: data.apiKey, creditsRemaining: data.creditsRemaining };
  } catch {
    return null;
  }
}
