// Turns whatever a person pastes (URL, email address, CSV cell) into a bare domain.

export const MAX_LIST = 2000;
export const BATCH_SIZE = 10;

const LABEL = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/;
const TLD = /^([a-z]{2,63}|xn--[a-z0-9-]{1,59})$/;
const PRIVATE_SUFFIX = /\.(local|localhost|internal|lan|home|corp|test|invalid)$/;

export function normalizeDomain(input) {
  let text = String(input ?? '').trim();
  if (!text || /\s/.test(text)) return null;
  text = text.replace(/^mailto:/i, '');
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(text)) {
    text = text.replace(/^\/\//, '').replace(/^[^@/?#]+@/, '');
    text = `https://${text}`;
  }
  let url;
  try {
    url = new URL(text);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  const host = url.hostname.toLowerCase().replace(/\.$/, '').replace(/^www\.(?=[^.]+\.)/, '');
  const labels = host.split('.');
  if (host.length > 253 || labels.length < 2) return null;
  if (!labels.every((label) => LABEL.test(label)) || !TLD.test(labels.at(-1))) return null;
  if (PRIVATE_SUFFIX.test(host)) return null;
  return host;
}

export function parseDomainList(text, limit = MAX_LIST) {
  const domains = new Set();
  const rejected = [];
  let duplicates = 0;
  let overLimit = 0;
  for (const token of String(text ?? '').split(/[\s,;|"'<>()[\]]+/)) {
    if (!token) continue;
    const domain = normalizeDomain(token);
    if (!domain) rejected.push(token);
    else if (domains.has(domain)) duplicates += 1;
    else if (domains.size >= limit) overLimit += 1;
    else domains.add(domain);
  }
  return { domains: [...domains], duplicates, rejected, overLimit };
}

export function toBatches(domains, size = BATCH_SIZE) {
  const batches = [];
  for (let i = 0; i < domains.length; i += size) batches.push(domains.slice(i, i + size));
  return batches;
}
