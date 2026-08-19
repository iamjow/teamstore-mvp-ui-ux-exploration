// Shared wizard constants + helpers (workspace asset 15). Icon render
// functions from the original consts are component references here; consumers
// render them via <component :is>.
import { IconClock, IconLock, IconUsers, IconBag, IconLayers } from "../icons.js";

// rgba helper from hex
export function hexA(hex, a) {
  const h = (hex || "#e1251b").replace("#", "");
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export const WIZARD_STEPS = [
  { key: "basics", label: "Basics" },
  { key: "products", label: "Add Products" },
  { key: "review", label: "Review & Deploy" },
];

export const DISTRIBUTION_FORMATS = [
  { key: "popup", title: "Temporary Pop-Up", icon: IconClock, desc: "Best for player uniforms and seasonal spiritwear. Closes on a set date for bulk production." },
  { key: "locker", title: "Always-On Locker", icon: IconLock, desc: "Perfect for continuous school branding, year-round academy shirts, or coach merchandise." },
];

export const SHIPPING_MODELS = [
  { key: "coach", title: "Ship to Team Manager", badge: "FREE", icon: IconUsers, desc: "All orders are sorted by player roster name and dispatched in bulk directly to the Coach or Director." },
  { key: "home", title: "Direct-To-Home Residential Delivery", icon: IconBag, desc: "Individual carrier shipping rates applied — packages sent directly to each customer's door." },
];

// Teams pulled from the team database (mock).
export const WIZARD_TEAMS = [
  { value: "carlsbad-padres", label: "Carlsbad Padres" },
  { value: "valley-hoyas", label: "Valley Hoyas" },
  { value: "north-rams", label: "North Rams" },
  { value: "honey-badgers", label: "Honey Badgers" },
  { value: "general-fc", label: "General FC" },
  { value: "stokes-athletics", label: "Stokes Athletics" },
  { value: "create-new", label: "+ Connect a new team…" },
];

export const WIZARD_SPORTS = ["Baseball", "Basketball", "Football", "Hockey", "Lacrosse", "Soccer", "Softball", "Track & Field", "Volleyball", "Wrestling", "Cheer", "Golf"];

// Account reps available as a point of contact (mock salesperson directory).
export const SALESPEOPLE = [
  { value: "braeden-stokes", label: "Braeden Stokes", email: "braeden@stokesathletics.com", phone: "208-654-8619" },
  { value: "maria-lopez", label: "Maria Lopez", email: "maria@prolook.com", phone: "801-555-0142" },
  { value: "devon-pierce", label: "Devon Pierce", email: "devon@prolook.com", phone: "801-555-0188" },
];

// PROLOOK service desk — the default footer contact.
export const SERVICE_CONTACT = { email: "service@prolookstores.com", phone: "888-776-5665" };

// Mock organizations directory. Selecting a row inherits the team's official
// logo, primary/secondary colors, and sports into the wizard.
export const TEAM_DATABASE = [
  { id: "carlsbad-padres", name: "Carlsbad Padres", address: "3557 Lancer Way, Carlsbad, CA 92008", mono: "CP", logoColor: "#1c2a5e", primary: "#1c2a5e", secondary: "#f5a800", sports: ["Baseball"], mascot: 9, master: 4 },
  { id: "valley-hoyas", name: "Valley Hoyas", address: "812 Mountain Rd, Provo, UT 84604", mono: "VH", logoColor: "#0e0e10", primary: "#0e0e10", secondary: "#9b1b30", sports: ["Basketball", "Track & Field"], mascot: 12, master: 5 },
  { id: "north-rams", name: "North Rams", address: "245 Field Ave, Perrisville, CA 92571", mono: "NR", logoColor: "#1f7a44", primary: "#1f8a55", secondary: "#f5a800", sports: ["Football", "Wrestling"], mascot: 0, master: 0 },
  { id: "honey-badgers", name: "Honey Badgers", address: "98 Canyon Blvd, Tucson, AZ 85704", mono: "HB", logoColor: "#b5760a", primary: "#f5a800", secondary: "#0e0e10", sports: ["Soccer"], mascot: 4, master: 1 },
  { id: "abbeville-christian", name: "Abbeville Christian Academy", address: "9 M L Tillis Dr, Abbeville, AL 36310", mono: "AC", logoColor: "#4a148c", primary: "#4a148c", secondary: "#c5b358", sports: ["Football", "Basketball", "Baseball"], mascot: 6, master: 2 },
  { id: "aaron-academy", name: "Aaron Academy", address: "645 East Main Street, Hendersonville, TN 37075", mono: "AA", logoColor: "#9b1b30", primary: "#9b1b30", secondary: "#0e0e10", sports: ["Soccer", "Volleyball"], mascot: 2, master: 1 },
  { id: "21st-century", name: "21st Century Charter School", address: "724 Washington St, Gary, IN 46402", mono: "21", logoColor: "#1f53c4", primary: "#1f53c4", secondary: "#f5a800", sports: ["Basketball", "Track & Field"], mascot: 8, master: 1 },
  { id: "91st-psalm", name: "91st Psalm Christian School", address: "2020 E Baseline Rd, Phoenix, AZ 85042", mono: "91", logoColor: "#2563eb", primary: "#2563eb", secondary: "#0e0e10", sports: ["Cheer", "Soccer"], mascot: 0, master: 0 },
];

// The first decision in the wizard. "The Multi-Team Hub" unlocks the
// multi-team architecture; "The Single-Team Locker" enforces a single-team,
// streamlined workflow.
export const STORE_TYPES = [
  {
    key: "league",
    name: "League Store",
    tag: "League Store",
    icon: IconLayers,
    desc: "The Multi-Team Hub. Optimized for full leagues, multi-club organizations, and tournament circuits. Unlocks advanced structural hierarchies to manage distinct locations, tiered age divisions, endless uniform variations, and multi-roster sheets.",
    points: ["Divisions & teams on a visual canvas", "Product-to-team assignment", "Per-team branding & managers"],
  },
  {
    key: "single",
    name: "Individual Team Store",
    tag: "Individual Team Store",
    icon: IconUsers,
    desc: "The Single-Team Locker. Optimized for a standalone squad, independent club, or single school team. Outfitted with a streamlined workflow for one uniform profile, a single roster sheet, and immediate deployment.",
    points: ["One roster sheet", "One uniform profile", "Immediate deployment"],
  },
];

// ── Step 4 (Compliance) / Step 5 (Design) / Step 6 (Review) constants ──
import { IconPin, IconDollar, IconShield } from "../icons.js";

export const TAX_MODES = [
  { key: "zip", title: "ZIP AutoTax", icon: IconPin, desc: "Dynamic real-time sales tax calculated automatically via the buyer's address ZIP." },
  { key: "flat", title: "Flat Rate", icon: IconDollar, desc: "Apply a single uniform percentage rate on all transaction orders." },
  { key: "exempt", title: "Tax Exempt", icon: IconShield, desc: "Configure 100% tax-free checkout for certified public programs." },
];

// Epic G — flat statewide base rates. Selecting a state populates the flat Tax Rate field.
export const STATE_TAX_RATES = {
  Alabama: 4.00, Alaska: 0.00, Arizona: 5.60, Arkansas: 6.50, California: 7.25, Colorado: 2.90,
  Connecticut: 6.35, Delaware: 0.00, Florida: 6.00, Georgia: 4.00, Hawaii: 4.00, Idaho: 6.00,
  Illinois: 6.25, Indiana: 7.00, Iowa: 6.00, Kansas: 6.50, Kentucky: 6.00, Louisiana: 4.45,
  Maine: 5.50, Maryland: 6.00, Massachusetts: 6.25, Michigan: 6.00, Minnesota: 6.875, Mississippi: 7.00,
  Missouri: 4.225, Montana: 0.00, Nebraska: 5.50, Nevada: 6.85, "New Hampshire": 0.00, "New Jersey": 6.625,
  "New Mexico": 5.125, "New York": 4.00, "North Carolina": 4.75, "North Dakota": 5.00, Ohio: 5.75,
  Oklahoma: 4.50, Oregon: 0.00, Pennsylvania: 6.00, "Rhode Island": 7.00, "South Carolina": 6.00,
  "South Dakota": 4.20, Tennessee: 7.00, Texas: 6.25, Utah: 6.10, Vermont: 6.00, Virginia: 5.30,
  Washington: 6.50, "West Virginia": 6.00, Wisconsin: 5.00, Wyoming: 4.00,
};

// EG_STATES originally lives in workspace asset 18; converted early because
// Step1Basics' tax section consumes it.
export const EG_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia",
  "Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland",
  "Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey",
  "New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina",
  "South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming",
];

