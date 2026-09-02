// Vue conversion of the PDP helpers (storefront asset 11, sf-pdp.jsx).
export const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

// short item label for collapsed summaries ("Grizzlies Home Jersey" → "Jersey")
export const shortItemName = (n) => n.replace(/^Grizzlies\s+(Home|Away)\s+/i, "").replace(/^Grizzlies\s+/i, "");
