// Saves language, choices, lookups and the free-lookup count in this browser only.

import { cleanHistory } from '../domain/history.js';
import { PERSONAS } from '../domain/scoring.js';

const KEY = 'signalcraft.site.v1';

function read() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY));
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

const oneOf = (value, options, fallback) => (options.includes(value) ? value : fallback);

export function loadSaved() {
  const saved = read();
  const quota = saved.quota;
  const quotaIsCurrent = Number.isInteger(quota?.left) && Date.parse(quota.resetAt) > Date.now();
  return {
    lang: oneOf(saved.lang, ['en', 'ko'], null),
    engine: oneOf(saved.engine, ['b2b', 'shopify'], 'b2b'),
    personas: {
      b2b: oneOf(saved.personas?.b2b, PERSONAS.b2b, PERSONAS.b2b[0]),
      shopify: oneOf(saved.personas?.shopify, PERSONAS.shopify, PERSONAS.shopify[0]),
    },
    history: cleanHistory(saved.history),
    quota: quotaIsCurrent ? { left: quota.left, resetAt: quota.resetAt } : null,
  };
}

/** Merges into what is stored now, so two open tabs do not wipe each other. False when the browser refuses. */
export function save(changes) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...read(), ...changes }));
    return true;
  } catch {
    return false;
  }
}

/** Applies a change to the newest stored lookups and saves the result. */
export function updateHistory(change, fallback) {
  let stored;
  try {
    stored = localStorage.getItem(KEY) === null ? fallback : cleanHistory(read().history);
  } catch {
    stored = fallback;
  }
  const history = change(stored);
  return { history, saved: save({ history }) };
}

export function onSavedElsewhere(listener) {
  window.addEventListener('storage', (event) => {
    if (event.key === KEY || event.key === null) listener(loadSaved());
  });
}
