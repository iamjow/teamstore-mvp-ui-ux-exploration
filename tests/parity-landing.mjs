// Parity harness for the Team Stores Landing page conversion.
//
// The original (preserved verbatim as landing-app.html) is a DC-runtime page:
// markup with sc-if/sc-for/{{ }} bindings plus an inline DCLogic controller.
// This test ports the controller's renderVals() verbatim, expands the original
// markup exactly the way the runtime rendered it (conditional blocks, list
// loops, attribute/text bindings, event props and style-hover/style-focus
// consumed, never serialized), and compares normalized DOM against the Vue
// SSR render of src/pages/TeamStoresLanding.vue across prop tweaks and every
// auth-modal step. Run from the project root:
//   node tests/parity-landing.mjs
import fs from "node:fs";
import { parseFragment } from "parse5";

const { createServer } = await import("vite");
const { createSSRApp, h } = await import("vue");
const { renderToString } = await import("vue/server-renderer");

const src = fs.readFileSync("_reference/landing-app.html", "utf8");
const body = src.slice(src.indexOf("<x-dc>") + "<x-dc>".length, src.indexOf("</x-dc>"))
  .replace(/<helmet>[\s\S]*?<\/helmet>/, "")
  .replace(/<template id="__bundler_thumbnail">[\s\S]*?<\/template>/, "");

// ── the DCLogic controller, ported verbatim ──
const DEFAULT_STATE = { step: null, chosen: "prolook", email: "", pw: "", showPw: false, welcomePrimary: null, welcomeDismissed: false };
const noop = () => {};
function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || "").trim()); }
function customizerList() {
  return [
    { id: "prolook", name: "PROLOOK", img: "assets/prolook-mark-black.png" },
    { id: "alli", name: "Alli Sports", word: "ALLI SPORTS" },
    { id: "riddell", name: "Riddell", word: "Riddell" },
    { id: "game-one", name: "Game One", word: "GAME ONE" },
    { id: "varsity", name: "Varsity", word: "varsity" },
    { id: "squadlocker", name: "SquadLocker", word: "SquadLocker" },
    { id: "bsn-sports", name: "BSN Sports", word: "BSN SPORTS" },
    { id: "augusta", name: "Augusta", word: "AUGUSTA" },
  ];
}
function entitlementsFor(email) {
  const e = (email || "").toLowerCase().trim();
  if (!isValidEmail(e)) return [];
  return ["prolook"]; // MVP showcase — same short-circuit as the original
}
function brandToId(name) {
  return ({
    "PROLOOK": "prolook", "Alli Sports": "alli", "Riddell": "riddell",
    "Game One": "game-one", "Varsity": "varsity", "SquadLocker": "squadlocker",
    "BSN Sports": "bsn-sports", "Augusta": "augusta",
  })[name] || "prolook";
}
function renderVals(props, state) {
  const signedIn = props.signedIn ?? true;
  const showPreview = props.showDashboardPreview ?? true;
  const step = state.step;
  const brandId = signedIn ? brandToId(props.brandCustomizer ?? "PROLOOK") : "prolook";
  const showWelcome = props.showWelcomeModal ?? false;
  const welcomeMulti = props.welcomeMultiBrand ?? false;
  const origin = customizerList().find((c) => c.id === brandId) || customizerList()[0];
  const welcomePrimary = state.welcomePrimary || origin.id;
  const accessible = [origin];
  const welcomeBrands = accessible.map((c) => ({ ...c, isImg: !!c.img, isWord: !c.img, selected: c.id === welcomePrimary, onSelect: noop }));
  const welcomeOpen = showWelcome && !state.welcomeDismissed;
  const entitledIds = entitlementsFor(state.email);
  const customizers = customizerList().filter((c) => entitledIds.includes(c.id))
    .map((c) => ({ ...c, isImg: !!c.img, isWord: !c.img, onSelect: noop }));
  const chosen = customizerList().find((c) => c.id === state.chosen) || customizerList()[0];
  const emailValid = isValidEmail(state.email);
  return {
    signedIn, notSignedIn: !signedIn, showPreview,
    accountName: "Hingle McCringleberry",
    modalOpen: step !== null,
    stepIntro: step === "intro", stepChoose: step === "choose", stepCreds: step === "creds", stepSuccess: step === "success",
    showClose: step !== null && step !== "success",
    customizers, hasEntitlements: customizers.length > 0, noEntitlements: customizers.length === 0,
    chosenIsImg: !!chosen.img, chosenIsWord: !chosen.img, chosenImg: chosen.img, chosenWord: chosen.word, chosenName: chosen.name,
    emailValue: state.email,
    continueDisabled: !emailValid,
    continueStyle: "flex:1; border:0; border-radius:8px; padding:12px; font-family:inherit; font-size:15px; font-weight:500; " +
      (emailValid ? "background:#09090b; color:#fff; cursor:pointer;" : "background:#e4e4e7; color:#a1a1aa; cursor:not-allowed;"),
    pwValue: state.pw,
    pwInputType: state.showPw ? "text" : "password",
    pwHidden: !state.showPw, pwShown: state.showPw,
    welcomeOpen, welcomeMulti, welcomeSingle: !welcomeMulti, welcomeBrands,
    welcomeOriginName: origin.name, welcomeOriginWord: origin.word,
    welcomeOriginIsImg: !!origin.img, welcomeOriginIsWord: !origin.img,
    welcomeCta: welcomeMulti ? "Confirm & Enter" : "Continue to Workspace",
  };
}

