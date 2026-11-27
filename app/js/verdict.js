// The "is it really a deal?" verdict and the deal score. Each verdict rests on evidence the source
// gave, never on the discount alone:
//   low      New low      the source calls it the lowest price the product has had
//   strong   Strong       a 90/365-day low, best in months, or 35%+ off a believable usual price
//   fair     Fair         a real cut of 18-34%, with no low on record
//   routine  Routine      under 18% off, or the store showed this price (or lower) earlier
//   list     Check list   the usual price looks raised or rarely charged: judge the price itself

export const verdicts = {
  low: { label: 'New low', rank: 5, why: 'Source says this is the lowest price on record.' },
  strong: { label: 'Strong', rank: 4, why: 'Best in months, or a deep cut off a believable usual price.' },
  fair: { label: 'Fair', rank: 3, why: 'A real cut, but no record low behind it.' },
  routine: { label: 'Routine', rank: 2, why: 'A small or repeat cut seen before this season.' },
  list: { label: 'Check list', rank: 1, why: 'The usual price looks inflated; judge the price, not the %.' },
};

export function percentOff(deal) {
  return Math.round((1 - deal.p / deal.w) * 100);
}

export function saving(deal) {
  return Math.round((deal.w - deal.p) * 100) / 100;
}

export function verdictOf(deal) {
  if (deal.list) return 'list';
  if (deal.prior !== undefined && deal.prior <= deal.p) return 'routine';
  if (deal.low) return 'low';
  const off = percentOff(deal);
  if (deal.yr || off >= 35) return 'strong';
  if (deal.prior !== undefined) return 'routine';
  return off >= 18 ? 'fair' : 'routine';
}

// 0-100: mostly the verdict, then the size of the cut, then whether this store is the cheapest
// for the same product today.
export function scoreOf(deal, cheapest) {
  const v = verdicts[verdictOf(deal)].rank;
  const off = Math.min(percentOff(deal), 60);
  const best = cheapest === undefined || deal.p <= cheapest ? 6 : 0;
  return Math.min(99, Math.round(v * 14 + off * 0.45 + best));
}
