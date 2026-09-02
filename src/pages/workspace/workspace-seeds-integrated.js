// Vue conversion of the workspace App-root data layer (workspace asset 28b) —
// WORKSPACE_CONFIG plus the demo prefill / seed-store / league makers and the
// user-template localStorage persistence, carried verbatim from
// workspace-app.jsx (lines 20127–20144 and 21142–21354).

export const WORKSPACE_CONFIG = {
  "overviewEmpty": false,
  "zeroState": false,
  "hasStoreAccess": true,
  "bypassGate": false,
  "checklistAccent": "red",
  "checklistPosition": "right",
  "portalHeadline": "fulfillment",
  "portalHero": "cinematic",
  "portalCta": "manager",
  "portalCtaColor": "black",
  "wizardAccent": "red",
  "wizardAthletes": 30,
  "templateLayout": "sidebar",
  "ssoWelcome": true,
  "ssoMultiBrand": false,
  "ssoOriginBrand": "prolook"
};

// Demo prefill values to make the flow tangible
const USER_TPL_KEY = "prolook_user_templates";
export function loadUserTemplates() {
  try { const raw = localStorage.getItem(USER_TPL_KEY); return raw ? JSON.parse(raw) : []; } catch (e) { return []; }
}
export function saveUserTemplates(list) {
  try { localStorage.setItem(USER_TPL_KEY, JSON.stringify(list)); } catch (e) {}
}

export function makePrefill() {
  return {
    storeTitle: "Carlsbad Padres",
    teamName: "Padres",
    teamColors: ["#e1e2dd", "#e1251b", "#1d3a8a", "#0e0e10", "#ffffff", "#f5b400"],
    teamLogo: null,
    connectTeam: "",
    sport: "Baseball",
    contactPref: "Email & Phone",
    email: "georgeharrison@gmail.com",
    phone: "760-555-1234",
    storeOpenMode: "set-window",
    storeOpenStart: "2026-01-01",
    storeOpenEnd: "2026-12-31",
    shipFirstName: "Frank",
    shipLastName: "Smith",
    shipName: "Frank Smith",
    shipStreet: "92043 Cherry St",
    shipApt: "",
    shipCountry: "United States",
    shipState: "California",
    shipCity: "Carlsbad",
    shipZip: "92009",
    shipOption: "Ship to Coach",
    saveToAddressBook: true,
    collectTax: true,
    taxRate: "7.75",
    // 6-step wizard fields
    distributionFormat: "popup",
    storeSlug: "carlsbad-padres-spring-2026",
    connectedTeam: "carlsbad-padres",
    sports: ["Baseball"],
    contactEmailMode: "service",
    contactPhoneMode: "service",
    managerName: "George Harrison",
    urgencyTimers: true,
    distributionModel: "coach",
    curatedProducts: [],
    collectPlayerName: true,
    collectRosterNumber: true,
    taxMode: "zip",
    flatTaxRate: "",
    heroTheme: "pitch",
    primaryColor: "#e1251b",
    announcement: "Welcome to the Carlsbad Padres Official Team Store. Order your custom PROLOOK uniforms and gear for the 2026 season — all items are built to order.",
  };
}