export const HERO_THEMES = [
  { key: "pitch", name: "Rangers Pitch", c1: "#1f4d2e", c2: "#0f2418" },
  { key: "gridiron", name: "Gridiron Lights", c1: "#13243f", c2: "#0a1322" },
  { key: "floor", name: "Championship Floor", c1: "#5a3210", c2: "#2a1707" },
  { key: "charcoal", name: "Minimal Charcoal", c1: "#3a3a3f", c2: "#19191c" },
];

export const PRIMARY_SWATCHES = ["#e1251b", "#1d3a8a", "#1f8a55", "#9b1b30", "#bf5700", "#4a148c", "#0e0e10", "#2563eb"];

export const FORMAT_LABELS = { popup: "Temporary Pop-Up", locker: "Always-On Locker", redemption: "Redemption Store" };
export const TAX_LABELS = { zip: "ZIP AutoTax — Automated", flat: "Flat Rate", exempt: "Tax Exempt" };
export const SHIP_LABELS = { coach: "Ship to Team Manager", home: "Direct-To-Home Delivery" };

export const WIZARD_CATALOG = [
  { id: "jersey-home", title: "Custom Jersey — Home", style: "Set-in Faux, Full-button Jersey", photo: "jersey-padres", adult: "65.41", youth: "58.13", teamProfit: 17.50 },
  { id: "jersey-away", title: "Custom Jersey — Away", style: "Set-in Faux, Full-button Jersey", photo: "jersey-warriors", adult: "65.41", youth: "58.13", teamProfit: 17.50 },
  { id: "hoodie", title: "Performance Hoodie", style: "Heavyweight Fleece Pullover", photo: "jersey-grizzlies", adult: "48.00", youth: "42.00", teamProfit: 12.00 },
  { id: "pants", title: "Team Pants", style: "Pro-cut Knit Bottom", photo: "pants-navy", adult: "39.50", youth: "34.00", teamProfit: 9.00 },
  { id: "shorts", title: "Team Shorts", style: "Performance Mesh Short", photo: "shorts-green", adult: "28.00", youth: "24.00", teamProfit: 7.50 },
  { id: "jacket", title: "Warm-Up Jacket", style: "Full-Zip Travel Jacket", photo: "jersey-lancers", adult: "72.00", youth: "64.00", teamProfit: 19.00 },
];

