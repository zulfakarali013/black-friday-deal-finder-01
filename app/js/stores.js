// The stores a deal can come from: the name shown on the board and a link builder that opens the
// store's own search for the product (a link out, never a load). Deals we re-checked on the
// store's product page link straight to that page instead.

import { checkOf } from '../data/checked.js';

const search = (base) => (q) => base + encodeURIComponent(q);

export const stores = {
  amazon: { name: 'Amazon', link: search('https://www.amazon.com/s?k=') },
  bestbuy: { name: 'Best Buy', link: search('https://www.bestbuy.com/site/searchpage.jsp?st=') },
  walmart: { name: 'Walmart', link: search('https://www.walmart.com/search?q=') },
  target: { name: 'Target', link: search('https://www.target.com/s?searchTerm=') },
  sams: { name: "Sam's Club", link: search('https://www.samsclub.com/s/') },
  macys: { name: "Macy's", link: search('https://www.macys.com/shop/search?keyword=') },
  dyson: { name: 'Dyson', link: search('https://www.dyson.com/search-results?query=') },
  bh: { name: 'B&H Photo', link: search('https://www.bhphotovideo.com/c/search?q=') },
  newegg: { name: 'Newegg', link: search('https://www.newegg.com/p/pl?d=') },
  psdirect: { name: 'PlayStation Direct', link: search('https://direct.playstation.com/en-us/search?q=') },
};

export function storeName(key) {
  return stores[key] ? stores[key].name : key;
}

export function storeLink(deal) {
  const c = checkOf(deal.id);
  if (c) return c.url;
  return stores[deal.s] ? stores[deal.s].link(deal.q) : '#';
}