export function makeSeedStores() {
  const base = [
    // ownership: "mine" → created by the logged-in user; "joined" → granted admin access by others / inherited via org role.
    { name: "Jazz Bantum Boys Basketball", city: "Riverside", state: "California", color: "#7c1d2b", initials: "JB", ownership: "mine", createdBy: "Hingle McCringleberry", storeType: "league", dist: "coach" },
    { name: "Rams", city: "Perrisville", state: "California", color: "#ec6c2a", initials: "RA", ownership: "mine", createdBy: "George Harrison" },
    { name: "Gators", city: "Perrisville", state: "California", color: "#1f9d55", initials: "GA", ownership: "joined", createdBy: "Dwayne Hoover" },
    { name: "Honey Badgers", city: "Perrisville", state: "California", color: "#f5b400", initials: "HB", ownership: "joined", createdBy: "Marcy Feldman" },
    // Roster-optional real-world stores: team mapping done but zero rosters (fills from checkout)…
    { name: "Wasatch Elite Lacrosse", city: "Draper", state: "Utah", color: "#1e3a6e", initials: "WL", ownership: "mine", createdBy: "Hingle McCringleberry", storeType: "league", dist: "coach", sport: "Lacrosse", rosterProfile: "teams-only", revenue: 18240.5 },
    // …and no teams at all — fan-gear-heavy, captures pile into a store-wide backlog the rep tolerates.
    { name: "Bayshore Summer Classic", city: "Huntington Beach", state: "California", color: "#0f766e", initials: "BC", ownership: "mine", createdBy: "Hingle McCringleberry", storeType: "league", dist: "coach", sport: "Volleyball", rosterProfile: "unstructured", revenue: 46870.25 },
    // Marucci-seller store (Products Tab Evolution) — multi-source canonical catalog:
    // Prolook custom + Marucci/Victus stock + external-customizer + decorated stock.
    { name: "Lincoln High Baseball — Fall 2026", city: "Lincoln", state: "Nebraska", color: "#1e3a6e", initials: "LH", ownership: "mine", createdBy: "Hingle McCringleberry", sport: "Baseball", seller: "Marucci Team Stores", entitledBrands: ["Marucci", "Victus", "Prolook"], revenue: 23140.75 },
  ];
  return base.map((b, i) => ({
    id: "seed-" + i,
    ownership: b.ownership,
    createdByName: b.createdBy,
    seller: b.seller || "Marucci Team Stores",
    entitledBrands: b.entitledBrands || ["Marucci", "Victus", "Prolook"],
    storeTitle: b.name,
    teamName: b.name,
    storeType: b.storeType || "single",
    rosterProfile: b.rosterProfile,
    teamColors: [b.color, "#0e0e10", "#ffffff"],
    teamLogo: null,
    sport: b.sport || (b.storeType === "league" ? "Basketball" : "Football"),
    contactPref: "Email & Phone",
    email: "coach@example.com",
    phone: "555-123-4567",
    storeOpenMode: "set-window",
    // Staggered per-team windows — distinct start dates, spans of 30 / 60 / 90 days.
    storeOpenStart: ["2026-05-20", "2026-05-01", "2026-04-10", "2026-05-25"][i % 4],
    storeOpenEnd: ["2026-06-19", "2026-06-30", "2026-07-09", "2026-07-24"][i % 4],
    shipFirstName: "Bismo",
    shipLastName: "Funyuns",
    shipName: "Bismo Funyuns",
    shipStreet: "123 Sports Way",
    shipCity: b.city,
    shipState: b.state,
    shipZip: "92009",
    shipCountry: "United States",
    shipOption: "Ship to Coach",
    distributionModel: b.dist || "coach",
    saveToAddressBook: true,
    collectTax: true,
    taxRate: "7.75",
    revenue: b.revenue != null ? b.revenue : Math.round((Math.random() * 1800 + 200) * 100) / 100,
  }));
}