// Reps pull products from pre-existing saved work (Saved Designs + Saved Carts),
// mirroring the dashboard's "Add Saved Design" / "Add From Cart" injection paths.
export const WIZARD_SAVED_DESIGNS = [
  { id: "sd1", title: "HOYAS WHITE", sport: "Basketball", category: "Uniform Jersey", block: "SFN Lite, V-Neck Jersey", photo: "jersey-grizzlies", adult: "65.41", youth: "58.13", teamProfit: 17.5 },
  { id: "sd2", title: "HOYAS DARK", sport: "Basketball", category: "Uniform Jersey", block: "2-Ply Reversible Jersey", photo: "jersey-warriors", adult: "65.41", youth: "58.13", teamProfit: 17.5 },
  { id: "sd3", title: "FALCONS HOME", sport: "Baseball", category: "Uniform Jersey", block: "Sublimated Traditional, Full-Button Jersey", photo: "jersey-padres", adult: "62.00", youth: "55.00", teamProfit: 16.0 },
  { id: "sd4", title: "ASTEROID KIT", sport: "Football", category: "Uniform Jersey", block: "Sublimated, Set-in Sleeve Jersey", photo: "jersey-asteroid", adult: "70.00", youth: "62.00", teamProfit: 18.0 },
  { id: "sd5", title: "LANCERS WARM-UP", sport: "Soccer", category: "Warm-Up Jacket", block: "Full-Zip, Tricot Warm-Up Jacket", photo: "jersey-lancers", adult: "72.00", youth: "64.00", teamProfit: 19.0 },
  { id: "sd6", title: "TEAM PANTS NAVY", sport: "Baseball", category: "Team Pants", block: "Sublimated Traditional, Knicker Length, Elastic Cuff Pant", photo: "pants-navy", adult: "39.50", youth: "34.00", teamProfit: 9.0 },
];

