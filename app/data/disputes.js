// Disagreements: where a deal report and the store's own page (or two reports) gave different
// figures for the same deal. Both sides are kept here so a shopper can see what changed and which
// figure the board uses. `said` is the report's figure, `page` the store page or later source.

export const disputes = {
  'marshall-acton-3-bestbuy': { said: '$250 (9to5Toys, 06:14 UTC)', page: "$169.99 on Best Buy's page, 09:56 UTC", kept: 'page' },
  'mba-13-m5-512-bestbuy': { said: '$1,049 (BeeBulletin)', page: "$999 on Best Buy's page, 09:55 UTC", kept: 'page' },
  'insignia-40-fire-bestbuy': { said: '$89.99 (BeeBulletin)', page: "$84.98 on Best Buy's page, 09:52 UTC", kept: 'page' },
  'dyson-v8-sams': { said: '$249 (Cosas Latinas, Nov 16)', page: "$279 on Sam's Club's page, 09:56 UTC", kept: 'page' },
  'bose-qc-target': { said: '$169.99 Black Friday price (Benzinga)', page: "Target's page lists it as certified refurbished", kept: 'page' },
  'cuisinart-af-oven-sams': { said: 'Usual $139.77 (Cosas Latinas)', page: "Sam's page shows $119 with no was price", kept: 'both' },
  'sony-xm5-bestbuy': { said: 'Usual $397.99', page: "Comp. Value $398 on Best Buy's page", kept: 'page' },
  'sony-xm6-bestbuy': { said: 'Usual $459.99', page: "Comp. Value $458 on Best Buy's page", kept: 'page' },
  'sony-xm4c-bestbuy': { said: 'Usual $299.99 (CNN Underscored)', page: "Comp. Value $298 on Best Buy's page", kept: 'page' },
  'watch-se-3-target': { said: '$179 / $249 (BlackFriday.com)', page: "$179.99 / reg $249.99 on Target's page", kept: 'page' },
  'tcl-65-s4-bestbuy': { said: 'TCL 65" S4 (reports)', page: 'Model 65S4CF on Best Buy\'s page', kept: 'page' },
  'airpods-4-walmart': { said: '$99 (Nov 25 report)', page: '$89 (CNN Underscored, then Walmart\'s page 09:57 UTC)', kept: 'page' },
  'watch-s12-42-amazon': { said: '$329 (Neeshu, Nov 21)', page: '$299 (9to5Toys and CNN Underscored, Nov 27)', kept: 'page' },
};

export const disputeOf = (id) => disputes[id] || null;
