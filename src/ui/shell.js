// Parts every page shares: language switch and phone menu.

import { copyText } from '../io/files.js';
import { loadSaved, save } from '../io/store.js';
import { byId, press } from './dom.js';
import { currentLang, firstLanguage, onLanguageChange, setLanguage, t } from './language.js';

export function setupShell(params) {
  const buttons = [...document.querySelectorAll('.lang-btn')];
  onLanguageChange(() => press(buttons, buttons.find((button) => button.dataset.lang === currentLang())));
  for (const button of buttons) {
    button.addEventListener('click', () => {
      setLanguage(button.dataset.lang);
      save({ lang: currentLang() });
      // A ?lang= in the address would win over this choice on the next load.
      const url = new URL(location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        history.replaceState(history.state, '', url);
      }
    });
  }

  const toggle = byId('menu-toggle');
  const nav = byId('primary-nav');
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  return () => setLanguage(firstLanguage(params, loadSaved().lang));
}

/** Copies text and says so on the button, or says that the browser refused. Returns whether it worked. */
export async function copyWithFeedback(button, text, labelKey) {
  const isCopied = await copyText(text);
  button.textContent = t(isCopied ? 'copied' : 'copyFailed');
  clearTimeout(button.resetTimer);
  button.resetTimer = setTimeout(() => {
    button.textContent = t(labelKey);
  }, 2000);
  return isCopied;
}
