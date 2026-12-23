// Credit pack orders and the return trip from PayPal.

import { ENGINES } from '../domain/requests.js';
import { PACKS } from '../domain/pricing.js';
import { captureOrder, startCheckout } from '../io/api.js';
import { byId, h } from './dom.js';
import { onLanguageChange, pageText, t } from './language.js';
import { copyWithFeedback } from './shell.js';

const ORDER_EMAIL = 'csk917@gmail.com';
const ENGLISH_NAMES = { pack_1k: 'Starter Pack', pack_5k: 'Growth Pack', pack_20k: 'Scale Pack' };

const amounts = (pack) => ({ credits: pack.credits.toLocaleString('en-US'), price: `$${pack.price}` });

function invoiceLink(pack) {
  const { credits, price } = amounts(pack);
  const label = `${ENGLISH_NAMES[pack.id]} (${credits} credits · ${price})`;
  const subject = encodeURIComponent(`SignalCraft API Credit Pack Order: ${label}`);
  const body = encodeURIComponent(
    `Hi SignalCraft Labs,\n\nI would like to order ${label} (${credits} non-expiring API credits for ${price} USD).\nPlease send a PayPal invoice so I can receive my sc_live API key.\n`,
  );
  return h('a', { class: 'btn btn-primary', href: `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}` }, t('invoiceButton', { price }));
}

export function setupCheckout(params) {
  const box = byId('checkout-status-box');
  const buyButtons = [...document.querySelectorAll('.pack-buy-btn')];
  let view = null; // function that returns what the box shows, so a language change can redraw it
  let starting = null; // pack id while an order is being started

  function render() {
    for (const button of buyButtons) {
      const isStarting = button.dataset.pack === starting;
      button.disabled = starting !== null;
      button.textContent = isStarting ? t('checkoutStarting') : pageText(button);
    }
    box.hidden = !view;
    if (!view) return;
    const { title, message, apiKey, actions } = view();
    byId('checkout-status-title').textContent = title;
    byId('checkout-status-msg').textContent = message;
    byId('checkout-key-row').hidden = !apiKey;
    byId('checkout-api-key').textContent = apiKey ?? '';
    byId('checkout-actions').replaceChildren(...(actions ?? []));
  }

  function show(nextView) {
    view = nextView;
    render();
    box.scrollIntoView({ block: 'center' });
  }

  async function buy(button) {
    const pack = PACKS.find((item) => item.id === button.dataset.pack);
    const label = () => t('packLabel', { name: t(pack.id), ...amounts(pack) });
    starting = pack.id;
    render();
    try {
      const approveUrl = await startCheckout(pack.id);
      if (approveUrl) {
        location.assign(approveUrl);
        return;
      }
      show(() => ({
        title: t('orderTitle', { label: label() }),
        message: t('orderMessage', { email: ORDER_EMAIL }),
        actions: [
          invoiceLink(pack),
          h('a', { class: 'btn btn-secondary', href: `https://apify.com/${ENGINES.b2b.actor}`, target: '_blank', rel: 'noopener noreferrer' }, t('apifyNow')),
        ],
      }));
    } catch {
      show(() => ({
        title: t('checkoutDownTitle'),
        message: t('checkoutDownMessage', { email: ORDER_EMAIL, label: label() }),
        actions: [invoiceLink(pack)],
      }));
    } finally {
      starting = null;
      render();
    }
  }

  async function capture(orderId) {
    show(() => ({ title: t('captureTitle'), message: t('captureMessage') }));
    const order = await captureOrder(orderId);
    if (!order) {
      show(() => ({
        title: t('captureFailedTitle'),
        message: t('captureFailedMessage', { orderId }),
        actions: [h('button', { type: 'button', class: 'btn btn-primary', onclick: () => capture(orderId) }, t('tryAgain'))],
      }));
      return;
    }
    show(() => ({ title: t('keyTitle'), message: t('keyMessage', { credits: order.creditsRemaining }), apiKey: order.apiKey }));
    history.replaceState({}, '', location.pathname);
  }

  for (const button of buyButtons) button.addEventListener('click', () => buy(button));
  byId('copy-api-key-btn').addEventListener('click', (event) =>
    copyWithFeedback(event.currentTarget, byId('checkout-api-key').textContent, 'copyKey'));
  onLanguageChange(render);

  /** PayPal sends buyers back to ?checkout=return&token=<order id>. */
  return function resume() {
    const orderId = params.get('checkout') === 'return' ? params.get('token')?.trim() : '';
    if (orderId) capture(orderId);
  };
}
