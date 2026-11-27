// The board's filters live in the address (#/?q=dyson&cat=Home&min=30), so every view can be
// linked, reloaded and screenshotted as it is.

// cmp holds the product id whose store comparison is open.
export const defaults = { q: '', cat: '', store: '', min: 0, verdict: '', sort: 'score', cmp: '', view: 'cards' };

export function readState(hash) {
  const query = hash.split('?')[1] || '';
  const params = new URLSearchParams(query);
  const state = { ...defaults };
  for (const key of Object.keys(defaults)) {
    if (params.has(key)) state[key] = key === 'min' ? Number(params.get(key)) || 0 : params.get(key);
  }
  return state;
}

export function writeState(state) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(state)) {
    if (value !== defaults[key] && value !== '') params.set(key, String(value));
  }
  const query = params.toString();
  return '#/' + (query ? '?' + query : '');
}
