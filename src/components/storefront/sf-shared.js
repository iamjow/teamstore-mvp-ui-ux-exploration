// Vue conversion of the storefront design tokens (storefront asset 3,
// sf-theme.jsx) — same ink/red/neutral palette + Archivo / Inter / JetBrains
// Mono type. Carried verbatim; ES module export replaces the window global.
export const SF = {
  ink: "#0e0e10",
  ink2: "#26262b",
  muted: "#6b6b72",
  muted2: "#9a9aa1",
  line: "#e7e7eb",
  line2: "#f0f0f2",
  field: "#d4d4d8",          // admin input border
  accentInk: "#b81d14",      // admin danger ink
  bg: "#ffffff",
  soft: "#f6f6f7",
  soft2: "#efeff1",
  red: "#e1251b",          // PROLOOK accent — used sparingly (sale / urgent)
  navy: "#1d2b4d",         // team color (Grizzlies)
  navyInk: "#16213c",
  navySoft: "#eef1f8",
  // status / badge palette
  required: "#9a5b06", requiredBg: "#fde6cf",
  supplied: "#1d4ed8", suppliedBg: "#dde7fe",
  fan: "#5b5b63", fanBg: "#eeeef0",
  covered: "#197a47", coveredBg: "#e3f4ea",
  processing: "#1d4ed8", processingBg: "#dde7fe",
  production: "#9a5b06", productionBg: "#fde6cf",
  shipped: "#5b34c9", shippedBg: "#ebe5fb",
  delivered: "#197a47", deliveredBg: "#e3f4ea",
  cancel: "#b81d14", cancelBg: "#fbe3e1",
  radius: 14,
  shadow: "0 1px 2px rgba(16,16,20,.05)",
  shadowUp: "0 -6px 20px rgba(16,16,20,.07)",
  shadowCard: "0 4px 18px rgba(16,16,20,.07)",
  shadowPop: "0 24px 60px rgba(16,16,20,.22)",
  display: '"Archivo", system-ui, sans-serif',
  body: '"Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};
