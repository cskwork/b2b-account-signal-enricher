// Published prices. Per-record prices are integer micro-dollars so that totals never drift.

const MICRO = 1_000_000;

export const PACKS = [
  { id: 'pack_1k', credits: 1000, price: 15 },
  { id: 'pack_5k', credits: 5000, price: 65 },
  { id: 'pack_20k', credits: 20000, price: 240 },
];

export const APIFY_TIERS = [
  { id: 'free', microPerRecord: 15000 },
  { id: 'bronze', microPerRecord: 14000 },
  { id: 'silver', microPerRecord: 13500 },
  { id: 'gold', microPerRecord: 12000 },
];

export const APIFY_RUN_START_MICRO = 50;
export const MAX_ESTIMATE = 100_000;

export function parseCount(value) {
  const text = String(value ?? '').trim();
  if (!/^\d+$/.test(text)) return null;
  const count = Number(text);
  return count >= 1 && count <= MAX_ESTIMATE ? count : null;
}

/** Cheapest set of prepaid packs that covers `count` records. */
export function cheapestPacks(count) {
  const [small, medium, large] = PACKS;
  let best = null;
  for (let l = 0; l <= Math.ceil(count / large.credits); l += 1) {
    const afterLarge = Math.max(0, count - l * large.credits);
    for (let m = 0; m <= Math.ceil(afterLarge / medium.credits); m += 1) {
      const s = Math.ceil(Math.max(0, afterLarge - m * medium.credits) / small.credits);
      const price = l * large.price + m * medium.price + s * small.price;
      const credits = l * large.credits + m * medium.credits + s * small.credits;
      if (!best || price < best.price || (price === best.price && credits > best.credits)) {
        best = { price, credits, lines: [[large, l], [medium, m], [small, s]] };
      }
    }
  }
  return {
    price: best.price,
    credits: best.credits,
    left: best.credits - count,
    lines: best.lines.filter(([, qty]) => qty > 0).map(([pack, qty]) => ({ pack, qty })),
  };
}

/** One Apify run: a start event plus one event per record. */
export function apifyCost(count, tierId) {
  const tier = APIFY_TIERS.find((item) => item.id === tierId) ?? APIFY_TIERS[0];
  return (count * tier.microPerRecord + APIFY_RUN_START_MICRO) / MICRO;
}

export function formatUsd(amount) {
  const digits = amount > 0 && amount < 1 ? 5 : 2;
  return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: digits })}`;
}
