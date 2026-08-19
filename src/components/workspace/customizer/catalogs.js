// Customizer 3.0 catalogs (workspace asset 23; converted with phase 6 because
// the wizard's Customize-New-Product modal renders these steps).
export const CARD_DIR = "assets/sport-cards/";

// Men's catalog (order matches the reference design).
export const MEN_CATEGORIES = [
  { id: "accessories", label: "Accessories", sport: "Accessories", img: "accessories.svg" },
  { id: "apparel", label: "Apparel", sport: "Apparel", img: "apparel-m.svg" },
  { id: "basketball", label: "Basketball", sport: "Basketball", img: "basketball-m.svg" },
  { id: "baseball", label: "Baseball", sport: "Baseball", img: "baseball-m.svg" },
  { id: "cheer", label: "Cheer", sport: "Cheer", img: "cheer-m.svg" },
  { id: "football", label: "Football", sport: "Football", img: "football-m.svg" },
  { id: "lacrosse", label: "Lacrosse", sport: "Lacrosse", img: "lacrosse-m.svg" },
  { id: "soccer", label: "Soccer", sport: "Soccer", img: "soccer-m.svg" },
  { id: "tennis", label: "Tennis", sport: "Tennis", img: "tennis-m.svg" },
  { id: "track-field", label: "Track & Field", sport: "Track & Field", img: "trackfield-m.svg" },
  { id: "volleyball", label: "Volleyball", sport: "Volleyball", img: "volleyball-m.svg" },
  { id: "wrestling", label: "Wrestling", sport: "Wrestling", img: "wrestling-m.svg" },
];

// Women's catalog (order matches the reference design).
export const WOMEN_CATEGORIES = [
  { id: "accessories", label: "Accessories", sport: "Accessories", img: "accessories.svg" },
  { id: "apparel", label: "Apparel", sport: "Apparel", img: "apparel-w.svg" },
  { id: "fastpitch", label: "Fastpitch", sport: "Softball", img: "fastpitch-w.svg" },
  { id: "basketball", label: "Basketball", sport: "Basketball", img: "basketball-w.svg" },
  { id: "cheer", label: "Cheer", sport: "Cheer", img: "cheer-w.svg" },
  { id: "field-hockey", label: "Field Hockey", sport: "Field Hockey", img: "field-hockey-w.svg" },
  { id: "soccer", label: "Soccer", sport: "Soccer", img: "soccer-w.svg" },
  { id: "tennis", label: "Tennis", sport: "Tennis", img: "tennis-w.svg" },
  { id: "track-field", label: "Track & Field", sport: "Track & Field", img: "trackfield-w.svg" },
  { id: "volleyball", label: "Volleyball", sport: "Volleyball", img: "volleyball-w.svg" },
  { id: "wrestling", label: "Wrestling", sport: "Wrestling", img: "wrestling-w.svg" },
];

// Sports that only exist in the women's catalog — used to pick a sensible
// default tab when the store's sport implies a gender.
export const WOMEN_ONLY = ["Softball", "Field Hockey"];

// Step 1 – Product picker catalog for the selected sport.
export const CUST_BASKETBALL_PRODUCTS = [
  { id: "bb-hoyas", name: "Hoyas", photo: "assets/products/jersey-grizzlies.png" },
  { id: "bb-huskies", name: "Huskies", photo: "assets/products/jersey-warriors.png" },
  { id: "bb-wolves", name: "Wolves", photo: "assets/products/jersey-asteroid.png" },
  { id: "bb-gold", name: "Gold State", photo: "assets/products/jersey-padres.png" },
  { id: "bb-lancers", name: "Lancers", photo: "assets/products/jersey-lancers.png" },
  { id: "bb-grizzly", name: "Grizzlies", photo: "assets/products/jersey-grizzlies.png" },
  { id: "bb-warriors", name: "Warriors", photo: "assets/products/jersey-warriors.png" },
  { id: "bb-memphis", name: "Memphis", photo: "assets/products/jersey-asteroid.png" },
];
