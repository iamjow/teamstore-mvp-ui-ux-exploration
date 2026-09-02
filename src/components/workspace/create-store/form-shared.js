// Shared "Create a Team Store" constants + helpers (workspace asset 14).
import { slugify } from "../wizard/wizard-shared.js";

export const SPORTS = ["Baseball", "Basketball", "Football", "Hockey", "Lacrosse", "Soccer", "Softball", "Track & Field", "Volleyball", "Wrestling"];
export const TEAMS_TO_CONNECT = [
  { value: "carlsbad-padres", label: "Carlsbad Padres" },
  { value: "valley-hoyas", label: "Valley Hoyas" },
  { value: "north-rams", label: "North Rams" },
  { value: "honey-badgers", label: "Honey Badgers" },
  { value: "general-fc", label: "General FC" },
  { value: "create-new", label: "+ Create new team…" }];

export const CONTACT_PREFS = ["Email Only", "Phone Only", "Email & Phone", "Text Message"];
export const SHIP_OPTIONS = ["Ship to Coach", "Ship to each Player", "Ship to Team Address", "Local Pickup"];
export const COUNTRIES = ["United States", "Canada", "Mexico"];
export const STATES = ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"];

// Color picker swatch palette.
export const COLOR_PRESETS = [
  "#e1e2dd", "#e1251b", "#1d3a8a", "#0e0e10", "#ffffff", "#f5b400",
  "#1f9d55", "#7c3aed", "#ec4899", "#0891b2", "#fb923c", "#65a30d"];

// PROLOOK standard team-color palette — code + hex, laid out in rows like the
// "Select Team Color" picker.
export const PROLOOK_COLORS = [
  { code: "BK", name: "Black", hex: "#0e0e10" },
  { code: "WH", name: "White", hex: "#ffffff" },
  { code: "M", name: "Maroon", hex: "#4a1416" },
  { code: "SE", name: "Sangria", hex: "#6e1423" },
  { code: "C", name: "Cardinal", hex: "#9b1b30" },
  { code: "BRR", name: "Brick", hex: "#b3202a" },
  { code: "R", name: "Red", hex: "#e1251b" },
  { code: "UR", name: "Ultra Red", hex: "#e23744" },
  { code: "TX", name: "Texas Orange", hex: "#bf5700" },
  { code: "O", name: "Orange", hex: "#e8590c" },
  { code: "TO", name: "Tangerine", hex: "#f7941d" },
  { code: "G", name: "Gold", hex: "#f5a800" },
  { code: "Y", name: "Yellow", hex: "#ffd400" },
  { code: "OP", name: "Olive Pop", hex: "#9aab2e" },
  { code: "S", name: "Slime", hex: "#b5e61d" },
  { code: "DF", name: "Dark Forest", hex: "#14532d" },
  { code: "FG", name: "Forest Green", hex: "#2e7d32" },
  { code: "RG", name: "Rifle Green", hex: "#3a431e" },
  { code: "KG", name: "Kelly Green", hex: "#1f9d55" },
  { code: "MO", name: "Moss", hex: "#6b7a3a" },
  { code: "LG", name: "Light Green", hex: "#5cb85c" },
  { code: "MB", name: "Mint Blue", hex: "#18b39c" },
  { code: "T", name: "Teal", hex: "#2b8a8a" },
  { code: "IB", name: "Ice Blue", hex: "#6f93ad" },
  { code: "AB", name: "Azure Blue", hex: "#3f8edc" },
  { code: "CA", name: "Carolina", hex: "#6fb0e6" },
  { code: "CB", name: "Columbia Blue", hex: "#a9cce8" },
  { code: "DN", name: "Dark Navy", hex: "#16203f" },
  { code: "NB", name: "Navy Blue", hex: "#1c2a5e" },
  { code: "UN", name: "Union", hex: "#1f357a" },
  { code: "DR", name: "Deep Royal", hex: "#1746a2" },
  { code: "RB", name: "Royal Blue", hex: "#1f53c4" },
  { code: "AR", name: "Azure Royal", hex: "#2563eb" },
  { code: "DP", name: "Deep Purple", hex: "#371a6e" },
  { code: "P", name: "Purple", hex: "#4a148c" },
  { code: "LV", name: "Lavender", hex: "#b39ddb" },
  { code: "NP", name: "Neon Pink", hex: "#ff4da6" },
  { code: "PK", name: "Pink", hex: "#ffb6d5" },
  { code: "BR", name: "Brown", hex: "#3e2723" },
  { code: "YB", name: "Yukon Brown", hex: "#5d4037" },
  { code: "BG", name: "Bog", hex: "#7c6f2c" },
  { code: "OG", name: "Old Gold", hex: "#c39b1e" },
  { code: "VG", name: "Vegas Gold", hex: "#c5b358" },
  { code: "DS", name: "Desert Sand", hex: "#d6c7a1" },
  { code: "CR", name: "Cream", hex: "#f4efe1" },
  { code: "CG", name: "Charcoal Gray", hex: "#44474a" },
  { code: "GR", name: "Gray", hex: "#8b8d90" },
  { code: "CC", name: "Carbon", hex: "#54605a" },
  { code: "AG", name: "Ash Gray", hex: "#b2b6b8" },
  { code: "SG", name: "Silver Gray", hex: "#ccd0d2" }];