// ── DC template expansion: sc-if / sc-for / {{ }} bindings ──
function resolve(name, scopes) {
  const parts = name.split(".");
  for (const s of scopes) if (parts[0] in s) return parts.reduce((o, p) => o?.[p], s);
  return undefined;
}
function matchClose(html, tag, from) {
  const open = new RegExp(`<${tag}\\b`, "g"), close = `</${tag}>`;
  let depth = 1, i = from;
  while (depth > 0) {
    open.lastIndex = i;
    const o = open.exec(html);
    const c = html.indexOf(close, i);
    if (c === -1) throw new Error(`unclosed <${tag}>`);
    if (o && o.index < c) { depth++; i = o.index + 1; } else { depth--; i = c + (depth ? close.length : 0); }
  }
  return i; // index of the matching close tag
}
function expand(html, scopes) {
  const next = /<(sc-if|sc-for)\b/.exec(html);
  if (!next) return bind(html, scopes);
  const tag = next[1];
  const openEnd = html.indexOf(">", next.index) + 1;
  const closeIdx = matchClose(html, tag, openEnd);
  const openTag = html.slice(next.index, openEnd);
  const inner = html.slice(openEnd, closeIdx);
  const after = html.slice(closeIdx + `</${tag}>`.length);
  let out = "";
  if (tag === "sc-if") {
    const name = /value="\{\{ ([\w.]+) \}\}"/.exec(openTag)[1];
    if (resolve(name, scopes)) out = expand(inner, scopes);
  } else {
    const [, listName, asName] = /list="\{\{ ([\w.]+) \}\}" as="(\w+)"/.exec(openTag);
    for (const item of resolve(listName, scopes) || []) out += expand(inner, [{ [asName]: item }, ...scopes]);
  }
  return bind(html.slice(0, next.index), scopes) + out + expand(after, scopes);
}
function bind(html, scopes) {
  return html
    .replace(/\s(?:onClick|onInput)="\{\{ [\w.]+ \}\}"/g, "")        // event props never serialize
    .replace(/\sautoFocus="\{\{ true \}\}"/g, "")                    // focus behavior, ignored attr
    .replace(/\sstyle-(?:hover|focus)="[^"]*"/g, "")                 // runtime-injected pseudo styles
    .replace(/\sdisabled="\{\{ ([\w.]+) \}\}"/g, (m, n) => (resolve(n, scopes) ? ' disabled=""' : ""))
    .replace(/([\w-]+)="\{\{ ([\w.]+) \}\}"/g, (m, attr, n) => `${attr}="${resolve(n, scopes) ?? ""}"`)
    .replace(/\{\{ ([\w.]+) \}\}/g, (m, n) => String(resolve(n, scopes) ?? ""));
}

