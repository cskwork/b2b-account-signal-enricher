// Page language. English lives in the HTML; Korean replaces it from page-ko.js.

import { MESSAGES } from '../i18n/messages.js';
import { PAGE_KO } from '../i18n/page-ko.js';

let lang = 'en';
const english = new Map();
const listeners = [];
const translate = (key) => (lang === 'ko' ? (PAGE_KO[key] ?? MESSAGES.ko[key]) : null) ?? english.get(key);

export const currentLang = () => lang;

export function t(key, params = {}) {
  const message = MESSAGES[lang][key];
  if (message === undefined) return key;
  return typeof message === 'function' ? message(params) : message;
}

export function onLanguageChange(listener) {
  listeners.push(listener);
}

/** `data-i18n="key"` replaces text; `data-i18n-label="key"` replaces the aria-label. */
function applyToPage() {
  for (const [attribute, read, write] of [
    ['data-i18n', (el) => el.textContent, (el, text) => { el.textContent = text; }],
    ['data-i18n-label', (el) => el.getAttribute('aria-label'), (el, text) => el.setAttribute('aria-label', text)],
    ['data-i18n-content', (el) => el.content, (el, text) => { el.content = text; }],
  ]) {
    for (const el of document.querySelectorAll(`[${attribute}]`)) {
      const key = el.getAttribute(attribute);
      if (!english.has(key)) english.set(key, read(el));
      write(el, translate(key));
    }
  }
  document.documentElement.lang = lang;
}

/** The current translation of an element that has `data-i18n`, whatever it shows right now. */
export function pageText(el) {
  return translate(el.dataset.i18n);
}

export function setLanguage(next) {
  lang = next === 'ko' ? 'ko' : 'en';
  applyToPage();
  for (const listener of listeners) listener();
}

/** ?lang= wins, then the saved choice, then the browser's own language. */
export function firstLanguage(params, saved) {
  const asked = params.get('lang');
  if (asked === 'en' || asked === 'ko') return asked;
  return saved ?? (navigator.language?.toLowerCase().startsWith('ko') ? 'ko' : 'en');
}

/** A date alone is shown in UTC, like the API. With a time it is the visitor's own time zone. */
export function formatDate(iso, withTime = false) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const locale = lang === 'ko' ? 'ko-KR' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    ...(withTime ? { timeStyle: 'short' } : { timeZone: 'UTC' }),
  }).format(date);
}
