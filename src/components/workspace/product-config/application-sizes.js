// Default application-size rows (originally defined in workspace asset 20;
// converted early because the wizard's Step3Products seeds new items with it).
export function defaultApplicationSizes() {
  return [
    {
      id: "front-number", type: "FRONT NUMBER", placement: "FRONT",
      iconKind: "hash",
      details: { TEXT: "15", ACCENT: "TWO COLOR", FONT: "HAWKS", PATTERN: "NONE", LAYOUT: "NONE" },
      colors: ["#0e0e10", "#0e0e10"],
      adultSize: "AS SHOWN", youthSize: "AS SHOWN",
      notes: "",
    },
    {
      id: "team-name", type: "TEAM NAME", placement: "FRONT",
      iconKind: "text",
      details: { TEXT: "HOYAS", ACCENT: "TWO COLOR", FONT: "HAWKS", PATTERN: "NONE", LAYOUT: "STRAIGHT" },
      colors: ["#0e0e10", "#0e0e10"],
      adultSize: "AS SHOWN", youthSize: "AS SHOWN",
      notes: "",
    },
    {
      id: "back-number", type: "BACK NUMBER", placement: "BACK",
      iconKind: "hash",
      details: { TEXT: "15", ACCENT: "TWO COLOR", FONT: "HAWKS", PATTERN: "NONE", LAYOUT: "NONE" },
      colors: ["#0e0e10", "#0e0e10"],
      adultSize: "AS SHOWN", youthSize: "AS SHOWN",
      notes: "",
    }];
}
