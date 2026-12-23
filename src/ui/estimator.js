// Cost estimate: prepaid credit packs next to one Apify run, for the same number of domains.

import { APIFY_TIERS, MAX_ESTIMATE, apifyCost, cheapestPacks, formatUsd, parseCount } from '../domain/pricing.js';
import { byId } from './dom.js';
import { onLanguageChange, t } from './language.js';

export function setupEstimator() {
  const input = byId('domain-count');
  const tierSelect = byId('plan-tier-select');
  const presets = [...document.querySelectorAll('.preset-btn')];

  function verdict(packs, apify) {
    const difference = Math.round((apify - packs) * 100) / 100;
    if (difference === 0) return t('samePrice');
    return t(difference > 0 ? 'cheaperPacks' : 'cheaperApify', { saved: formatUsd(Math.abs(difference)) });
  }

  function render() {
    const count = parseCount(input.value);
    const error = byId('domain-count-error');
    error.hidden = count !== null;
    error.textContent = count === null ? t('countInvalid') : '';
    input.setAttribute('aria-invalid', String(count === null));
    byId('estimate-result').hidden = count === null;
    for (const button of presets) button.setAttribute('aria-pressed', String(Number(button.dataset.count) === count));
    if (count === null) return;

    const packs = cheapestPacks(count);
    const tier = APIFY_TIERS.find((item) => item.id === tierSelect.value);
    const apify = apifyCost(count, tier.id);
    byId('packs-total').textContent = formatUsd(packs.price);
    byId('packs-sub').textContent = packs.lines.map(({ pack, qty }) => t('packLine', { qty, credits: pack.credits })).join(' + ');
    byId('packs-left').textContent = t('creditsLeft', { left: packs.left });
    byId('estimate-total').textContent = formatUsd(apify);
    byId('estimate-sub').textContent = t('apifyLine', { count, price: tier.microPerRecord / 1_000_000 });
    byId('estimate-verdict').textContent = verdict(packs.price, apify);
  }

  function setCount(count) {
    input.value = String(Math.min(MAX_ESTIMATE, Math.max(1, count)));
    render();
  }

  byId('estimator-form').addEventListener('submit', (event) => {
    event.preventDefault();
    render();
  });
  input.addEventListener('input', render);
  tierSelect.addEventListener('change', render);
  byId('step-down').addEventListener('click', () => setCount((parseCount(input.value) ?? 1) - 100));
  byId('step-up').addEventListener('click', () => setCount((parseCount(input.value) ?? 0) + 100));
  for (const button of presets) button.addEventListener('click', () => setCount(Number(button.dataset.count)));
  onLanguageChange(render);

  return { setCount };
}
