// Where each price was read. `shown` is when the source itself last showed the price (its own
// check, update or publish time, UTC); every source was opened and read by our agent on
// 2026-11-27 07:18–07:20 UTC (Black Friday morning, US time); a second pass of five more
// reports was read 09:25–09:27 UTC.

export const readAt = '2026-11-27T10:17:00Z';

export const sources = {
  t5bb: {
    name: '9to5Toys',
    title: 'Best Buy main event Black Friday sale now live',
    url: 'https://9to5toys.com/2026/11/26/best-buy-main-event-black-friday-sale-now-live/',
    shown: '2026-11-27T06:14:00Z',
  },
  bzg: {
    name: 'Benzinga',
    title: 'Black Friday 2026 tech deals at major retailers',
    url: 'https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/',
    shown: '2026-11-27T05:34:00Z',
  },
  bee: {
    name: 'BeeBulletin',
    title: 'Black Friday deals 2026: best prices, store dates',
    url: 'https://beebulletin.com/black-friday-sale-dates-by-store/',
    shown: '2026-11-27T07:18:00Z',
  },
  diary: {
    name: 'TrendThread',
    title: 'Black Friday deals diary 2026',
    url: 'https://trendthread.space/black-friday-deals-diary-2026.html',
    shown: '2026-11-27T07:18:00Z',
  },
  tro: {
    name: 'TechResearchOnline',
    title: 'Black Friday sales 2026: Amazon, Walmart, Best Buy tech deals',
    url: 'https://techresearchonline.com/news/black-friday-sales-amazon-walmart-best-buy-target/',
    shown: '2026-11-25T08:00:00Z',
  },
  popsci: {
    name: 'Popular Science',
    title: '200+ Amazon Black Friday deals worth buying',
    url: 'https://www.popsci.com/gear/amazon-black-friday-deals-2026/',
    shown: '2026-11-24T22:36:00Z',
  },
  pbible: {
    name: 'Product Bible',
    title: 'Amazon Black Friday deals 2026 on products we recommend',
    url: 'https://productbible.com/blog/amazon-black-friday-deals-2026',
    shown: '2026-11-19T12:00:00Z',
  },
  soomuch: {
    name: 'SooMuch',
    title: 'Black Friday 2026: 24 real sale gifts we price-checked',
    url: 'https://www.soomuch.com/gift-guides/black-friday-real-sale-gifts-2026',
    shown: '2026-11-25T12:00:00Z',
  },
  sams: {
    name: 'Cosas Latinas',
    title: "Sam's Club Black Friday 2026: early deals and sale dates",
    url: 'https://cosaslatinas.net/article/65',
    shown: '2026-11-16T12:00:00Z',
  },
  gaming: {
    name: 'FullCleared',
    title: 'The best Black Friday 2026 gaming deals',
    url: 'https://fullcleared.com/deals/the-best-black-friday-2026-gaming-deals/',
    shown: '2026-11-26T07:05:00Z',
  },
  // Second pass, read 2026-11-27 09:25–09:27 UTC, to compare the same product across stores.
  cnnb: {
    name: 'CNN Underscored',
    title: '146 best Black Friday deals, per our experts',
    url: 'https://www.cnn.com/cnn-underscored/deals/best-black-friday-deals-2026-11-26',
    shown: '2026-11-27T07:57:00Z',
  },
  cnnh: {
    name: 'CNN Underscored audio',
    title: '21 of the best Black Friday headphone deals',
    url: 'https://www.cnn.com/cnn-underscored/deals/black-friday-headphone-earbud-deals-2026-11-27',
    shown: '2026-11-27T08:53:00Z',
  },
  pbh: {
    name: 'Product Bible audio',
    title: 'Headphones Black Friday deals 2026 (checked on Amazon)',
    url: 'https://productbible.com/blog/headphones-black-friday-deals-2026',
    shown: '2026-11-23T12:00:00Z',
  },
  bfc: {
    name: 'BlackFriday.com',
    title: 'Where to find the best Apple deals now',
    url: 'https://blackfriday.com/news/find-black-friday-deals-apple-products',
    shown: '2026-11-25T04:13:00Z',
  },
  nsh: {
    name: 'Neeshu',
    title: 'Black Friday deals 2026: US prices and sale dates',
    url: 'https://neeshu.com/news/black-friday-deals-2026.html',
    shown: '2026-11-21T12:00:00Z',
  },
  // Third pass: deals found by reading the store's own product page, not a report. The page
  // itself is the source, so `shown` is when our agent read it (read-only, no sign-in).
  bbpg: {
    name: 'Best Buy product pages',
    title: 'Sale price and Comp. Value read on bestbuy.com, country United States',
    url: 'https://www.bestbuy.com/',
    shown: '2026-11-27T10:17:00Z',
  },
  tgpg: {
    name: 'Target product pages',
    title: 'Sale price and reg price read on target.com',
    url: 'https://www.target.com/',
    shown: '2026-11-27T10:17:00Z',
  },
  wmpg: {
    name: 'Walmart product pages',
    title: 'Now and Was price read on walmart.com, sold and shipped by Walmart.com',
    url: 'https://www.walmart.com/',
    shown: '2026-11-27T10:13:00Z',
  },
  m9mac: {
    name: '9to5Mac Mac deals',
    title: 'Best Mac Black Friday deals',
    url: 'https://9to5mac.com/2026/11/26/best-mac-black-friday-deals/',
    shown: '2026-11-26T12:00:00Z',
  },
  m9th: {
    name: '9to5Mac Thanksgiving list',
    title: 'Best Apple Black Friday Thanksgiving deals',
    url: 'https://9to5mac.com/2026/11/26/best-apple-black-friday-thanksgiving-deals/',
    shown: '2026-11-26T12:00:00Z',
  },
  mrum: {
    name: 'MacRumors',
    title: 'The 50+ best Apple Black Friday deals',
    url: 'https://www.macrumors.com/2026/11/26/50-best-apple-black-friday-deals/',
    shown: '2026-11-26T12:00:00Z',
  },
  mwld: {
    name: 'Macworld',
    title: 'Best Black Friday Mac deals (prices checked Nov 26)',
    url: 'https://www.macworld.com/article/1373543/best-macbook-mac-black-friday-deals-2026-nov-25.html',
    shown: '2026-11-26T12:00:00Z',
  },
  ains: {
    name: 'AppleInsider',
    title: 'Best Apple Black Friday deals 2026',
    url: 'https://appleinsider.com/deals/black-friday?utm_medium=social&utm_source=ai_forums',
    shown: '2026-11-27T00:00:00Z',
  },
  adam: {
    name: 'Adam Talks Tech',
    title: 'Black Friday Apple deals worth buying (updated Nov 26)',
    url: 'https://adamtalks.tech/reviews/black-friday/',
    shown: '2026-11-26T12:00:00Z',
  },
  hoth: {
    name: 'HotHardware',
    title: 'Google Pixel 11 lineup hits all-time low for Black Friday',
    url: 'https://hothardware.com/news/google-pixel-11-lineup-all-time-low-black-friday',
    shown: '2026-11-25T12:00:00Z',
  },
  aauth: {
    name: 'Android Authority',
    title: 'Best Black Friday phone deals',
    url: 'https://mobile.androidauthority.com/best-black-friday-phone-deals-3738947/',
    shown: '2026-11-24T17:11:55Z',
  },
  g9th: {
    name: '9to5Google Thanksgiving list',
    title: 'Best Thanksgiving deals: Pixel Watch 5, Pixel 11, Fold 8',
    url: 'https://9to5google.com/2026/11/26/best-thanksgiving-deals-pixel-galaxy-chargers/',
    shown: '2026-11-26T12:00:00Z',
  },
  g9pw: {
    name: '9to5Google Pixel Watch',
    title: 'Black Friday deals: Pixel Watch 5, Pixelsnap Ring Stand',
    url: 'https://9to5google.com/2026/11/26/black-friday-deals-pixel-watch-5-pixelsnap-ring-stand-alexa-tablet/',
    shown: '2026-11-26T12:00:00Z',
  },
  ssav: {
    name: 'Southern Savers',
    title: 'Black Friday deals: electronics and video games',
    url: 'https://www.southernsavers.com/black-friday-deals-electronics-video-games/',
    shown: '2026-11-23T12:00:00Z',
  },
  opk: {
    name: 'OutletPicks',
    title: 'Best Amazon devices (Amazon prices as of Nov 26)',
    url: 'https://www.outletpicks.com/categories/amazon-devices/best',
    shown: '2026-11-27T06:21:00Z',
  },
  inc: {
    name: 'Inc.',
    title: 'The 15 Black Friday tech deals that are actually worth it',
    url: 'https://www.inc.com/jason-aten/the-15-black-friday-tech-deals-that-are-actually-worth-it/91443439',
    shown: '2026-11-26T12:00:00Z',
  },
};
