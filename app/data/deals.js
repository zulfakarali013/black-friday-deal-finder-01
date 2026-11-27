// Every deal on the board. Each row was read by our agent in a source that names the store
// (see sources.js), on Black Friday morning 2026. Fields:
//   id    address of the deal page          pid   same product across stores (for compare)
//   t     product as the store names it      s     store key (stores.js)
//   c     category                           p     sale price, USD
//   w     usual price the source gives, USD  src   source key (sources.js)
//   q     what to search for at the store    ev    what the source said about the price
//   low   source calls it an all-time / lowest-ever price
//   yr    source calls it a 90- or 365-day low or best in months
//   list  the usual price is doubtful (raised list, odd compare-at)
//   prior a lower price the same store showed earlier this season
//   cond  a condition the shopper must meet
// Second sources for the same price live in also.js.

export const deals = [
  // Audio
  { id: 'airpods-pro-3-amazon', pid: 'airpods-pro-3', t: 'Apple AirPods Pro 3', s: 'amazon', c: 'Audio', p: 149, w: 249, src: 't5bb', q: 'AirPods Pro 3', low: 1, ev: 'Lowest price they have had; dropped from $169 overnight' },
  { id: 'airpods-pro-3-target', pid: 'airpods-pro-3', t: 'Apple AirPods Pro 3', s: 'target', c: 'Audio', p: 149.99, w: 249.99, src: 'bzg', q: 'AirPods Pro 3', ev: 'Target Black Friday price, Nov 27' },
  { id: 'airpods-pro-3-bestbuy', pid: 'airpods-pro-3', t: 'Apple AirPods Pro 3', s: 'bestbuy', c: 'Audio', p: 149.99, w: 249.99, src: 't5bb', q: 'AirPods Pro 3', ev: 'Best Buy doorbuster; it was $180 there on Thanksgiving' },
  { id: 'airpods-pro-3-walmart', pid: 'airpods-pro-3', t: 'Apple AirPods Pro 3', s: 'walmart', c: 'Audio', p: 149, w: 249, src: 'diary', q: 'AirPods Pro 3', ev: 'Walmart flash price, Thanksgiving Day' },
  { id: 'airpods-max-2-amazon', pid: 'airpods-max-2', t: 'Apple AirPods Max 2', s: 'amazon', c: 'Audio', p: 419, w: 549, src: 't5bb', q: 'AirPods Max 2', yr: 1, ev: '$130 off, down from $429 earlier in the sale' },
  { id: 'airpods-4-walmart', pid: 'airpods-4', t: 'Apple AirPods 4', s: 'walmart', c: 'Audio', p: 89, w: 129.99, src: 'cnnh', q: 'AirPods 4', ev: 'Back to $89; was $99 in the Nov 25 report' },
  { id: 'beats-360-amazon', pid: 'beats-360', t: 'Beats 360 Wireless Over-Ear Headphones', s: 'amazon', c: 'Audio', p: 249, w: 349, src: 't5bb', q: 'Beats 360 Wireless headphones', low: 1, ev: 'Called an all-time low' },
  { id: 'beats-studio-pro-walmart', pid: 'beats-studio-pro', t: 'Beats Studio Pro Wireless Headphones', s: 'walmart', c: 'Audio', p: 99, w: 299, src: 'bzg', q: 'Beats Studio Pro', yr: 1, ev: 'Was $149 at Walmart on Nov 12; now $50 lower' },
  { id: 'beats-solo-4-target', pid: 'beats-solo-4', t: 'Beats Solo 4 Wireless Headphones', s: 'target', c: 'Audio', p: 79.99, w: 199.99, src: 'bzg', q: 'Beats Solo 4', ev: 'Target Black Friday price, Nov 27' },
  { id: 'bose-qc-target', pid: 'bose-qc', t: 'Bose QuietComfort Headphones (certified refurbished)', s: 'target', c: 'Audio', p: 169.99, w: 359.99, src: 'bzg', q: 'Bose QuietComfort Headphones', list: 1, cond: 'Certified refurbished, not new', ev: "Target's page says refurbished; Amazon has it new for $169" },
  { id: 'sony-xm5-bestbuy', pid: 'sony-xm5', t: 'Sony WH-1000XM5 Noise Cancelling Headphones', s: 'bestbuy', c: 'Audio', p: 169.99, w: 398, src: 't5bb', q: 'Sony WH-1000XM5', ev: 'Best Buy doorbuster, save $228' },
  { id: 'sony-xm6-amazon', pid: 'sony-xm6', t: 'Sony WH-1000XM6 Noise Cancelling Headphones', s: 'amazon', c: 'Audio', p: 348, w: 459, src: 'tro', q: 'Sony WH-1000XM6', ev: 'Amazon Black Friday Week price' },
  { id: 'marshall-stanmore-3-bestbuy', pid: 'marshall-stanmore-3', t: 'Marshall Stanmore III Bluetooth Home Speaker', s: 'bestbuy', c: 'Audio', p: 249.99, w: 399.99, src: 't5bb', q: 'Marshall Stanmore III', ev: 'Featured Best Buy Black Friday deal, save $150' },
  { id: 'marshall-acton-3-bestbuy', pid: 'marshall-acton-3', t: 'Marshall Acton III Bluetooth Home Speaker', s: 'bestbuy', c: 'Audio', p: 169.99, w: 299.99, src: 't5bb', q: 'Marshall Acton III', ev: 'Now $169.99 on the store page; $250 in the morning report' },

  // TVs
  { id: 'tcl-65-s4-bestbuy', pid: 'tcl-65-s4', t: 'TCL 65" S4CF Series 4K UHD Fire TV (2026)', s: 'bestbuy', c: 'TVs', p: 229.99, w: 469.99, src: 'bee', q: 'TCL 65 S4 4K Fire TV', ev: 'Best Buy doorbuster, save $240; re-checked Nov 27' },
  { id: 'insignia-55-qf-bestbuy', pid: 'insignia-55-qf', t: 'Insignia 55" QF Series QLED 4K TV', s: 'bestbuy', c: 'TVs', p: 169.99, w: 399.99, src: 't5bb', q: 'Insignia 55 QF QLED', ev: 'New main-event doorbuster, save $230' },
  { id: 'tcl-55-qm8-bestbuy', pid: 'tcl-55-qm8', t: 'TCL 55" QM8CG SQD-Mini LED 4K TV', s: 'bestbuy', c: 'TVs', p: 599.99, w: 1999.99, src: 't5bb', q: 'TCL 55 QM8 Mini LED', list: 1, ev: '"70% savings" implies a $2,000 usual price that few shoppers paid' },
  { id: 'insignia-40-fire-bestbuy', pid: 'insignia-40-fire', t: 'Insignia 40" Full HD Smart Fire TV', s: 'bestbuy', c: 'TVs', p: 84.98, w: 149.99, src: 'bee', q: 'Insignia 40 Fire TV', ev: 'F40 model; $5 under the $89.99 in the report' },
  { id: 'hisense-98-qd5-bestbuy', pid: 'hisense-98-qd5', t: 'Hisense 98" QD5 Hi-QLED 4K TV', s: 'bestbuy', c: 'TVs', p: 799.99, w: 2499.99, src: 'diary', q: 'Hisense 98 QD5', list: 1, cond: 'In store only', ev: '68% off a $2,500 list: judge the $800 price, not the discount' },
  { id: 'hisense-65-h5-walmart', pid: 'hisense-65-h5', t: 'Hisense 65" H5R1 4K Roku TV', s: 'walmart', c: 'TVs', p: 228, w: 398, src: 'bzg', q: 'Hisense 65 H5 Roku TV', ev: 'Walmart Black Friday price, Nov 27' },
  { id: 'fire-stick-4k-plus-amazon', pid: 'fire-stick-4k-plus', t: 'Amazon Fire TV Stick 4K Plus', s: 'amazon', c: 'TVs', p: 29, w: 69, src: 'tro', q: 'Fire TV Stick 4K Plus', list: 1, ev: 'Amazon raised list prices on Fire TV devices this year' },

  // Laptops and computers
  { id: 'mba-13-m5-512-amazon', pid: 'mba-13-m5-512', t: 'Apple MacBook Air 13" M5, 16GB/512GB', s: 'amazon', c: 'Laptops', p: 999, w: 1299, src: 't5bb', q: 'MacBook Air 13 M5 16GB 512GB', yr: 1, ev: '$300 off; $50 under Best Buy today' },
  { id: 'mba-13-m5-512-bestbuy', pid: 'mba-13-m5-512', t: 'Apple MacBook Air 13" M5, 16GB/512GB', s: 'bestbuy', c: 'Laptops', p: 999, w: 1299, src: 'bee', q: 'MacBook Air 13 M5', ev: 'Now matches Amazon at $999; $1,049 in the report' },
  { id: 'mba-13-m5-1tb-amazon', pid: 'mba-13-m5-1tb', t: 'Apple MacBook Air 13" M5, 16GB/1TB', s: 'amazon', c: 'Laptops', p: 1199, w: 1599, src: 't5bb', q: 'MacBook Air 13 M5 16GB 1TB', yr: 1, ev: '$400 off; it was $1,349 earlier in the sale' },
  { id: 'mba-15-m5-512-amazon', pid: 'mba-15-m5-512', t: 'Apple MacBook Air 15" M5, 16GB/512GB', s: 'amazon', c: 'Laptops', p: 1199, w: 1499, src: 't5bb', q: 'MacBook Air 15 M5 16GB 512GB', ev: '$300 off' },
  { id: 'mbp-14-m6-amazon', pid: 'mbp-14-m6', t: 'Apple MacBook Pro 14" M6, 16GB/1TB', s: 'amazon', c: 'Laptops', p: 1779, w: 1999, src: 't5bb', q: 'MacBook Pro 14 M6', low: 1, ev: 'Called an all-time low, $220 off' },
  { id: 'mbp-14-m5pro-amazon', pid: 'mbp-14-m5pro', t: 'Apple MacBook Pro 14" M5 Pro 15-core, 24GB/2TB', s: 'amazon', c: 'Laptops', p: 2599, w: 2999, src: 't5bb', q: 'MacBook Pro 14 M5 Pro 2TB', ev: '$400 off' },
  { id: 'macbook-neo-256-amazon', pid: 'macbook-neo-256', t: 'Apple MacBook Neo, 256GB', s: 'amazon', c: 'Laptops', p: 599, w: 699, src: 't5bb', q: 'MacBook Neo 256GB', yr: 1, ev: 'Now even lower: was $650 at the start of the sale' },
  { id: 'macbook-neo-512-amazon', pid: 'macbook-neo-512', t: 'Apple MacBook Neo, 512GB', s: 'amazon', c: 'Laptops', p: 699, w: 799, src: 't5bb', q: 'MacBook Neo 512GB', ev: 'Now even lower: was $750 at the start of the sale' },
  { id: 'mac-mini-m6-amazon', pid: 'mac-mini-m6', t: 'Apple Mac mini M6, 16GB/256GB', s: 'amazon', c: 'Laptops', p: 779, w: 899, src: 't5bb', q: 'Mac mini M6', prior: 779, ev: 'Same $779-780 price it had in early November' },
  { id: 'studio-display-amazon', pid: 'studio-display', t: 'Apple Studio Display (2026), tilt stand', s: 'amazon', c: 'Laptops', p: 1399, w: 1599, src: 't5bb', q: 'Apple Studio Display', low: 1, ev: 'Called an all-time low, $200 off' },
  { id: 'hp-omnibook-5-bestbuy', pid: 'hp-omnibook-5', t: 'HP OmniBook 5 14" 2K OLED Touch, 8GB/256GB', s: 'bestbuy', c: 'Laptops', p: 449.99, w: 799.99, src: 'bee', q: 'HP OmniBook 5 14 OLED', ev: 'Best Buy doorbuster, save $350' },
  { id: 'legion-pro-7i-bh', pid: 'legion-pro-7i', t: 'Lenovo Legion Pro 7i Gaming Laptop', s: 'bh', c: 'Laptops', p: 3999.99, w: 5299.99, src: 'bzg', q: 'Lenovo Legion Pro 7i', ev: 'B&H cut $1,300' },
  { id: 'z890-aorus-master-newegg', pid: 'z890-aorus-master', t: 'Gigabyte Z890 AORUS Master Motherboard', s: 'newegg', c: 'PC parts', p: 289.99, w: 499.99, src: 'bzg', q: 'Gigabyte Z890 AORUS Master', ev: 'Newegg Black Friday price' },
  { id: 'samsung-9100-pro-2tb-amazon', pid: 'samsung-9100-pro-2tb', t: 'Samsung 9100 PRO 2TB NVMe SSD', s: 'amazon', c: 'PC parts', p: 349.99, w: 679.97, src: 'bzg', q: 'Samsung 9100 PRO 2TB', list: 1, ev: 'The $679.97 "was" is an unusual list price; compare the $350 itself' },

  // Phones and tablets
  { id: 'pixel-11-amazon', pid: 'pixel-11', t: 'Google Pixel 11, 128GB unlocked', s: 'amazon', c: 'Phones', p: 692, w: 899, src: 't5bb', q: 'Google Pixel 11', yr: 1, ev: 'Now even lower: was $699 in early November' },
  { id: 'pixel-11-pro-amazon', pid: 'pixel-11-pro', t: 'Google Pixel 11 Pro, 256GB unlocked', s: 'amazon', c: 'Phones', p: 749, w: 1099, src: 't5bb', q: 'Google Pixel 11 Pro', yr: 1, ev: 'Down from $799 in early November' },
  { id: 'pixel-11-pro-xl-amazon', pid: 'pixel-11-pro-xl', t: 'Google Pixel 11 Pro XL, 256GB unlocked', s: 'amazon', c: 'Phones', p: 899, w: 1299, src: 't5bb', q: 'Google Pixel 11 Pro XL', yr: 1, ev: 'Down from $949 in early November' },
  { id: 'galaxy-s26-ultra-amazon', pid: 'galaxy-s26-ultra', t: 'Samsung Galaxy S26 Ultra, 256GB', s: 'amazon', c: 'Phones', p: 950, w: 1400, src: 't5bb', q: 'Galaxy S26 Ultra 256GB', ev: '$450 off' },
  { id: 'galaxy-s26-ultra-512-amazon', pid: 'galaxy-s26-ultra-512', t: 'Samsung Galaxy S26 Ultra, 512GB', s: 'amazon', c: 'Phones', p: 1150, w: 1600, src: 't5bb', q: 'Galaxy S26 Ultra 512GB', ev: '$450 off' },
  { id: 'galaxy-z-fold-8-amazon', pid: 'galaxy-z-fold-8', t: 'Samsung Galaxy Z Fold 8, 256GB', s: 'amazon', c: 'Phones', p: 1550, w: 1900, src: 't5bb', q: 'Galaxy Z Fold 8', ev: '$350 off' },
  { id: 'galaxy-s26-fe-bestbuy', pid: 'galaxy-s26-fe', t: 'Samsung Galaxy S26 FE', s: 'bestbuy', c: 'Phones', p: 499.99, w: 699.99, src: 'bee', q: 'Galaxy S26 FE', ev: 'Best Buy doorbuster, save $200' },
  { id: 'iphone-air-256-bestbuy', pid: 'iphone-air-256', t: 'Apple iPhone Air, 256GB unlocked', s: 'bestbuy', c: 'Phones', p: 799.99, w: 1099.99, src: 't5bb', q: 'iPhone Air 256GB', ev: '$300 off unlocked; $699.99 if activated on Verizon or AT&T' },
  { id: 'iphone-air-512-bestbuy', pid: 'iphone-air-512', t: 'Apple iPhone Air, 512GB unlocked', s: 'bestbuy', c: 'Phones', p: 999.99, w: 1299.99, src: 't5bb', q: 'iPhone Air 512GB', ev: '$300 off unlocked; $899.99 if activated on Verizon or AT&T' },
  { id: 'ipad-mini-oled-amazon', pid: 'ipad-mini-oled', t: 'Apple iPad mini (A20 Pro, OLED), 128GB', s: 'amazon', c: 'Tablets', p: 599, w: 699, src: 't5bb', q: 'iPad mini A20 Pro OLED', low: 1, ev: 'Called an all-time low, $100 off' },
  { id: 'galaxy-tab-s11-amazon', pid: 'galaxy-tab-s11', t: 'Samsung Galaxy Tab S11, 128GB', s: 'amazon', c: 'Tablets', p: 700, w: 1000, src: 't5bb', q: 'Galaxy Tab S11', ev: '$300 off' },
  { id: 'galaxy-tab-s10-lite-amazon', pid: 'galaxy-tab-s10-lite', t: 'Samsung Galaxy Tab S10 Lite, 128GB', s: 'amazon', c: 'Tablets', p: 300, w: 400, src: 't5bb', q: 'Galaxy Tab S10 Lite', ev: '$100 off' },
  { id: 'apple-pencil-usbc-amazon', pid: 'apple-pencil-usbc', t: 'Apple Pencil (USB-C)', s: 'amazon', c: 'Tablets', p: 49, w: 79, src: 't5bb', q: 'Apple Pencil USB-C', yr: 1, ev: 'Was $69 in early November' },
  { id: 'kindle-paperwhite-amazon', pid: 'kindle-paperwhite', t: 'Amazon Kindle Paperwhite', s: 'amazon', c: 'Tablets', p: 129, w: 199, src: 'tro', q: 'Kindle Paperwhite', list: 1, ev: 'Amazon raised Kindle list prices this year, so the discount looks bigger' },
  { id: 'kindle-paperwhite-target', pid: 'kindle-paperwhite', t: 'Amazon Kindle Paperwhite', s: 'target', c: 'Tablets', p: 129.99, w: 199.99, src: 'bzg', q: 'Kindle Paperwhite', list: 1, ev: 'Matches Amazon; same raised list price' },
  { id: 'kindle-colorsoft-amazon', pid: 'kindle-colorsoft', t: 'Amazon Kindle Colorsoft', s: 'amazon', c: 'Tablets', p: 169, w: 289, src: 'tro', q: 'Kindle Colorsoft', list: 1, ev: 'Amazon raised Kindle list prices this year' },

  // Wearables and gadgets
  { id: 'watch-s12-42-amazon', pid: 'watch-s12-42', t: 'Apple Watch Series 12 GPS, 42mm', s: 'amazon', c: 'Wearables', p: 299, w: 399, src: 't5bb', q: 'Apple Watch Series 12 42mm GPS', low: 1, ev: 'All-time low; was $329 at the start of the sale' },
  { id: 'watch-s12-46-amazon', pid: 'watch-s12-46', t: 'Apple Watch Series 12 GPS, 46mm', s: 'amazon', c: 'Wearables', p: 349, w: 449, src: 't5bb', q: 'Apple Watch Series 12 46mm GPS', low: 1, ev: 'All-time low; was $379 at the start of the sale' },
  { id: 'watch-s12-42-cell-amazon', pid: 'watch-s12-42-cell', t: 'Apple Watch Series 12 GPS + Cellular, 42mm', s: 'amazon', c: 'Wearables', p: 399, w: 499, src: 't5bb', q: 'Apple Watch Series 12 42mm Cellular', low: 1, ev: 'All-time low' },
  { id: 'watch-s12-46-cell-amazon', pid: 'watch-s12-46-cell', t: 'Apple Watch Series 12 GPS + Cellular, 46mm', s: 'amazon', c: 'Wearables', p: 449, w: 549, src: 't5bb', q: 'Apple Watch Series 12 46mm Cellular', low: 1, ev: 'All-time low' },
  { id: 'watch-se-3-amazon', pid: 'watch-se-3', t: 'Apple Watch SE 3, 40mm', s: 'amazon', c: 'Wearables', p: 179, w: 249, src: 't5bb', q: 'Apple Watch SE 3 40mm', yr: 1, ev: 'Dropped from $199 this week' },
  { id: 'watch-ultra-4-amazon', pid: 'watch-ultra-4', t: 'Apple Watch Ultra 4, Natural', s: 'amazon', c: 'Wearables', p: 649, w: 799, src: 't5bb', q: 'Apple Watch Ultra 4', low: 1, ev: 'New all-time low, $150 off (was nearly $100 off in early November)' },
  { id: 'pixel-watch-5-41-amazon', pid: 'pixel-watch-5-41', t: 'Google Pixel Watch 5, 41mm', s: 'amazon', c: 'Wearables', p: 285, w: 400, src: 't5bb', q: 'Pixel Watch 5 41mm', yr: 1, ev: 'Now even lower: $300 earlier in November' },
  { id: 'pixel-watch-5-45-amazon', pid: 'pixel-watch-5-45', t: 'Google Pixel Watch 5, 45mm', s: 'amazon', c: 'Wearables', p: 326, w: 430, src: 't5bb', q: 'Pixel Watch 5 45mm', yr: 1, ev: 'Now even lower: $330 earlier in November' },
  { id: 'airtag-2-amazon', pid: 'airtag-2', t: 'Apple AirTag (2nd gen), 1-pack', s: 'amazon', c: 'Smart home', p: 18, w: 29, src: 't5bb', q: 'AirTag 2nd generation', low: 1, ev: 'All-time low; was $23 on Nov 11' },
  { id: 'google-home-speaker-bestbuy', pid: 'google-home-speaker', t: 'Google Home Speaker (2026)', s: 'bestbuy', c: 'Smart home', p: 79.99, w: 99.99, src: 't5bb', q: 'Google Home Speaker', low: 1, ev: 'All-time low at 20% off, every color' },
  { id: 'echo-spot-amazon', pid: 'echo-spot', t: 'Amazon Echo Spot', s: 'amazon', c: 'Smart home', p: 44, w: 109, src: 'tro', q: 'Echo Spot', list: 1, ev: 'Amazon raised list prices on some Echo devices this year' },
  { id: 'yale-matter-lock-bestbuy', pid: 'yale-matter-lock', t: 'Yale Smart Lock with Matter (Google Home)', s: 'bestbuy', c: 'Smart home', p: 159.99, w: 189.99, src: 't5bb', q: 'Yale Smart Lock Matter', ev: '$30 off' },

  // Gaming
  { id: 'switch-2-mkw-target', pid: 'switch-2-mkw', t: 'Nintendo Switch 2 + Mario Kart World Bundle', s: 'target', c: 'Gaming', p: 499.99, w: 549.99, src: 'bzg', q: 'Nintendo Switch 2 Mario Kart World bundle', ev: "Nintendo's own $50 cut, same at every store, Nov 22 to Dec 5" },
  { id: 'switch-2-mkw-amazon', pid: 'switch-2-mkw', t: 'Nintendo Switch 2 + Mario Kart World Bundle', s: 'amazon', c: 'Gaming', p: 500, w: 549.99, src: 'bee', q: 'Nintendo Switch 2 Mario Kart World bundle', ev: "Nintendo's own $50 cut, same at every store" },
  { id: 'nba-2k27-ps5-target', pid: 'nba-2k27-ps5', t: 'NBA 2K27 (PS5)', s: 'target', c: 'Gaming', p: 29.99, w: 67.99, src: 'bzg', q: 'NBA 2K27 PS5', ev: 'Sports games are under $30 at most stores' },
  { id: 'dualsense-edge-ps', pid: 'dualsense-edge', t: 'PlayStation DualSense Edge Wireless Controller', s: 'psdirect', c: 'Gaming', p: 169, w: 199, src: 'gaming', q: 'DualSense Edge', ev: "Sony's $30 cut, matched at Amazon, Best Buy and Walmart" },

  // Kitchen
  { id: 'ninja-af-xl-amazon', pid: 'ninja-af-xl', t: 'Ninja Air Fryer XL', s: 'amazon', c: 'Kitchen', p: 89.99, w: 179.99, src: 'popsci', q: 'Ninja Air Fryer XL', ev: 'Half its list price' },
  { id: 'ninja-double-oven-amazon', pid: 'ninja-double-oven', t: 'Ninja Double Oven Pro Smart XL (DCT801)', s: 'amazon', c: 'Kitchen', p: 249.99, w: 379.99, src: 'pbible', q: 'Ninja Double Oven Pro Smart XL', ev: 'Same price at two price-checkers' },
  { id: 'breville-barista-express-amazon', pid: 'breville-barista-express', t: 'Breville Barista Express Espresso Machine', s: 'amazon', c: 'Kitchen', p: 494.95, w: 699.95, src: 'popsci', q: 'Breville Barista Express', ev: '$205 off' },
  { id: 'breville-barista-pro-amazon', pid: 'breville-barista-pro', t: 'Breville Barista Pro Espresso Machine', s: 'amazon', c: 'Kitchen', p: 629.95, w: 849.95, src: 'popsci', q: 'Breville Barista Pro', ev: '$220 off' },
  { id: 'breville-smart-oven-pro-amazon', pid: 'breville-smart-oven-pro', t: 'Breville Smart Oven Pro (BOV845)', s: 'amazon', c: 'Kitchen', p: 215.95, w: 269.95, src: 'pbible', q: 'Breville Smart Oven Pro BOV845', yr: 1, ev: '90-day low on Amazon' },
  { id: 'breville-oven-air-fryer-target', pid: 'breville-oven-air-fryer', t: 'Breville Smart Oven Air Fryer Pro', s: 'target', c: 'Kitchen', p: 299.99, w: 399.99, src: 'soomuch', q: 'Breville Smart Oven Air Fryer Pro', ev: 'Checked on Target.com, Nov 25' },
  { id: 'ka-artisan-5qt-amazon', pid: 'ka-artisan-5qt', t: 'KitchenAid Artisan 5-Qt Tilt-Head Stand Mixer', s: 'amazon', c: 'Kitchen', p: 349, w: 499.99, src: 'popsci', q: 'KitchenAid Artisan 5 quart stand mixer', ev: '$151 off, Almond Cream' },
  { id: 'ka-bowl-lift-55-amazon', pid: 'ka-bowl-lift-55', t: 'KitchenAid 5.5-Qt Bowl-Lift Stand Mixer', s: 'amazon', c: 'Kitchen', p: 299.99, w: 499.99, src: 'popsci', q: 'KitchenAid 5.5 quart bowl lift mixer', ev: '$200 off' },
  { id: 'ka-classic-45-amazon', pid: 'ka-classic-45', t: 'KitchenAid Classic 4.5-Qt Tilt-Head Stand Mixer', s: 'amazon', c: 'Kitchen', p: 279.99, w: 399.99, src: 'popsci', q: 'KitchenAid Classic 4.5 quart mixer', ev: '$120 off' },
  { id: 'ka-bowl-lift-7-sams', pid: 'ka-bowl-lift-7', t: 'KitchenAid 7-Qt Bowl-Lift Stand Mixer', s: 'sams', c: 'Kitchen', p: 329, w: 429, src: 'sams', q: 'KitchenAid 7 quart bowl lift mixer', cond: "Sam's Club membership", ev: 'Members price, sale runs through Nov 29' },
  { id: 'ka-cookware-10-amazon', pid: 'ka-cookware-10', t: 'KitchenAid 10-Piece Stainless Steel Cookware Set', s: 'amazon', c: 'Kitchen', p: 384.99, w: 549.99, src: 'popsci', q: 'KitchenAid 10 piece stainless cookware', ev: '$165 off' },
  { id: 'ka-toaster-2-amazon', pid: 'ka-toaster-2', t: 'KitchenAid 2-Slice Toaster (KMT2115)', s: 'amazon', c: 'Kitchen', p: 47.99, w: 79.99, src: 'pbible', q: 'KitchenAid KMT2115 toaster', yr: 1, ev: '365-day low on Amazon' },
  { id: 'ka-toaster-4-amazon', pid: 'ka-toaster-4', t: 'KitchenAid 4-Slice Toaster (KMT4115)', s: 'amazon', c: 'Kitchen', p: 69.99, w: 99.99, src: 'pbible', q: 'KitchenAid KMT4115 toaster', yr: 1, ev: '365-day low on Amazon' },
  { id: 'ka-dutch-oven-macys', pid: 'ka-dutch-oven', t: 'KitchenAid 6-Qt Enameled Cast Iron Dutch Oven', s: 'macys', c: 'Kitchen', p: 99.99, w: 333.99, src: 'soomuch', q: 'KitchenAid 6 quart enameled cast iron dutch oven', list: 1, ev: "70% off a $333.99 compare-at that Macy's rarely charges" },
  { id: 'ninja-crispi-4-target', pid: 'ninja-crispi-4', t: 'Ninja Crispi 4-in-1 Glass Air Fryer', s: 'target', c: 'Kitchen', p: 149.99, w: 179.99, src: 'soomuch', q: 'Ninja Crispi', ev: 'Checked on Target.com, Nov 25' },
  { id: 'ninja-crispi-5-sams', pid: 'ninja-crispi-5', t: 'Ninja Crispi 5-in-1 Portable Glass Air Fryer', s: 'sams', c: 'Kitchen', p: 119.98, w: 159.98, src: 'sams', q: 'Ninja Crispi 5-in-1', cond: "Sam's Club membership", ev: 'Members price' },
  { id: 'ninja-luxe-cafe-sams', pid: 'ninja-luxe-cafe', t: 'Ninja Luxe Café Premier Espresso Machine', s: 'sams', c: 'Kitchen', p: 449, w: 549, src: 'sams', q: 'Ninja Luxe Cafe Premier', cond: "Sam's Club membership", ev: 'Members price' },
  { id: 'cuisinart-af-oven-sams', pid: 'cuisinart-af-oven', t: 'Cuisinart 14-in-1 Digital Air Fryer Oven', s: 'sams', c: 'Kitchen', p: 119, w: 139.77, src: 'sams', q: 'Cuisinart 14-in-1 air fryer oven', list: 1, cond: "Sam's Club membership", ev: "Sam's page shows $119 with no was price: the $139.77 is only the report's" },

  // Home and vacuums
  { id: 'dyson-v15-amazon', pid: 'dyson-v15', t: 'Dyson V15 Detect Cordless Vacuum', s: 'amazon', c: 'Home', p: 598.5, w: 849.99, src: 'pbible', q: 'Dyson V15 Detect', low: 1, ev: 'Lowest price this listing has had, about $130 under its average' },
  { id: 'dyson-v10-amazon', pid: 'dyson-v10', t: 'Dyson Cyclone V10 Origin Cordless Vacuum', s: 'amazon', c: 'Home', p: 328.69, w: 479.99, src: 'popsci', q: 'Dyson V10 Origin', ev: '$151 off' },
  { id: 'dyson-v9-amazon', pid: 'dyson-v9', t: 'Dyson V9 Motorbar Cordless Vacuum', s: 'amazon', c: 'Home', p: 269.95, w: 599.99, src: 'popsci', q: 'Dyson V9 Motorbar', list: 1, ev: 'A $600 list for an older V9 is high; $270 is the number to judge' },
  { id: 'dyson-v8-sams', pid: 'dyson-v8', t: 'Dyson V8 Cyclone Cordless Vacuum', s: 'sams', c: 'Home', p: 279, w: 399, src: 'sams', q: 'Dyson V8 Cyclone', cond: "Sam's Club membership", ev: "Now $279 on Sam's page, not the $249 first reported; still $20.99 under Dyson.com" },
  { id: 'dyson-v8-dyson', pid: 'dyson-v8', t: 'Dyson V8 Cyclone Cordless Vacuum', s: 'dyson', c: 'Home', p: 299.99, w: 399.99, src: 'soomuch', q: 'V8 Cyclone', ev: "Checked on Dyson.com, Nov 25" },
  { id: 'shark-powerdetect-bestbuy', pid: 'shark-powerdetect', t: 'Shark PowerDetect Speed Cordless Stick Vacuum (IA1121)', s: 'bestbuy', c: 'Home', p: 199.99, w: 499.99, src: 'bee', q: 'Shark PowerDetect Speed IA1121', ev: 'Best Buy doorbuster, save $300' },
  { id: 'insignia-fridge-bestbuy', pid: 'insignia-fridge', t: 'Insignia 18 cu ft Top-Freezer Refrigerator, White', s: 'bestbuy', c: 'Home', p: 299.99, w: 749.99, src: 'bee', q: 'Insignia refrigerator', ev: 'Best Buy doorbuster, save $450' },

  // Beauty
  { id: 'dyson-airwrap-id-amazon', pid: 'dyson-airwrap-id', t: 'Dyson Airwrap i.d. Multi-Styler Set', s: 'amazon', c: 'Beauty', p: 499.99, w: 709.99, src: 'popsci', q: 'Dyson Airwrap i.d.', ev: '$210 off' },
  { id: 'dyson-supersonic-nural-amazon', pid: 'dyson-supersonic-nural', t: 'Dyson Supersonic Nural Hair Dryer, Plum/Copper', s: 'amazon', c: 'Beauty', p: 349.99, w: 449.99, src: 'popsci', q: 'Dyson Supersonic Nural', ev: '$100 off' },
  { id: 'dyson-airstrait-amazon', pid: 'dyson-airstrait', t: 'Dyson Airstrait Straightener, Plum/Copper', s: 'amazon', c: 'Beauty', p: 399, w: 499.99, src: 'popsci', q: 'Dyson Airstrait', ev: '$101 off' },

  // Same product, other stores (second pass, Nov 27 09:25 UTC)
  { id: 'sony-xm6-bestbuy', pid: 'sony-xm6', t: 'Sony WH-1000XM6 Noise Cancelling Headphones', s: 'bestbuy', c: 'Audio', p: 348, w: 458, src: 'cnnh', q: 'Sony WH-1000XM6', low: 1, ev: 'Same $348 at Amazon and Sony; called a new all-time low' },
  { id: 'beats-360-bestbuy', pid: 'beats-360', t: 'Beats 360 Wireless Over-Ear Headphones', s: 'bestbuy', c: 'Audio', p: 249.99, w: 349.99, src: 'cnnh', q: 'Beats 360 Wireless headphones', ev: 'First discount on the new model; 99¢ over Amazon' },
  { id: 'beats-solo-4-amazon', pid: 'beats-solo-4', t: 'Beats Solo 4 Wireless Headphones', s: 'amazon', c: 'Audio', p: 99, w: 199.95, src: 'pbh', q: 'Beats Solo 4', ev: 'Half off the $199.95 list price' },
  { id: 'beats-solo-4-bestbuy', pid: 'beats-solo-4', t: 'Beats Solo 4 Wireless Headphones', s: 'bestbuy', c: 'Audio', p: 99.99, w: 199.99, src: 'cnnh', q: 'Beats Solo 4', ev: 'Matte Black; 99¢ over Amazon' },
  { id: 'beats-studio-pro-amazon', pid: 'beats-studio-pro', t: 'Beats Studio Pro Wireless Headphones', s: 'amazon', c: 'Audio', p: 139.95, w: 299.99, src: 'pbh', q: 'Beats Studio Pro', ev: '53% off the $299.99 Beats price' },
  { id: 'beats-studio-pro-bestbuy', pid: 'beats-studio-pro', t: 'Beats Studio Pro Wireless Headphones', s: 'bestbuy', c: 'Audio', p: 149.99, w: 299.99, src: 'cnnh', q: 'Beats Studio Pro', ev: 'Save $150; Walmart is lower at $99' },
  { id: 'bose-qc-amazon', pid: 'bose-qc', t: 'Bose QuietComfort Headphones', s: 'amazon', c: 'Audio', p: 169, w: 359, src: 'pbh', q: 'Bose QuietComfort Headphones', ev: '53% off the 2023 model' },
  { id: 'bose-qc2-amazon', pid: 'bose-qc2', t: 'Bose QuietComfort Headphones (2nd Gen)', s: 'amazon', c: 'Audio', p: 199, w: 359, src: 'cnnb', q: 'Bose QuietComfort Headphones 2nd Gen', low: 1, ev: 'All-time low this week, up to 40% off' },
  { id: 'bose-qc2-bestbuy', pid: 'bose-qc2', t: 'Bose QuietComfort Headphones (2nd Gen)', s: 'bestbuy', c: 'Audio', p: 199, w: 359, src: 'cnnb', q: 'Bose QuietComfort Headphones 2nd Gen', low: 1, ev: 'Same $199 as Amazon and B&H' },
  { id: 'bose-qc2-bh', pid: 'bose-qc2', t: 'Bose QuietComfort Headphones (2nd Gen)', s: 'bh', c: 'Audio', p: 199, w: 359, src: 'cnnb', q: 'Bose QuietComfort Headphones 2nd Gen', low: 1, ev: 'Same $199 as Amazon and Best Buy' },
  { id: 'sony-xm4c-amazon', pid: 'sony-xm4c', t: 'Sony WH-1000XM4C Headphones', s: 'amazon', c: 'Audio', p: 198, w: 299.99, src: 'pbh', q: 'Sony WH-1000XM4C', ev: '$102 off' },
  { id: 'sony-xm4c-bestbuy', pid: 'sony-xm4c', t: 'Sony WH-1000XM4C Headphones', s: 'bestbuy', c: 'Audio', p: 199.99, w: 298, src: 'cnnh', q: 'Sony WH-1000XM4C', ev: '$1.99 over Amazon' },
  { id: 'switch-2-mkw-bestbuy', pid: 'switch-2-mkw', t: 'Nintendo Switch 2 + Mario Kart World Bundle', s: 'bestbuy', c: 'Gaming', p: 499.99, w: 549.99, src: 'cnnb', q: 'Nintendo Switch 2 Mario Kart World bundle', ev: "Nintendo's own $50 cut, runs to Dec 5" },
  { id: 'watch-se-3-target', pid: 'watch-se-3', t: 'Apple Watch SE 3, 40mm', s: 'target', c: 'Wearables', p: 179.99, w: 249.99, src: 'bfc', q: 'Apple Watch SE 3 40mm', ev: '$70 off on Target\'s own page; 99¢ over Amazon' },
  { id: 'airtag-2-target', pid: 'airtag-2', t: 'Apple AirTag (2nd gen), 1-pack', s: 'target', c: 'Smart home', p: 18.99, w: 29.99, src: 'bfc', q: 'AirTag 2nd generation', ev: '99¢ over Amazon' },
  { id: 'ipad-a16-amazon', pid: 'ipad-a16', t: 'Apple iPad 11" (A16), Wi-Fi 128GB', s: 'amazon', c: 'Tablets', p: 379.99, w: 449, src: 'bfc', q: 'iPad 11 A16 128GB', ev: 'Same $379.99 as Target' },
  { id: 'ipad-a16-target', pid: 'ipad-a16', t: 'Apple iPad 11" (A16), Wi-Fi 128GB', s: 'target', c: 'Tablets', p: 379.99, w: 449.99, src: 'bfc', q: 'iPad 11 A16 128GB', ev: 'Same $379.99 as Amazon' },
  { id: 'ipad-air-m4-11-amazon', pid: 'ipad-air-m4-11', t: 'Apple iPad Air 11" (M4), 128GB', s: 'amazon', c: 'Tablets', p: 649, w: 749, src: 'bfc', q: 'iPad Air 11 M4 128GB', ev: '$100 off' },
  { id: 'macbook-neo-256-bestbuy', pid: 'macbook-neo-256', t: 'Apple MacBook Neo, 256GB', s: 'bestbuy', c: 'Laptops', p: 649, w: 699, src: 'nsh', q: 'MacBook Neo 256GB', ev: '$50 over Amazon, which is $599' },

  // Third pass: read straight off the store's own product page (checked.js holds each page)
  // Best Buy, usual price = the page's "Comp. Value"
  { id: 'dualsense-black-bestbuy', pid: 'dualsense', t: 'Sony DualSense Wireless Controller, Midnight Black', s: 'bestbuy', c: 'Gaming', p: 54.99, w: 74.99, src: 'bbpg', q: 'DualSense Wireless Controller Midnight Black', ev: 'Black Friday Deal, save $20 (SKU 6464307)' },
  { id: 'xbox-controller-bestbuy', pid: 'xbox-controller', t: 'Xbox Wireless Controller, Carbon Black', s: 'bestbuy', c: 'Gaming', p: 49.99, w: 64.99, src: 'bbpg', q: 'Xbox Wireless Controller Carbon Black', ev: 'Black Friday Deal, save $15 (SKU 6430655)' },
  { id: 'ratchet-clank-ps5-bestbuy', pid: 'ratchet-clank-ps5', t: 'Ratchet & Clank: Rift Apart (PS5)', s: 'bestbuy', c: 'Gaming', p: 29.99, w: 69.99, src: 'bbpg', q: 'Ratchet Clank Rift Apart PS5', ev: 'Black Friday Deal, save $40 (SKU 6463683)' },
  { id: 'odyssey-g30d-bestbuy', pid: 'odyssey-g30d', t: 'Samsung Odyssey G30D 24" FHD 180Hz Gaming Monitor', s: 'bestbuy', c: 'PC parts', p: 99.99, w: 199.99, src: 'bbpg', q: 'Samsung Odyssey G30D 24', ev: 'Black Friday Deal, save $100 (LS24DG302ENXZA)' },
  { id: 'lg-27g610a-bestbuy', pid: 'lg-27g610a', t: 'LG UltraGear 27" QHD 200Hz Gaming Monitor', s: 'bestbuy', c: 'PC parts', p: 159.99, w: 249.99, src: 'bbpg', q: 'LG UltraGear 27G610A', ev: 'Black Friday Deal, save $90 (27G610A-B)' },
  { id: 'samsung-990-1tb-bestbuy', pid: 'samsung-990-1tb', t: 'Samsung 990 1TB NVMe SSD', s: 'bestbuy', c: 'PC parts', p: 179.99, w: 229.99, src: 'bbpg', q: 'Samsung 990 1TB SSD MZ-V9V1T0B', ev: 'Black Friday Deal, save $50 (MZ-V9V1T0B/AM)' },
  { id: 'ring-doorbell-2k-bestbuy', pid: 'ring-doorbell-2k', t: 'Ring Battery Doorbell 2K (2026), Speckled Grey', s: 'bestbuy', c: 'Smart home', p: 39.99, w: 99.99, src: 'bbpg', q: 'Ring Battery Doorbell 2K', ev: 'Black Friday Deal, save $60; same at Target' },
  { id: 'arlo-pro-6-3cam-bestbuy', pid: 'arlo-pro-6-3cam', t: 'Arlo Pro 6th Gen Outdoor Camera, 3-Cam kit', s: 'bestbuy', c: 'Smart home', p: 149.99, w: 299.99, src: 'bbpg', q: 'Arlo Pro 6th Gen 3 camera', ev: 'Black Friday Deal, save $150 (VMK4370P)' },
  { id: 'nest-thermostat-bestbuy', pid: 'nest-thermostat', t: 'Google Nest Thermostat, Snow', s: 'bestbuy', c: 'Smart home', p: 89.99, w: 129.99, src: 'bbpg', q: 'Google Nest Thermostat Snow', ev: 'Black Friday Deal, save $40 (GA01334-US)' },
  { id: 'watch-se-3-bestbuy', pid: 'watch-se-3', t: 'Apple Watch SE 3, 40mm', s: 'bestbuy', c: 'Wearables', p: 199, w: 249, src: 'bbpg', q: 'Apple Watch SE 3 40mm', ev: 'Save $50, Starlight; $20 over Amazon and Target' },
  { id: 'galaxy-watch8-40-bestbuy', pid: 'galaxy-watch8-40', t: 'Samsung Galaxy Watch8 40mm Bluetooth, Graphite', s: 'bestbuy', c: 'Wearables', p: 199.99, w: 299.99, src: 'bbpg', q: 'Galaxy Watch8 40mm', ev: 'Black Friday Deal, save $100 (SM-L320)' },
  { id: 'fitbit-charge-6-bestbuy', pid: 'fitbit-charge-6', t: 'Google Fitbit Charge 6, Obsidian', s: 'bestbuy', c: 'Wearables', p: 129.95, w: 159.95, src: 'bbpg', q: 'Fitbit Charge 6', ev: 'Black Friday Deal, save $30; 3 months Health Premium' },
  { id: 'dyson-v15-dok-bestbuy', pid: 'dyson-v15-dok', t: 'Dyson V15 Detect + Dok Cordless Vacuum', s: 'bestbuy', c: 'Home', p: 599.99, w: 899.99, src: 'bbpg', q: 'Dyson V15 Detect Dok', ev: 'Black Friday Deal, save $300; ends Nov 29' },
  { id: 'keurig-k50-bestbuy', pid: 'keurig-k50', t: 'Keurig K-Classic K50 Coffee Maker, Black', s: 'bestbuy', c: 'Kitchen', p: 148.34, w: 199, src: 'bbpg', q: 'Keurig K-Classic K50', list: 1, ev: 'Save $50.66, but the page says shipping and pickup unavailable', cond: 'Not available to ship or pick up when read' },
  { id: 'ninja-af181-bestbuy', pid: 'ninja-af181', t: 'Ninja Air Fryer Pro XL 6-in-1, 6.5 qt (AF181)', s: 'bestbuy', c: 'Kitchen', p: 99.99, w: 179.99, src: 'bbpg', q: 'Ninja Air Fryer Pro XL AF181', ev: 'Black Friday Deal, save $80', cond: 'Shipping unavailable; store pickup only' },
  { id: 'dji-mini-3-fmc-bestbuy', pid: 'dji-mini-3-fmc', t: 'DJI Mini 3 Fly More Combo (DJI RC)', s: 'bestbuy', c: 'Cameras', p: 609.99, w: 719.99, src: 'bbpg', q: 'DJI Mini 3 Fly More Combo', ev: 'Black Friday Deal, save $110' },
  { id: 'gopro-hero13-bestbuy', pid: 'gopro-hero13', t: 'GoPro HERO13 Black bundle', s: 'bestbuy', c: 'Cameras', p: 399.99, w: 479.99, src: 'bbpg', q: 'GoPro HERO13 Black bundle', ev: 'Black Friday Deal, save $80, plus a $50 gift card' },
  { id: 'galaxy-tab-a11p-bestbuy', pid: 'galaxy-tab-a11p', t: 'Samsung Galaxy Tab A11+ 11", 128GB Wi-Fi', s: 'bestbuy', c: 'Tablets', p: 199.99, w: 299.99, src: 'bbpg', q: 'Galaxy Tab A11+ 128GB', ev: 'Save $100 against Comp. Value; Walmart lists it at $269', list: 1 },

  // Target, usual price = the page's "reg"
  { id: 'revlon-turbo-dryer-target', pid: 'revlon-turbo-dryer', t: 'Revlon Perfect Heat Volumizing Turbo Hair Dryer', s: 'target', c: 'Beauty', p: 19.99, w: 32.99, src: 'tgpg', q: 'Revlon Perfect Heat Turbo Hair Dryer', ev: '$13 off' },
  { id: 'sonicare-4100-target', pid: 'sonicare-4100', t: 'Philips Sonicare 4100 Toothbrush, Marine Blue', s: 'target', c: 'Beauty', p: 29.99, w: 49.99, src: 'tgpg', q: 'Philips Sonicare 4100', ev: '$20 off' },
  { id: 'oneblade-360-target', pid: 'oneblade-360', t: 'Philips Norelco OneBlade 360 Face (QP2724/70)', s: 'target', c: 'Beauty', p: 29.99, w: 39.99, src: 'tgpg', q: 'OneBlade 360 QP2724', ev: '$10 off' },
  { id: 'lego-42173-target', pid: 'lego-42173', t: 'LEGO Technic Koenigsegg Jesko Absolut (42173)', s: 'target', c: 'Toys', p: 24.99, w: 45.99, src: 'tgpg', q: 'LEGO 42173', ev: '$21 off; same $24.99 at Walmart' },
  { id: 'lego-77082-target', pid: 'lego-77082', t: 'LEGO Fortnite Rave Cave (77082)', s: 'target', c: 'Toys', p: 137.99, w: 229.99, src: 'tgpg', q: 'LEGO 77082 Rave Cave', ev: '$92 off' },
  { id: 'dualsense-edge-target', pid: 'dualsense-edge', t: 'PlayStation DualSense Edge Wireless Controller', s: 'target', c: 'Gaming', p: 169.99, w: 199.99, src: 'tgpg', q: 'DualSense Edge', ev: '$30 off, White' },
  { id: 'spider-man-2-ps5-target', pid: 'spider-man-2-ps5', t: "Marvel's Spider-Man 2 (PS5)", s: 'target', c: 'Gaming', p: 29.99, w: 51.99, src: 'tgpg', q: 'Spider-Man 2 PS5', ev: '$22 off' },
  { id: 'ring-doorbell-2k-target', pid: 'ring-doorbell-2k', t: 'Ring Battery Doorbell 2K (2026), Speckled Gray', s: 'target', c: 'Smart home', p: 39.99, w: 99.99, src: 'tgpg', q: 'Ring Battery Doorbell 2K', ev: '$60 off; same at Best Buy' },
  { id: 'ring-indoor-2k-target', pid: 'ring-indoor-2k', t: 'Ring Indoor Cam 2K, White', s: 'target', c: 'Smart home', p: 24.99, w: 49.99, src: 'tgpg', q: 'Ring Indoor Cam 2K', ev: '$25 off; Black out of stock' },
  { id: 'ka-artisan-5qt-target', pid: 'ka-artisan-5qt', t: 'KitchenAid Artisan 5 qt Tilt-Head Mixer (KSM150PS), Dried Rose', s: 'target', c: 'Kitchen', p: 349.99, w: 499.99, src: 'tgpg', q: 'KitchenAid Artisan 5 qt KSM150PS', ev: '$150 off, Dried Rose' },
  { id: 'shark-nv360-target', pid: 'shark-nv360', t: 'Shark Navigator Lift-Away Deluxe (NV360)', s: 'target', c: 'Home', p: 124.99, w: 199.99, src: 'tgpg', q: 'Shark Navigator NV360', ev: '$75 off' },
  { id: 'threshold-400tc-queen-target', pid: 'threshold-400tc-queen', t: 'Threshold 400 TC Performance Sheet Set, Queen, Ivory', s: 'target', c: 'Home', p: 30, w: 50, src: 'tgpg', q: 'Threshold 400 thread count performance sheet set queen', ev: '$20 off, ends Sunday' },

  // Walmart, usual price = the page's "Was"; sold and shipped by Walmart.com
  { id: 'shark-speedstyle-walmart', pid: 'shark-speedstyle', t: 'Shark SpeedStyle Essential Hair Dryer (HD301BK)', s: 'walmart', c: 'Beauty', p: 99, w: 199.99, src: 'wmpg', q: 'Shark SpeedStyle HD301BK', ev: 'You save $100.99' },
  { id: 'sonicare-3100-walmart', pid: 'sonicare-3100', t: 'Philips Sonicare 3100 Toothbrush (HX3681/04)', s: 'walmart', c: 'Beauty', p: 29.96, w: 39.96, src: 'wmpg', q: 'Philips Sonicare 3100 HX3681', ev: 'Rollback, save $10; low stock' },
  { id: 'lego-42173-walmart', pid: 'lego-42173', t: 'LEGO Technic Koenigsegg Jesko Absolut (42173)', s: 'walmart', c: 'Toys', p: 24.99, w: 49.99, src: 'wmpg', q: 'LEGO 42173', ev: 'Black Friday Deal; Walmart shows a $4 higher Was than Target' },
  { id: 'lego-75403-walmart', pid: 'lego-75403', t: 'LEGO Star Wars Grogu with Hover Pram (75403)', s: 'walmart', c: 'Toys', p: 64.99, w: 99.99, src: 'wmpg', q: 'LEGO 75403 Grogu', ev: 'Save $35; no Black Friday badge on the page' },
  { id: 'switch-2-mkw-walmart', pid: 'switch-2-mkw', t: 'Nintendo Switch 2 + Mario Kart World Bundle', s: 'walmart', c: 'Gaming', p: 499, w: 549.99, src: 'wmpg', q: 'Nintendo Switch 2 Mario Kart World bundle', ev: 'Black Friday Deal; 99 cents under Best Buy and Target' },
  { id: 'google-home-speaker-walmart', pid: 'google-home-speaker', t: 'Google Home Speaker (2026)', s: 'walmart', c: 'Smart home', p: 79, w: 99.99, src: 'wmpg', q: 'Google Home Speaker', ev: 'Rollback, Hazel or Porcelain; 99 cents under Best Buy' },
  { id: 'keurig-k-express-walmart', pid: 'keurig-k-express', t: 'Keurig K-Express Essentials, Black', s: 'walmart', c: 'Kitchen', p: 35, w: 68.99, src: 'wmpg', q: 'Keurig K-Express Essentials', ev: 'Black Friday Deal; every colour $35, but Was runs $54.97 to $76.80', list: 1 },
  { id: 'keurig-k-duo-walmart', pid: 'keurig-k-duo', t: 'Keurig K-Duo Essentials Hot & Iced, Gen 2', s: 'walmart', c: 'Kitchen', p: 79, w: 139, src: 'wmpg', q: 'Keurig K-Duo Essentials', ev: 'Black Friday Deal, save $60' },
  { id: 'shark-la490-walmart', pid: 'shark-la490', t: 'Shark Detect Lift-Away ADV Upright (LA490), Mauve', s: 'walmart', c: 'Home', p: 144, w: 379.99, src: 'wmpg', q: 'Shark LA490', ev: 'Black Friday Deal; Mauve only, Burgundy is $329.99', cond: 'Mauve colour only' },
  { id: 'shark-iz370h-walmart', pid: 'shark-iz370h', t: 'Shark PowerPro Cordless Stick Vacuum (IZ370H)', s: 'walmart', c: 'Home', p: 136, w: 329.99, src: 'wmpg', q: 'Shark IZ370H', ev: 'Black Friday Deal, save $193.99' },
  { id: 'galaxy-tab-a11p-walmart', pid: 'galaxy-tab-a11p', t: 'Samsung Galaxy Tab A11+ 11", 128GB Wi-Fi', s: 'walmart', c: 'Tablets', p: 199, w: 269, src: 'wmpg', q: 'Galaxy Tab A11+ 128GB', ev: 'Rollback, Silver; Best Buy lists the same tablet at $299.99' },
  { id: 'acer-aspire-lite-15-walmart', pid: 'acer-aspire-lite-15', t: 'Acer Aspire Lite 15, Ryzen 5 3500U, 8GB/512GB', s: 'walmart', c: 'Laptops', p: 349, w: 549, src: 'wmpg', q: 'Acer Aspire Lite 15 AL15-410P', ev: 'Black Friday Deal, save $200; 3 months Microsoft 365' },
];
