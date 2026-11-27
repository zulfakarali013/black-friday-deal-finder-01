// Wires the board: reads the filters from the address, renders rail, cards and compare panel, and
// turns clicks and typing back into a new address. Sets window.__shotReady once a view is drawn.

import { deals } from '../data/deals.js';
import { applyFilters, enrich } from './filter.js';
import { dealCard } from './card.js';
import { dealTable } from './rows.js';
import { comparePanel } from './compare.js';
import { filterRail } from './rail.js';
import { topBar } from './topbar.js';
import { auditStrip } from './audit.js';
import { readState, writeState } from './state.js';

const rows = enrich(deals);
const root = document.getElementById('app');
let state = readState(location.hash);
let railOpen = false; // phone only: the filter drawer

function go(next) {
  state = { ...state, ...next };
  history.replaceState(null, '', writeState(state));
  draw();
}

function resultLine(shown) {
  const n = shown.length;
  if (!n) return '<p class="none">No deal matches all of these filters. <button data-reset>Clear filters</button></p>';
  const saved = Math.round(shown.reduce((a, d) => a + (d.w - d.p), 0));
  const views = `<span class="views" role="group" aria-label="View">${['cards', 'list']
    .map((v) => `<button data-set="view" data-value="${v}" class="${state.view === v ? 'on' : ''}">${v === 'cards' ? 'Cards' : 'List'}</button>`)
    .join('')}</span>`;
  return `<p class="count"><b>${n}</b> of ${rows.length} deals · best first · <b>$${saved.toLocaleString('en-US')}</b> off usual prices in total ${views}</p>`;
}

function body(shown) {
  if (!shown.length) return '';
  return state.view === 'list' ? dealTable(shown) : `<div class="grid">${shown.map(dealCard).join('')}</div>`;
}

function activeFilters() {
  return ['q', 'cat', 'store', 'verdict'].filter((k) => state[k]).length + (state.min ? 1 : 0);
}

function draw() {
  const shown = applyFilters(rows, state);
  const focus = document.activeElement && document.activeElement.matches('[data-find]');
  root.innerHTML = `${topBar(rows)}
${auditStrip(rows)}
<div class="layout${state.cmp ? ' with-cmp' : ''}${railOpen ? ' rail-open' : ''}">
  <button class="ftoggle" data-toggle aria-expanded="${railOpen}">${railOpen ? 'Hide filters' : 'Filters & sort'}${activeFilters() ? ` · ${activeFilters()} on` : ''}</button>
  ${filterRail(rows, state)}
  <main>
    ${resultLine(shown)}
    ${body(shown)}
  </main>
  ${state.cmp ? comparePanel(rows, state.cmp) : ''}
</div>
<footer class="foot">Every price was read in a deals report that names the store; the source and the time it showed the price sit on each card. Prices change fast on Black Friday: the store page decides.</footer>`;
  if (focus) {
    const input = root.querySelector('[data-find]');
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }
  window.__shotReady = true;
}

root.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.set) go({ [t.dataset.set]: t.dataset.set === 'min' ? Number(t.dataset.value) : t.dataset.value });
  else if (t.dataset.compare) go({ cmp: t.dataset.compare });
  else if ('close' in t.dataset) go({ cmp: '' });
  else if ('toggle' in t.dataset) { railOpen = !railOpen; draw(); }
  else if ('reset' in t.dataset) go(readState(''));
});
root.addEventListener('input', (e) => {
  if (e.target.matches('[data-find]')) go({ q: e.target.value });
});
root.addEventListener('change', (e) => {
  if (e.target.matches('[data-sort]')) go({ sort: e.target.value });
});
window.addEventListener('hashchange', () => {
  state = readState(location.hash);
  draw();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.cmp) go({ cmp: '' });
  if (e.key === '/' && !e.target.matches('input')) {
    e.preventDefault();
    root.querySelector('[data-find]').focus();
  }
});

draw();
