// The dense list view: one deal per row, same facts as a card, so a shopper can scan the whole
// board at once. Sorting and filters are shared with the card view.

import { escapeHtml, money, stamp } from './format.js';
import { sources } from '../data/sources.js';
import { storeLink } from './stores.js';
import { verdicts } from './verdict.js';
import { alsoOf } from '../data/also.js';
import { checkOf } from '../data/checked.js';
import { disputeOf } from '../data/disputes.js';

function row(d) {
  const src = sources[d.src];
  const cmp = d.rivals
    ? `<button class="cmp ${d.p <= d.cheapest ? 'best' : 'worse'}" data-compare="${d.pid}">${d.p <= d.cheapest ? 'Cheapest' : '+' + money(d.p - d.cheapest)} of ${d.rivals + 1} · compare</button>`
    : '<span class="solo">1 store</span>';
  return `<tr class="v-${d.verdict}">
  <td class="sc">${d.score}</td>
  <td><span class="badge v-${d.verdict}">${verdicts[d.verdict].label}</span></td>
  <td class="pn"><b>${escapeHtml(d.t)}</b><small>${escapeHtml(d.ev)}</small></td>
  <td class="st">${escapeHtml(d.storeName)}<small>${cmp}</small></td>
  <td class="pr"><b>${money(d.p)}</b><s>${money(d.w)}</s> <span class="off">−${d.off}%</span></td>
  <td class="sr">${checkOf(d.id) ? `<span class="chk">Store page ${stamp(checkOf(d.id).at)}</span>` : stamp(src.shown)}<small>${escapeHtml(src.name)}${alsoOf(d.id).length ? ` <b class="x2">+${alsoOf(d.id).length}</b>` : ''}${disputeOf(d.id) ? ' <b class="dx" title="Sources disagree">≠ fixed</b>' : ''}</small></td>
  <td><a class="go" href="${storeLink(d)}" rel="noopener" target="_blank">Open →</a></td>
</tr>`;
}

export function dealTable(shown) {
  return `<table class="rows">
  <thead><tr><th>Score</th><th>Verdict</th><th>Product · why</th><th>Store</th><th>Sale · usual · off</th><th>Price seen</th><th>Store link</th></tr></thead>
  <tbody>${shown.map(row).join('')}</tbody>
</table>`;
}