// Pick black/white text for legibility on a given swatch hex.
export function readableInk(hex) {
  const h = (hex || "").replace("#", "");
  if (h.length < 6) return "#0e0e10";
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? "#0e0e10" : "#ffffff";
}

export const tplTypeLabel = (k) => k === "single" ? "Individual Team Store" : "League Store";
export const tplDistLabel = (k) => k === "home" ? "Direct-To-Home" : "Ship to Team Manager";

export function buildWizardData(presetData) {
  const p = presetData || {};
  return {
    // Core branching flag — "league" (Multi-Team Hub) unlocks the division →
    // team canvas, product-to-team assignment, and team-manager mapping. "single"
    // (Single-Team Locker) enforces one roster and the streamlined flow.
    storeType: p.storeType || "league",
    rosterAssignments: p.rosterAssignments || {},
    fundraisingEnabled: p.fundraisingEnabled ?? true,
    // existing store fields (carried through to finalize / dashboard)
    storeTitle: p.storeTitle || "",
    teamName: p.teamName || "",
    teamColors: p.teamColors || [],
    teamLogo: p.teamLogo || null,
    sport: p.sport || "",
    contactPref: p.contactPref || "Email & Phone",
    email: p.email || "",
    phone: p.phone || "",
    storeOpenMode: p.storeOpenMode || "set-window",
    storeOpenStart: p.storeOpenStart || "",
    storeOpenEnd: p.storeOpenEnd || "",
    // team + sport
    connectedTeam: p.connectedTeam || "",
    sports: p.sports || [],
    // store point of contact
    contactEmailMode: p.contactEmailMode || "service",
    contactEmailSalesperson: p.contactEmailSalesperson || "",
    contactEmailCustom: p.contactEmailCustom || "",
    contactPhoneMode: p.contactPhoneMode || "service",
    contactPhoneSalesperson: p.contactPhoneSalesperson || "",
    contactPhoneCustom: p.contactPhoneCustom || "",
    shipName: p.shipName || "",
    shipStreet: p.shipStreet || "",
    shipCity: p.shipCity || "",
    shipState: p.shipState || "",
    shipZip: p.shipZip || "",
    shipCountry: p.shipCountry || "United States",
    shipOption: p.shipOption || "",
    collectTax: p.collectTax !== false,
    taxRate: p.taxRate || "",
    // new wizard fields
    distributionFormat: p.distributionFormat || "popup",
    storeSlug: p.storeSlug || slugify(p.storeTitle || ""),
    _slugTouched: !!p.storeSlug,
    managerName: p.managerName || p.shipName || "",
    urgencyTimers: p.urgencyTimers != null ? p.urgencyTimers : true,
    distributionModel: p.distributionModel || "coach",
    curatedProducts: p.curatedProducts || [],
    collectPlayerName: p.collectPlayerName != null ? p.collectPlayerName : true,
    collectRosterNumber: p.collectRosterNumber != null ? p.collectRosterNumber : true,
    taxMode: p.taxMode || (p.collectTax === false ? "exempt" : "zip"),
    flatTaxRate: p.flatTaxRate || "",
    taxState: p.taxState || "",
    taxLiabilityAgreed: p.taxLiabilityAgreed != null ? p.taxLiabilityAgreed : false,
    heroTheme: p.heroTheme || "pitch",
    primaryColor: p.primaryColor || p.teamColors && p.teamColors[1] || "#e1251b",
    announcement: p.announcement || "",
    // User-generated-template flow markers (Path B)
    _fromUserTemplate: !!p._fromUserTemplate,
    _templateName: p._templateName || "",
    _templateBlocks: p._templateBlocks || null,
    // Vault-launch flow marker (Product Vault → "Start store with selected") —
    // integrated fork; always false on the standard build.
    _fromVault: !!p._fromVault,
  };
}