// Enriched demo stores — a couple are live with products so Overview / workspace
// states (revenue, active stores, launched controls) all have something to show.
export function makeSeededStores() {
  const seeded = makeSeedStores();
  const active = seeded.map((s, i) => {
    const TEAM = (s.teamName || "").toUpperCase();
    if (i === 0) {
      return { ...s, seeded: true, live: true, status: "active", products: [
        { id: s.id + "-p1", title: "Custom Basketball Jersey — Home", subtitle: "Sublimated Set-In, Full Button Jersey", status: "published", teamSetting: "team-required", source: "design", hasOrders: true, storeCategory: "Team Gear", storeSubcategory: "Uniforms", rosters: [] },
        { id: s.id + "-p2", title: "City A Green Alternate Jersey", subtitle: "Sublimated Set-In, 2-Button Jersey", status: "published", teamSetting: "team-required", rosters: ["sf-8", "sf-10", "sf-12", "sf-14"] },
        { id: s.id + "-p3", title: "Corner Canyon Shooting Shirt",        subtitle: "Sublimated Tapered, Full-Length, Elastic Cuff Pant", status: "draft",     teamSetting: "team-required", rosters: ["af-12", "af-14"] },
        { id: s.id + "-p4", title: "League Warm-Up Hoodie",         subtitle: "Sublimated Traditional, Full-Length, Elastic Cuff Pant", status: "draft",     teamSetting: "team-supplied", rosters: [] },
        { id: s.id + "-p5", title: "Fleece Hoodie — Maroon", subtitle: "MAFH-300 · decorated blank", sku: "MAFH-300", status: "published", teamSetting: "fan-gear", brand: "Marucci", source: "Decorated stock", category: "Fleece", stock: "in", deco: "approved", decoratable: true, photo: "performance-hoodie", pricing: { youth: { retail: "48" }, adult: { retail: "54" } } },
        { id: s.id + "-p6", title: "Team Backpack", subtitle: "VBP-30 · blank, ready to decorate", sku: "VBP-30", status: "draft", teamSetting: "fan-gear", brand: "Victus", source: "Marucci stock", category: "Bags", stock: "in", deco: "none", decoratable: true, photo: "squad-bag", pricing: { youth: { retail: "52" }, adult: { retail: "52" } } },
      ] };
    }
    if (i === 1) {
      return { ...s, seeded: true, live: true, status: "active", products: [
        { id: s.id + "-p1", title: "Team Tee", subtitle: "Sublimated Set-In, Full Button Jersey", status: "published", teamSetting: "team-supplied", source: "cart", hidden: true },
        { id: s.id + "-p2", title: "Performance Tee — Rams", subtitle: "MPT-100 · decorated blank", sku: "MPT-100", status: "published", teamSetting: "fan-gear", brand: "Marucci", source: "Decorated stock", category: "Tees", stock: "in", deco: "approved", decoratable: true, photo: "hooded-tech-tee", pricing: { youth: { retail: "22" }, adult: { retail: "26" } } },
        { id: s.id + "-p3", title: "Coach's Quarter-Zip", subtitle: "MQZ-70 · art awaiting approval", sku: "MQZ-70", status: "draft", teamSetting: "fan-gear", brand: "Marucci", source: "Decorated stock", category: "Fleece", stock: "in", deco: "submitted", decoratable: true, pricing: { youth: { retail: "56" }, adult: { retail: "62" } } },
      ] };
    }
    if (i === 4) {
      // Wasatch Elite Lacrosse — live, teams mapped, rosters back-filling from orders.
      return { ...s, seeded: true, live: true, status: "active", products: [
        { id: s.id + "-p1", title: "Lacrosse Game Jersey — Home", subtitle: "Sublimated Set-In Lacrosse Jersey", status: "published", teamSetting: "team-required", rosters: [] },
        { id: s.id + "-p2", title: "Lacrosse Game Shorts", subtitle: "Sublimated Lacrosse Short", status: "published", teamSetting: "team-required", rosters: [] },
        { id: s.id + "-p3", title: "Shooter Shirt — Practice", subtitle: "Sublimated Long-Sleeve Shooter", status: "published", teamSetting: "team-supplied", rosters: [] },
        { id: s.id + "-p4", title: "Wasatch Elite Fan Tee", subtitle: "Cotton-Blend Fan Tee", status: "published", teamSetting: "fan-gear", rosters: [] },
        { id: s.id + "-p5", title: "Team Duffel — Wasatch", subtitle: "MTD-40 · decorated blank", sku: "MTD-40", status: "published", teamSetting: "team-required", brand: "Marucci", source: "Decorated stock", category: "Bags", stock: "in", deco: "approved", decoratable: true, photo: "duffel-bag", pricing: { youth: { retail: "44" }, adult: { retail: "44" } } },
        { id: s.id + "-p6", title: "Sideline Polo", subtitle: "MCP-55 · render queued", sku: "MCP-55", status: "draft", teamSetting: "fan-gear", brand: "Marucci", source: "Decorated stock", category: "Fleece", stock: "in", deco: "render", decoratable: true, pricing: { youth: { retail: "38" }, adult: { retail: "42" } } },
      ] };
    }
    if (i === 5) {
      // Bayshore Summer Classic — live, fan-gear carries the revenue; one team-required
      // jersey feeds the store-wide bank backlog.
      return { ...s, seeded: true, live: true, status: "active", products: [
        { id: s.id + "-p1", title: "Bayshore Classic Fan Tee", subtitle: "Cotton-Blend Event Tee", status: "published", teamSetting: "fan-gear", rosters: [] },
        { id: s.id + "-p2", title: "Bayshore Classic Hoodie", subtitle: "Midweight Fleece Hoodie", status: "published", teamSetting: "fan-gear", rosters: [] },
        { id: s.id + "-p3", title: "Event Beach Towel", subtitle: "Oversized Logo Towel", status: "published", teamSetting: "fan-gear", rosters: [] },
        { id: s.id + "-p4", title: "Tournament Game Jersey", subtitle: "Sublimated Volleyball Jersey", status: "published", teamSetting: "team-required", rosters: [] },
        { id: s.id + "-p5", title: "Dugout Pullover — Bayshore", subtitle: "MDP-210 · decorated blank", sku: "MDP-210", status: "published", teamSetting: "fan-gear", brand: "Marucci", source: "Decorated stock", category: "Fleece", stock: "out", deco: "approved", decoratable: true, photo: "sfn-warmup", pricing: { youth: { retail: "52" }, adult: { retail: "58" } } },
        { id: s.id + "-p6", title: "Bat Pack", subtitle: "MBP-20 · blank", sku: "MBP-20", status: "draft", teamSetting: "fan-gear", brand: "Marucci", source: "Marucci stock", category: "Bags", stock: "in", deco: "none", decoratable: true, pricing: { youth: { retail: "46" }, adult: { retail: "46" } } },
      ] };
    }
    if (i === 6) {
      // Lincoln High Baseball — Marucci seller-of-record store exercising the
      // Products Tab Evolution spec: four sources, decoration lifecycle states,
      // requirement group with opt-out, margin erosion, OOS variants.
      const pr = (y, a) => ({ youth: { retail: String(y) }, adult: { retail: String(a) } });
      return { ...s, seeded: true, live: true, status: "active",
        storeOpenStart: "2026-06-01", storeOpenEnd: "2026-08-14",
        artPolicy: "block-publish", oosTreatment: "hidden",
        reqGroups: [{ name: "Bag", count: 2 }],
        products: [
          { id: s.id + "-p1", title: "Home Game Jersey", subtitle: "Sublimated · Customizer design QX-4471", status: "published", teamSetting: "team-required", teams: "Varsity, JV", brand: "Prolook", source: "Prolook custom", category: "Uniforms", stock: "na", deco: "na", decoratable: false, hasOrders: true, photo: "bb-jersey-home", pricing: pr("58.13", "65.41") },
          { id: s.id + "-p2", title: "Away Game Jersey", subtitle: "Sublimated · Customizer design QX-4472", status: "published", teamSetting: "team-required", teams: "Varsity, JV", brand: "Prolook", source: "Prolook custom", category: "Uniforms", stock: "na", deco: "na", decoratable: false, hasOrders: true, photo: "bb-jersey-away", pricing: pr("58.13", "65.41") },
          { id: s.id + "-p3", title: "Fleece Hoodie — Charcoal", subtitle: "MAFH-300 · decorated blank", sku: "MAFH-300", status: "published", teamSetting: "fan-gear", brand: "Marucci", source: "Decorated stock", category: "Fleece", stock: "in", deco: "approved", decoratable: true, photo: "performance-hoodie", pricing: pr("48", "54") },
          { id: s.id + "-p4", title: "Performance Tee", subtitle: "MPT-100 · decorated blank", sku: "MPT-100", status: "published", teamSetting: "team-supplied", brand: "Marucci", source: "Decorated stock", category: "Tees", stock: "in", deco: "approved", decoratable: true, photo: "hooded-tech-tee", pricing: pr("22", "26") },
          { id: s.id + "-p5", title: "Dugout Pullover", subtitle: "MDP-210 · decorated blank", sku: "MDP-210", status: "published", teamSetting: "fan-gear", brand: "Marucci", source: "Decorated stock", category: "Fleece", stock: "out", deco: "approved", decoratable: true, erode: 3.10, photo: "sfn-warmup", pricing: pr("52", "58") },
          { id: s.id + "-p6", title: "CAT X Custom Bat", subtitle: "Configured in Marucci bat builder", status: "published", teamSetting: "fan-gear", brand: "Marucci", source: "External customizer", category: "Hard goods", stock: "in", deco: "na", decoratable: false, pricing: { adult: { retail: "349" } } },
          { id: s.id + "-p7", title: "Team Duffel", subtitle: "MTD-40 · decorated blank", sku: "MTD-40", status: "published", teamSetting: "team-required", brand: "Marucci", source: "Decorated stock", category: "Bags", stock: "in", deco: "approved", decoratable: true, group: "Bag · 1 of 2", optOut: true, photo: "duffel-bag", pricing: pr("44", "44") },
          { id: s.id + "-p8", title: "Wheeled Team Bag", subtitle: "MWB-60 · decorated blank", sku: "MWB-60", status: "published", teamSetting: "team-required", brand: "Marucci", source: "Decorated stock", category: "Bags", stock: "in", deco: "approved", decoratable: true, group: "Bag · 1 of 2", optOut: true, photo: "team-bag", pricing: pr("78", "78") },
          { id: s.id + "-p9", title: "Practice Tee", subtitle: "MPT-90 · art not yet submitted", sku: "MPT-90", status: "draft", teamSetting: "team-supplied", brand: "Marucci", source: "Decorated stock", category: "Tees", stock: "in", deco: "draft", decoratable: true, pricing: pr("20", "24") },
          { id: s.id + "-p10", title: "Hitting Jacket", subtitle: "MHJ-120 · art awaiting approval", sku: "MHJ-120", status: "draft", teamSetting: "fan-gear", brand: "Marucci", source: "Decorated stock", category: "Fleece", stock: "in", deco: "submitted", decoratable: true, pricing: pr("64", "72") },
          { id: s.id + "-p11", title: "Travel Polo", subtitle: "VTP-15 · art rejected — see notes", sku: "VTP-15", status: "draft", teamSetting: "fan-gear", brand: "Victus", source: "Decorated stock", category: "Polos", stock: "in", deco: "rejected", decoratable: true, pricing: pr("38", "42") },
          { id: s.id + "-p12", title: "Fleece Hoodie — Navy", subtitle: "MAFH-300N · render queued", sku: "MAFH-300N", status: "draft", teamSetting: "fan-gear", brand: "Marucci", source: "Decorated stock", category: "Fleece", stock: "in", deco: "render", decoratable: true, photo: "performance-hoodie", pricing: pr("48", "54") },
          { id: s.id + "-p13", title: "Custom Fielding Glove", subtitle: "Configured in Marucci glove builder", status: "draft", teamSetting: "fan-gear", brand: "Marucci", source: "External customizer", category: "Hard goods", stock: "in", deco: "na", decoratable: false, pricing: { adult: { retail: "289" } } },
          { id: s.id + "-p14", title: "Warm-Up Pant", subtitle: "Customizer design QX-4488", status: "draft", teamSetting: "team-supplied", brand: "Prolook", source: "Prolook custom", category: "Pants", stock: "na", deco: "na", decoratable: false, photo: "pro-jogger", pricing: pr("34", "38") },
          { id: s.id + "-p15", title: "Coach's Quarter-Zip", subtitle: "MQZ-70 · blank, ready to decorate", sku: "MQZ-70", status: "draft", teamSetting: "fan-gear", brand: "Marucci", source: "Marucci stock", category: "Fleece", stock: "in", deco: "none", decoratable: true, pricing: pr("56", "62") },
          { id: s.id + "-p16", title: "Team Backpack", subtitle: "VBP-30 · blank", sku: "VBP-30", status: "draft", teamSetting: "fan-gear", brand: "Victus", source: "Marucci stock", category: "Bags", stock: "out", deco: "none", decoratable: true, photo: "squad-bag", pricing: pr("52", "52") },
          { id: s.id + "-p17", title: "Bat Pack", subtitle: "MBP-20 · blank", sku: "MBP-20", status: "draft", teamSetting: "fan-gear", brand: "Marucci", source: "Marucci stock", category: "Bags", stock: "in", deco: "none", decoratable: true, pricing: pr("46", "46") },
        ] };
    }
    return { ...s, seeded: true };
  });
  return [...active, ...makeArchivedStores()];
}

