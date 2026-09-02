// Vue conversion of the app-root config (storefront asset 15, sf-app.jsx).
// Store configuration (viewer role · ordering window · emphasis · settings).
export const STORE_CONFIG = {
  "viewer": "parent",
  "windowState": "open",
  "emphasis": "spotlight",
  "approvalRequired": false,
  "bypassPassword": false
};

// screen classification
export const SCROLLER = new Set(["invite", "create", "signin", "success", "confirm", "home", "collection"]);
export const APP_CHROME = new Set(["home", "collection", "cart", "checkout", "account", "orders", "orderDetail"]);

export const DESKTOP_MIN_WIDTH = 1024;
