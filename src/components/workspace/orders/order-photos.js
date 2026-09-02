// Real uniform photos, grouped by garment type, mapped deterministically so a
// given product always shows the same thumbnail (workspace asset 22).
export const ORDER_JERSEY_PHOTOS = [
"assets/products/jersey-grizzlies.png",
"assets/products/jersey-lancers.png",
"assets/products/jersey-padres.png",
"assets/products/jersey-warriors.png",
"assets/products/jersey-asteroid.png"];

export const ORDER_PANTS_PHOTOS = ["assets/products/pants-navy.png", "assets/products/pants-orange.png"];
export const ORDER_SHORTS_PHOTOS = ["assets/products/shorts-green.png", "assets/products/shorts-navy.png"];

export function orderPhotoFor(product) {
  const kind = product?.kind;
  const title = (product?.title || "").toLowerCase();
  let pool;
  if (kind === "shorts") {
    pool = title.includes("pant") ? ORDER_PANTS_PHOTOS : ORDER_SHORTS_PHOTOS;
  } else {
    // jersey, backpack, and anything else fall back to the jersey set
    pool = ORDER_JERSEY_PHOTOS;
  }
  const key = String(product?.title || product?.thumbLabel || "uniform");
  let h = 0;
  for (let i = 0; i < key.length; i++) h = h * 31 + key.charCodeAt(i) >>> 0;
  return pool[h % pool.length];
}
