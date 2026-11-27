// Renders one deal card. Everything a shopper needs to act is on the card: price pair, % off,
// verdict with its reason, the source and when it showed the price, and the store link.

import { escapeHtml, money, stamp } from './format.js';
import { sources } from '../data/sources.js';
import { storeLink } from './stores.js';
import { verdicts } from './verdict.js';
import { alsoOf } from '../data/also.js';
import { checkOf } from '../data/checked.js';
import { disputeOf } from '../data/disputes.js';
import { historyOf, historySources } from '../data/history.js';

// "Price history: previous lowest price $329 (9to5Mac, 15 Nov)" for listings we could not open.
function historyLine(d) {
  const h = historyOf(d.id);
  if (!h.length) return '';
  const bits = h.map((x) => `${escapeHtml(x.line)} (<a href="${historySources[x.k].url}" rel="noopener" target="_blank">${escapeHtml(historySources[x.k].name)}</a>, ${x.d.slice(8)} Nov)`);
  return `<p class="hist"><b>Price history</b> ${bits.join(' · ')}</p>`;
}

// "Checked on Best Buy's page 27 Nov 09:35 UTC" when we read the store's own product page.
function storeCheck(d) {
  const c = checkOf(d.id);
  if (!c) return '';
  return `<p class="chk">Checked on ${escapeHtml(d.storeName)}'s page ${stamp(c.at)}${c.note ? ` · ${escapeHtml(c.note)}` : ''}</p>`;
}

// "Sources disagree: report said $250 · Best Buy's page $169.99 (board uses the page)".
function disputeLine(d) {
  const x = disputeOf(d.id);
  if (!x) return '';
  const uses = x.kept === 'both' ? 'both shown' : 'board uses the newer figure';
  return `<p class="dis"><b>Sources disagree</b> ${escapeHtml(x.said)} → ${escapeHtml(x.page)} · ${uses}</p>`;
}

// "also 9to5Toys, CNN" when other reports showed the same price at the same store.
function seconds(d) {
  const keys = alsoOf(d.id);
  if (!keys.length) return '';
  return ` · also ${keys.map((k) => escapeHtml(sources[k].name)).join(', ')}`;
}

function compareLine(d) {
  if (!d.rivals) return '<span class="solo">Only seen at this store</span>';
  const label = d.p <= d.cheapest ? `Cheapest of ${d.rivals + 1} stores` : `${money(d.p - d.cheapest)} more than the cheapest`;
  const cls = d.p <= d.cheapest ? 'best' : 'worse';
  return `<button class="cmp ${cls}" data-compare="${d.pid}">${label} · compare</button>`;
}

export function dealCard(d) {
  const v = verdicts[d.verdict];
  const src = sources[d.src];
  return `<article class="deal v-${d.verdict}">
  <header>
    <span class="badge v-${d.verdict}" title="${escapeHtml(v.why)}">${v.label}</span>
    <span class="off">−${d.off}%</span>
    <span class="score" title="Deal score">${d.score}</span>
  </header>
  <h3>${escapeHtml(d.t)}</h3>
  <p class="where">${escapeHtml(d.storeName)} <span>· ${escapeHtml(d.c)}</span></p>
  <p class="price"><strong>${money(d.p)}</strong> <s>${money(d.w)}</s> <em>save ${money(Math.round((d.w - d.p) * 100) / 100)}</em></p>
  <p class="ev">${escapeHtml(d.ev)}</p>
  ${d.cond ? `<p class="cond">Needs: ${escapeHtml(d.cond)}</p>` : ''}
  <footer>
    ${compareLine(d)}
    <p class="src">Seen ${stamp(src.shown)} · <a href="${src.url}" rel="noopener" target="_blank">${escapeHtml(src.name)}</a>${seconds(d)}</p>
    ${storeCheck(d)}
    ${historyLine(d)}
    ${disputeLine(d)}
    <a class="go" href="${storeLink(d)}" rel="noopener" target="_blank">Open at ${escapeHtml(d.storeName)} →</a>
  </footer>
</article>`;
}
