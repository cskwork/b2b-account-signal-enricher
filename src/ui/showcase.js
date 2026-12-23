// Fills the "Signals" section with pieces of recorded answers.

import { SAMPLES } from '../data/samples.js';
import { recordName, scoreRecord } from '../domain/records.js';
import { byId, h } from './dom.js';
import { formatDate, onLanguageChange, t } from './language.js';
import { breakdown, hiringBars, latestRoles, scoreLine, stackFacts, trustTileFacts } from './record-view.js';

const SCORED_FOR = 'security_grc';
const sample = (domain) => SAMPLES.find(({ record }) => record.domain === domain).record;

function scoreExample(record) {
  const result = scoreRecord('b2b', record, SCORED_FOR);
  return [h('p', { class: 'stat' }, h('strong', {}, String(result.score)), ' ', t(SCORED_FOR)), scoreLine(result.score), breakdown(result)];
}

const TILES = [
  ['show-hiring', 'figma.com', (record) => [h('div', { class: 'split' }, hiringBars(record), latestRoles(record, 4))]],
  ['show-stack', 'figma.com', (record) => [stackFacts(record)]],
  ['show-trust', 'vercel.com', (record) => [trustTileFacts(record)]],
  ['show-score', 'stripe.com', scoreExample],
];

export function setupShowcase() {
  onLanguageChange(() => {
    for (const [id, domain, draw] of TILES) {
      const record = sample(domain);
      const source = `${recordName(record)}. ${t('sampleOn', { date: formatDate(record.auditedAt) })}`;
      byId(id).replaceChildren(h('p', { class: 'fine tile-source' }, source), ...draw(record));
    }
  });
}
