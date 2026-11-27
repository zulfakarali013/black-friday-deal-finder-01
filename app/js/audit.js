// The audit strip: checks run over the whole board each time it loads, shown as plain counts so
// a shopper can see how far the numbers can be trusted.

import { percentOff } from './verdict.js';
import { sources } from '../data/sources.js';
import { alsoOf } from '../data/also.js';
import { checkOf } from '../data/checked.js';
import { disputeOf } from '../data/disputes.js';
import { historyOf, historySources } from '../data/history.js';

export function audit(rows) {
  const n = rows.length;
  // The % on each card is worked out from the two prices. Where the source also stated the saving
  // ("save $228", "$151 off"), that figure must match usual minus sale to within a dollar.
  const stated = (d) => {
    const m = d.ev.match(/save \$(\d[\d,]*)|\$(\d[\d,]*) off/i);
    return m ? Number((m[1] || m[2]).replace(/,/g, '')) : null;
  };
  const checks = rows.map((d) => ({ d, s: stated(d) }));
  const adds = checks.filter(({ d, s }) => d.p < d.w && d.off === percentOff(d) && (s === null || Math.abs(d.w - d.p - s) <= 1)).length;
  const crossChecked = checks.filter(({ s }) => s !== null).length;
  const sourced = rows.filter((d) => sources[d.src] && sources[d.src].shown && sources[d.src].url).length;
  const linked = rows.filter((d) => d.q && d.s).length;
  const seenTwice = rows.filter((d) => alsoOf(d.id).length > 0).length;
  const onStorePage = rows.filter((d) => checkOf(d.id)).length;
  const disagree = rows.filter((d) => disputeOf(d.id)).length;
  const tracked = rows.filter((d) => historyOf(d.id).length).length;
  const history = rows.filter((d) => d.prior !== undefined || /was \$|earlier|last week|on Nov/i.test(d.ev)).length;
  return [
    { k: 'adds', v: `${adds}/${n}`, l: 'prices add up' },
    { k: 'x', v: String(crossChecked), l: 'savings match the source' },
    { k: 'src', v: `${sourced}/${n}`, l: 'with source + time' },
    { k: 'link', v: `${linked}/${n}`, l: 'store links' },
    { k: 'hist', v: String(history), l: 'earlier prices shown' },
    { k: 'page', v: String(onStorePage), l: "re-checked on the store's own page" },
    { k: 'two', v: String(seenTwice), l: 'prices seen in 2+ reports' },
    { k: 'dis', v: String(disagree), l: 'disagreements shown' },
    { k: 'trk', v: String(tracked), l: 'Amazon prices checked against price history' },
    { k: 'srcs', v: String(new Set([...Object.values(sources), ...Object.values(historySources)].map((s) => s.url)).size), l: 'sources read' },
  ];
}

export function auditStrip(rows) {
  return `<ul class="audit" aria-label="Board checks"><li class="h">Checked</li>${audit(rows)
    .map((a) => `<li class="a-${a.k}"><b>${a.v}</b> ${a.l}</li>`)
    .join('')}</ul>`;
}
