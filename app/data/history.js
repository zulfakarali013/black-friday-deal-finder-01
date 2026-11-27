// Price history for deals whose own store page could not be opened (Amazon refuses automated
// visits). Each line comes from a price tracker or dated report and says what the same listing
// cost before Black Friday, so a shopper can see whether today's price is really a low.
// d = date the source states for its figures (YYYY-MM-DD).

export const historySources = {
  scoop: { name: 'Scoopdeals price tracker', url: 'https://scoopdeals.com/p/apple-airpods-pro-3-wireless-earbuds-anc' },
  pbair: { name: 'Product Bible: when AirPods go on sale', url: 'https://productbible.com/blog/when-do-airpods-go-on-sale' },
  m915: { name: '9to5Mac, 15 Nov', url: 'https://9to5mac.com/2026/11/15/apple-watch-series-12-black-friday-deals-lowest-price/' },
  iclar: { name: 'iClarified', url: 'https://www.iclarified.com/103746/apple-watch-series-12-drops-to-299-a-new-all-time-low-100-off' },
  pbamz: { name: 'Product Bible Amazon list', url: 'https://productbible.com/blog/amazon-black-friday-deals-2026' },
  m923: { name: '9to5Mac, 23 Nov', url: 'https://9to5mac.com/2026/11/23/best-apple-watch-black-friday-deals-2/' },
  mwld: { name: 'Macworld', url: 'https://www.macworld.com/article/1373543/best-macbook-mac-black-friday-deals-2026-nov-25.html' },
  aauth: { name: 'Android Authority', url: 'https://mobile.androidauthority.com/best-black-friday-phone-deals-3738947/' },
  adam: { name: 'Adam Talks Tech', url: 'https://adamtalks.tech/reviews/black-friday/' },
};

export const history = {
  'airpods-pro-3-amazon': [
    { k: 'scoop', d: '2026-11-26', low: 149, avg: 196.98, high: 234, line: '90-day range $149–$234, average $196.98' },
    { k: 'pbair', d: '2026-11-23', line: 'Earlier sales: $169 in June, $179 in October' },
  ],
  'watch-s12-42-amazon': [
    { k: 'm915', d: '2026-11-15', low: 329, line: 'Previous lowest price $329' },
    { k: 'iclar', d: '2026-11-27', line: '$299 is a new all-time low' },
  ],
  'watch-s12-46-amazon': [{ k: 'm915', d: '2026-11-15', low: 379, line: 'Previous lowest price $379' }],
  'watch-s12-42-cell-amazon': [{ k: 'm915', d: '2026-11-15', low: 429, line: 'Previous lowest price $429' }],
  'watch-s12-46-cell-amazon': [{ k: 'm915', d: '2026-11-15', low: 479, line: 'Previous lowest price $479' }],
  'dyson-v15-amazon': [
    { k: 'pbamz', d: '2026-11-19', line: 'Lowest this listing has had, about $130 under its average' },
  ],
  'watch-ultra-4-amazon': [{ k: 'm923', d: '2026-11-23', low: 699, line: 'Best price before this week $699' }],
  'mba-13-m5-512-amazon': [{ k: 'mwld', d: '2026-11-26', low: 1099, line: 'October Prime Day price $1,099' }],
  'mba-15-m5-512-amazon': [{ k: 'mwld', d: '2026-11-26', low: 1299, line: 'October Prime Day price $1,299' }],
  'pixel-11-amazon': [{ k: 'aauth', d: '2026-11-24', line: 'Lowest price they have seen' }],
  'pixel-11-pro-amazon': [{ k: 'aauth', d: '2026-11-24', line: 'Lowest price yet' }],
  'pixel-11-pro-xl-amazon': [{ k: 'aauth', d: '2026-11-24', line: 'Lowest price yet' }],
  'ipad-mini-oled-amazon': [{ k: 'adam', d: '2026-11-26', line: 'First discount since launch' }],
};

export const historyOf = (id) => history[id] || [];