export const WIZARD_SAVED_CARTS = [
  { id: "sc1", name: "Hoyas — Jersey + Hat Bundle", total: 624.0, items: [
    { id: "sc1-0", title: "Home Jersey", photo: "jersey-grizzlies", adult: "65.41", youth: "58.13", teamProfit: 17.5 },
    { id: "sc1-1", title: "Away Jersey", photo: "jersey-warriors", adult: "65.41", youth: "58.13", teamProfit: 17.5 },
    { id: "sc1-2", title: "Team Shorts", photo: "shorts-green", adult: "28.00", youth: "24.00", teamProfit: 7.5 },
  ] },
  { id: "sc2", name: "Spring Practice Tees", total: 312.5, items: [
    { id: "sc2-0", title: "Practice Tee", photo: "jersey-padres", adult: "24.00", youth: "20.00", teamProfit: 6.0 },
    { id: "sc2-1", title: "Mesh Short", photo: "shorts-navy", adult: "26.00", youth: "22.00", teamProfit: 6.5 },
  ] },
  { id: "sc3", name: "Full Team Travel Kit", total: 980.0, items: [
    { id: "sc3-0", title: "Game Jersey", photo: "jersey-asteroid", adult: "70.00", youth: "62.00", teamProfit: 18.0 },
    { id: "sc3-1", title: "Team Pants", photo: "pants-navy", adult: "39.50", youth: "34.00", teamProfit: 9.0 },
    { id: "sc3-2", title: "Warm-Up Jacket", photo: "jersey-lancers", adult: "72.00", youth: "64.00", teamProfit: 19.0 },
    { id: "sc3-3", title: "Team Shorts", photo: "shorts-green", adult: "28.00", youth: "24.00", teamProfit: 7.5 },
  ] },
];

// Compact "point of contact" summary for the review step.
export function contactSummary(data) {
  const emailVal = data.contactEmailMode === "service" ? SERVICE_CONTACT.email
    : data.contactEmailMode === "salesperson" ? ((SALESPEOPLE.find((s) => s.value === data.contactEmailSalesperson) || {}).email || "Salesperson")
    : (data.contactEmailCustom || "Custom email");
  return emailVal;
}

export function estimateYield(data, athletes) {
  const perAthlete = (data.curatedProducts || [])
    .filter((p) => p.teamSetting === "team-required")
    .reduce((sum, p) => sum + (p.teamProfit || 0), 0);
  return perAthlete * athletes;
}

// darken/lighten a hex by ratio (-1..1)
export function shade(hex, ratio) {
  const h = (hex || "#e1251b").replace("#", "");
  let r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const adj = (c) => Math.max(0, Math.min(255, Math.round(c + 255 * ratio)));
  r = adj(r); g = adj(g); b = adj(b);
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

export function slugify(s) {
  return (s || "").toLowerCase().trim()
    .replace(/&/g, "and").replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
