// Product photo pool + deterministic picker + default pricing (originally
// defined in workspace asset 20; converted early because the create-store
// wizard and template workspace share them).
export const PRODUCT_PHOTOS = [
  "assets/products/jersey-grizzlies.png",
  "assets/products/jersey-lancers.png",
  "assets/products/jersey-padres.png",
  "assets/products/jersey-warriors.png",
  "assets/products/jersey-asteroid.png",
  "assets/products/pants-navy.png",
  "assets/products/pants-orange.png",
  "assets/products/shorts-green.png",
  "assets/products/shorts-navy.png",
];

export function photoForKey(key) {
  const s = String(key || "");
  let h = 0;
  for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) >>> 0;
  return PRODUCT_PHOTOS[h % PRODUCT_PHOTOS.length];
}

export function defaultPricing() {
  return {
    youth: { base: "43.13", dealerUnit: "$", dealer: "10.00", teamUnit: "$", team: "5.00", fundUnit: "$", fund: "0.00", retail: "58.13" },
    adult: { base: "50.41", dealerUnit: "$", dealer: "10.00", teamUnit: "$", team: "5.00", fundUnit: "$", fund: "0.00", retail: "65.41" },
  };
}