// ── normalization (same rules as the other harnesses) ──
const IGNORED_ATTRS = new Set(["id", "for", "autofocus"]);
function parseStyle(s) {
  return s.split(";").map((d) => d.trim()).filter(Boolean)
    .map((d) => { const i = d.indexOf(":"); return d.slice(0, i).trim() + ":" + d.slice(i + 1).trim(); })
    .sort().join(";");
}
function norm(node) {
  if (node.nodeName === "#text") { const t = node.value.replace(/\s+/g, " ").trim(); return t ? { text: t } : null; }
  if (!node.tagName) return null;
  const attrs = {};
  for (const { name, value } of node.attrs || []) {
    if (IGNORED_ATTRS.has(name)) continue;
    if (name === "style") { const p = parseStyle(value); if (p) attrs.style = p; continue; }
    attrs[name] = value;
  }
  return { tag: node.tagName, attrs: Object.fromEntries(Object.entries(attrs).sort()), children: (node.childNodes || []).map(norm).filter(Boolean) };
}
const canon = (html) => JSON.stringify(parseFragment(html.replace(/<!--[\s\S]*?-->/g, "")).childNodes.map(norm).filter(Boolean));

// ── cases: [name, props, state overrides] ──
const CASES = [
  ["signed-in default", {}, {}],
  ["signed-out", { signedIn: false }, {}],
  ["no dashboard preview", { showDashboardPreview: false }, {}],
  ["welcome modal · single brand", { showWelcomeModal: true }, {}],
  ["welcome modal · multi brand", { showWelcomeModal: true, welcomeMultiBrand: true }, {}],
  ["auth intro · empty email", { signedIn: false }, { step: "intro" }],
  ["auth intro · valid email", { signedIn: false }, { step: "intro", email: "demo@prolook.com" }],
  ["auth choose · entitled", { signedIn: false }, { step: "choose", email: "demo@prolook.com" }],
  ["auth choose · no entitlements", { signedIn: false }, { step: "choose", email: "bad" }],
  ["auth creds · password hidden", { signedIn: false }, { step: "creds", email: "demo@prolook.com", chosen: "prolook" }],
  ["auth creds · password shown", { signedIn: false }, { step: "creds", email: "demo@prolook.com", chosen: "prolook", pw: "hunter2", showPw: true }],
  ["auth success", { signedIn: false }, { step: "success", email: "demo@prolook.com" }],
];

const server = await createServer({ root: process.cwd(), server: { middlewareMode: true }, logLevel: "error" });
const Landing = (await server.ssrLoadModule("/src/pages/TeamStoresLanding.vue")).default;

let fail = 0;
for (const [name, props, stateOver] of CASES) {
  const state = { ...DEFAULT_STATE, ...stateOver };
  // Deliberate post-conversion change (1.23.0): the prototype pages were
  // renamed from the legacy "*.dc.html" names to standard ones, and the
  // footer's storefront link changed with them. Map the original's target to
  // the current URL so the rest of the page still compares 1:1.
  const expected = expand(body, [renderVals(props, state)])
    .replace('href="Team%20Store%20Storefront.dc.html"', 'href="storefront.html"');
  const LandingAt = { ...Landing, data: () => ({ state: { ...state } }) };
  const vueHtml = await renderToString(createSSRApp({ render: () => h(LandingAt, props) }));
  const ok = canon(expected) === canon(vueHtml);
  console.log(`${ok ? "PASS" : "FAIL"}  Landing ${name}`);
  if (!ok) {
    fail++;
    console.log(`  expected: ${expected.replace(/\s+/g, " ").slice(0, 600)}`);
    console.log(`  vue:      ${vueHtml.replace(/<!--[\s\S]*?-->/g, "").replace(/\s+/g, " ").slice(0, 600)}`);
  }
}
await server.close();
console.log(fail ? `\n${fail} case(s) FAILED` : "\nAll parity cases passed");
process.exit(fail ? 1 : 0);
