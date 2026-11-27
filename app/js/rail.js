// The filter rail: search, category, store, minimum discount, verdict and sort. Each chip shows
// how many deals it would leave, given the other filters.

import { escapeHtml } from './format.js';
import { facetCounts, sortLabels, verdictOrder } from './filter.js';
import { storeName } from './stores.js';
import { verdicts } from './verdict.js';

function chip(facet, value, label, count, active) {
  const on = active ? ' on' : '';
  const off = count === 0 && !active ? ' disabled' : '';
  return `<button class="chip${on}" data-set="${facet}" data-value="${escapeHtml(value)}"${off}>${escapeHtml(label)}<b>${count}</b></button>`;
}

export function filterRail(rows, state) {
  const cats = facetCounts(rows, state, 'cat', (d) => d.c);
  const allCats = [...new Set(rows.map((d) => d.c))];
  const storesC = facetCounts(rows, state, 'store', (d) => d.s);
  const allStores = [...new Set(rows.map((d) => d.s))].sort((a, b) => (storesC.get(b) || 0) - (storesC.get(a) || 0));
  const vc = facetCounts(rows, state, 'verdict', (d) => d.verdict);
  const pool = applyMinPool(rows, state);
  const mins = [0, 20, 30, 40, 50];

  return `<div class="rail">
  <label class="find"><span>Search deals</span>
    <input type="search" data-find value="${escapeHtml(state.q)}" placeholder="AirPods, Dyson, 65&quot; TV…" autocomplete="off"></label>
  <section><h4>Is it really a deal?</h4><div class="chips">
    ${chip('verdict', '', 'All verdicts', [...vc.values()].reduce((a, b) => a + b, 0), !state.verdict)}
    ${verdictOrder.map((k) => chip('verdict', k, verdicts[k].label, vc.get(k) || 0, state.verdict === k)).join('')}
  </div></section>
  <section><h4>At least … off</h4><div class="chips">
    ${mins.map((m) => chip('min', String(m), m ? m + '%' : 'Any', pool.filter((d) => d.off >= m).length, state.min === m)).join('')}
  </div></section>
  <section><h4>Category</h4><div class="chips">
    ${chip('cat', '', 'All', [...cats.values()].reduce((a, b) => a + b, 0), !state.cat)}
    ${allCats.map((c) => chip('cat', c, c, cats.get(c) || 0, state.cat === c)).join('')}
  </div></section>
  <section><h4>Store</h4><div class="chips">
    ${chip('store', '', 'All stores', [...storesC.values()].reduce((a, b) => a + b, 0), !state.store)}
    ${allStores.map((s) => chip('store', s, storeName(s), storesC.get(s) || 0, state.store === s)).join('')}
  </div></section>
  <label class="sort"><span>Sort by</span><select data-sort>
    ${Object.entries(sortLabels).map(([k, l]) => `<option value="${k}"${state.sort === k ? ' selected' : ''}>${l}</option>`).join('')}
  </select></label>
</div>`;
}

function applyMinPool(rows, state) {
  const counts = facetCounts(rows, state, 'min', (d) => d.id);
  return rows.filter((d) => counts.has(d.id));
}
