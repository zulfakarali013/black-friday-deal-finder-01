// The compare panel: one product, every store that has it today, cheapest first.

import { escapeHtml, money, stamp } from './format.js';
import { sources } from '../data/sources.js';
import { storeLink } from './stores.js';
import { verdicts } from './verdict.js';

export function comparePanel(rows, pid) {
  const same = rows.filter((d) => d.pid === pid).sort((a, b) => a.p - b.p);
  if (!same.length) return '';
  const low = same[0].p;
  const high = same[same.length - 1].p;
  const items = same
    .map(
      (d, i) => `<li class="${i === 0 ? 'win' : ''}">
    <span class="rank">${i + 1}</span>
    <span class="st">${escapeHtml(d.storeName)}</span>
    <span class="pr">${money(d.p)} <s>${money(d.w)}</s></span>
    <span class="badge v-${d.verdict}">${verdicts[d.verdict].label}</span>
    <span class="sn">${escapeHtml(sources[d.src].name)}, ${stamp(sources[d.src].shown)}</span>
    <a class="go" href="${storeLink(d)}" rel="noopener" target="_blank">Open →</a>
  </li>`,
    )
    .join('');
  const spread = high > low ? `${money(high - low)} between cheapest and dearest` : 'Same price everywhere: buy where you like';
  return `<aside class="compare" aria-label="Compare stores">
  <div class="ch"><h2>${escapeHtml(same[0].t)}</h2><button data-close aria-label="Close compare">×</button></div>
  <p class="spread"><strong>${same.length} stores</strong> · ${spread}</p>
  <ol>${items}</ol>
</aside>`;
}