// A few permanently shut-down stores, kept as read-only records and surfaced
// in the My Account · Archived Stores section (never in the active stores list).
export function makeArchivedStores() {
  const base = [
    { name: "Falcons 2024 Fall Locker", city: "Escondido", state: "California", color: "#3b3f8c", initials: "FA", createdBy: "Hingle McCringleberry", sport: "Football", start: "2024-08-01", end: "2024-10-30", revenue: 4820.5 },
    { name: "Titans Spring Spirit Shop", city: "Vista", state: "California", color: "#0f766e", initials: "TI", createdBy: "George Harrison", sport: "Soccer", start: "2024-03-04", end: "2024-04-20", revenue: 1975.0 },
    { name: "Wildcats Holiday Pop-Up", city: "Carlsbad", state: "California", color: "#9a3412", initials: "WC", createdBy: "Marcy Feldman", sport: "Basketball", start: "2023-11-15", end: "2023-12-24", revenue: 6310.75 },
  ];
  return base.map((b, i) => ({
    id: "archived-" + i,
    ownership: "mine",
    createdByName: b.createdBy,
    storeTitle: b.name,
    teamName: b.name,
    storeType: "single",
    teamColors: [b.color, "#0e0e10", "#ffffff"],
    teamLogo: null,
    sport: b.sport,
    contactPref: "Email & Phone",
    email: "coach@example.com",
    phone: "555-123-4567",
    storeOpenMode: "set-window",
    storeOpenStart: b.start,
    storeOpenEnd: b.end,
    shipFirstName: "Bismo",
    shipLastName: "Funyuns",
    shipName: "Bismo Funyuns",
    shipStreet: "123 Sports Way",
    shipCity: b.city,
    shipState: b.state,
    shipZip: "92009",
    shipCountry: "United States",
    shipOption: "Ship to Coach",
    distributionModel: "coach",
    saveToAddressBook: true,
    collectTax: true,
    taxRate: "7.75",
    revenue: b.revenue,
    seeded: true,
    live: false,
    status: "archived",
    archived: true,
    archivedOn: ["2024-11-02", "2024-05-01", "2024-01-10"][i],
    products: [],
  }));
}

export function makeSampleLeagues() {
  return []; // Leagues management is out of MVP scope — tab + create/group flows hidden
  // The sample league below is unreachable in the original too — carried for fidelity.
  return [{
    id: "league-socal",
    name: "SoCal Youth Football League",
    location: "Perrisville, CA",
    avatarColor: "#1d3a8a",
    storeIds: ["seed-0", "seed-1", "seed-2"],
    groups: [
      { id: "grp-8u", name: "8U Division", storeIds: ["seed-0"] },
      { id: "grp-12u", name: "12U Division", storeIds: ["seed-1"] }
    ],
    members: [
      { id: "m-owner", name: "Matt Passmore", email: "matt@prolook.com", role: "Owner", color: "#1f9d55" }
    ]
  }];
}
