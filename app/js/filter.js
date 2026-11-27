// Search, filters and sort: pure functions from (deals, state) to the rows the board shows.

import { percentOff, scoreOf, verdictOf, verdicts } from './verdict.js';
import { storeName } from './stores.js';

// Cheapest price per product across stores, so a deal can say whether a better store exists.
export function cheapestByProduct(deals) {
  const best = new Map();
  for (const d of deals) {
    if (!best.has(d.pid) || d.p < best.get(d.pid)) best.set(d.pid, d.p);
  }
  return best;
}

export function enrich(deals) {
  const best = cheapestByProduct(deals);
  const storesPer = new Map();
  for (const d of deals) storesPer.set(d.pid, (storesPer.get(d.pid) || 0) + 1);
  return deals.map((d) => ({
    ...d,
    storeName: storeName(d.s),
    off: percentOff(d),
    verdict: verdictOf(d),
    score: scoreOf(d, best.get(d.pid)),
    cheapest: best.get(d.pid),
    rivals: storesPer.get(d.pid) - 1,
  }));
}

function matches(d, words) {
  const text = `${d.t} ${d.c} ${d.storeName}`.toLowerCase();
  return words.every((w) => text.includes(w));
}

const sorters = {
  score: (a, b) => b.score - a.score || b.off - a.off,
  off: (a, b) => b.off - a.off || b.score - a.score,
  saving: (a, b) => b.w - b.p - (a.w - a.p),
  price: (a, b) => a.p - b.p,
};

export const sortLabels = { score: 'Deal score', off: 'Biggest % off', saving: 'Biggest $ saving', price: 'Lowest price' };

export function applyFilters(rows, state) {
  const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  const kept = rows.filter(
    (d) =>
      (!words.length || matches(d, words)) &&
      (!state.cat || d.c === state.cat) &&
      (!state.store || d.s === state.store) &&
      d.off >= state.min &&
      (!state.verdict || d.verdict === state.verdict),
  );
  return kept.sort(sorters[state.sort] || sorters.score);
}

// Counts for each facet value under the other active filters, so a chip shows what it would give.
export function facetCounts(rows, state, facet, key) {
  const counts = new Map();
  for (const d of applyFilters(rows, { ...state, [facet]: facet === 'min' ? 0 : '' })) {
    const k = key(d);
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  return counts;
}

export const verdictOrder = Object.keys(verdicts);
