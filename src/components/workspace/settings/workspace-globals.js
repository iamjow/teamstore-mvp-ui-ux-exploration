// ── 3.3 Product categories & subcategories (workspace defaults) ──
// Module-level seeding of the cross-mount window bridge, matching the React
// asset-28 module scope. Imported by CategoriesSection (its direct consumer);
// the phase-13 app entry also imports it so category dropdowns
// (ConfigureProduct / EditProductDrawer / ProductsTab) see it at startup.
if (typeof window !== "undefined") {
  window.__prodCats = window.__prodCats || [
    { id: "team-gear", name: "Team Gear", subs: ["Uniforms", "Practice Gear"] },
    { id: "fan-gear", name: "Fan Gear", subs: ["Apparel", "Accessories"] },
  ];
}
