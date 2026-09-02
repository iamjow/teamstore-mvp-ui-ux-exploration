// Parity harness for the Documentation page conversion.
//
// The original (preserved verbatim as documentation-app.html) is a DC-runtime
// page: static HTML plus a one-state inline controller. This test emulates
// exactly what the DC runtime rendered — sc-if blocks included only when
// their show flag is true, nav style bindings serialized the way React
// serializes the controller's style objects, event bindings absent from the
// DOM — and compares that, normalized, against the Vue SSR output for every
// one of the nine page states. Run from the project root:
//   node tests/parity-documentation.mjs
import fs from "node:fs";
import { parseFragment } from "parse5";

const { createServer } = await import("vite");
const { createSSRApp, h } = await import("vue");
const { renderToString } = await import("vue/server-renderer");

const src = fs.readFileSync("_reference/documentation-app.html", "utf8");
const body = src.slice(src.indexOf('<div class="dx-flex-1">'), src.indexOf("</x-dc>"));

const PAGES = {
  Basics: "basics", Stores: "stores", Products: "products", Orders: "orders",
  Roster: "roster", Settings: "settings", Reports: "reports", Launch: "launch", AllOrders: "allorders",
};

// The controller's nav() helper, serialized the way React writes a style
// attribute (numeric borderRadius gets px; fontWeight stays unitless).
const navStyle = (page, key) => [
  "padding:12px 12px", "border-radius:8px", "cursor:pointer",
  `font-weight:${page === key ? 700 : 600}`,
  `color:${page === key ? "#101828" : "#475467"}`,
  `background:${page === key ? "#f2f4f7" : "transparent"}`,
  `border-left:${page === key ? "3px solid #c0392b" : "3px solid transparent"}`,
  "transition:background .12s",
].join(";");

function expectedFor(page) {
  let out = body;
  for (const [name, key] of Object.entries(PAGES)) {
    // event handlers never appear as DOM attributes; styles serialize
    out = out.replace(`onClick="{{ go${name} }}" style="{{ nav${name}Style }}"`, `style="${navStyle(page, key)}"`);
    // sc-if renders its children only when the flag is true, no wrapper
    out = out.replace(new RegExp(`<sc-if value="\\{\\{ show${name} \\}\\}"[^>]*>([\\s\\S]*?)</sc-if>`),
      (m, inner) => (page === key ? inner : ""));
  }
  if (/sc-if|\{\{/.test(out)) throw new Error("unresolved bindings in expected output");
  return out;
}

// ── normalization (same rules as the workspace harnesses) ──
function parseStyle(s) {
  return s.split(";").map((d) => d.trim()).filter(Boolean)
    .map((d) => { const i = d.indexOf(":"); return d.slice(0, i).trim() + ":" + d.slice(i + 1).trim(); })
    .sort().join(";");
}
function norm(node) {
  if (node.nodeName === "#text") {
    const t = node.value.replace(/\s+/g, " ").trim();
    return t ? { text: t } : null;
  }
  if (!node.tagName) return null;
  const attrs = {};
  for (const { name, value } of node.attrs || []) {
    if (name === "style") { const p = parseStyle(value); if (p) attrs.style = p; continue; }
    attrs[name] = value;
  }
  const children = (node.childNodes || []).map(norm).filter(Boolean);
  return { tag: node.tagName, attrs: Object.fromEntries(Object.entries(attrs).sort()), children };
}
const canon = (html) => JSON.stringify(parseFragment(html.replace(/<!--[\s\S]*?-->/g, "")).childNodes.map(norm).filter(Boolean));

// ── render the Vue conversion at each page state ──
const server = await createServer({ root: process.cwd(), server: { middlewareMode: true }, logLevel: "error" });
const Doc = (await server.ssrLoadModule("/src/pages/Documentation.vue")).default;

let fail = 0;
for (const key of Object.values(PAGES)) {
  const DocAt = { ...Doc, data: () => ({ page: key }) };
  const vueHtml = await renderToString(createSSRApp({ render: () => h(DocAt) }));
  const ok = canon(expectedFor(key)) === canon(vueHtml);
  console.log(`${ok ? "PASS" : "FAIL"}  Documentation page=${key}`);
  if (!ok) fail++;
}
await server.close();
console.log(fail ? `\n${fail} case(s) FAILED` : "\nAll parity cases passed");
process.exit(fail ? 1 : 0);
