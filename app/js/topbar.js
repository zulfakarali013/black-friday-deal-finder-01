// The top bar: brand, the board's headline numbers and when prices were read.

import { readAt } from '../data/sources.js';
import { stamp } from './format.js';

export function topBar(rows) {
  const stores = new Set(rows.map((d) => d.s)).size;
  const lows = rows.filter((d) => d.verdict === 'low').length;
  const flagged = rows.filter((d) => d.verdict === 'list').length;
  const multi = new Set(rows.filter((d) => d.rivals).map((d) => d.pid)).size;
  return `<header class="top">
  <a class="brand" href="#/" aria-label="TrueTag home"><span class="tag">TT</span><span><b>TrueTag</b><i>Black Friday prices, checked</i></span></a>
  <ul class="kpis">
    <li><b>${rows.length}</b> deals</li>
    <li><b>${stores}</b> stores</li>
    <li class="k-low"><b>${lows}</b> new lows</li>
    <li class="k-list"><b>${flagged}</b> inflated lists flagged</li>
    <li><b>${multi}</b> compared across stores</li>
  </ul>
  <p class="read">Prices read <b>${stamp(readAt)}</b></p>
</header>`;
}
