<template>
  <slot />
</template>

<script>
// Vue conversion of SFStoreProvider (storefront asset 5, sf-store.jsx) — app
// store: navigation stack, cart, checkout & UI state. React context becomes
// provide/inject: the provider's reactive component instance is provided as
// "sfStore", exposing the same value shape (props + state + methods with the
// original call signatures). App owns the tweak-driven props (viewer,
// windowState, emphasis, mode) and passes them in; everything else lives here.
import { ADDRESSES, ORDERS } from "./sf-data.js";

export default {
  name: "SFStoreProvider",
  props: { viewer: {}, windowState: {}, emphasis: {}, bypassPassword: {}, approvalRequired: {}, mode: {} },
  provide() {
    return { sfStore: this };
  },
  data() {
    return {
      route: { screen: "invite", params: {} },
      history: [],
      cart: [],
      cartModal: null, // { items:[...] } after add-to-cart
      menuOpen: false,
      filterOpen: false,
      toastMsg: null,
      checkoutStep: 1,
      selAddress: "a1",
      selCard: "c1",
      lastOrder: null,
      orders: ORDERS.map((o) => ({ ...o })),
      // Risk-tiered gate (Epic D): identity captured at checkout when the cart
      // holds team gear. Guest email covers fan-only carts (magic-link comms).
      teamAccess: null, // {code, player, email, phone, optIn}
      guestEmail: "",
    };
  },
  computed: {
    cartCount() { return this.cart.reduce((n, i) => n + i.qty, 0); },
    cartTotals() {
      let subtotal = 0, contributions = 0;
      this.cart.forEach((i) => {
        const line = i.price * i.qty;
        if (i.covered) contributions += (i.msrp || i.retailRef || 0) * i.qty;
        else subtotal += line;
      });
      const shipping = 0;
      const tax = +(subtotal * 0.0775).toFixed(2);
      return { subtotal: +subtotal.toFixed(2), contributions: +contributions.toFixed(2), shipping, tax, total: +(subtotal + tax + shipping).toFixed(2) };
    },
  },
  methods: {
    go(screen, params = {}) {
      this.history = [...this.history, this.route];
      this.route = { screen, params };
      this.menuOpen = false;
      if (typeof window !== "undefined") {
        const c = document.querySelector(".sf-scroll-" + this.mode);
        if (c) c.scrollTop = 0;
      }
    },
    back() {
      if (!this.history.length) return;
      const prev = this.history[this.history.length - 1];
      this.route = prev;
      this.history = this.history.slice(0, -1);
    },
    resetTo(screen) { this.route = { screen, params: {} }; this.history = []; this.menuOpen = false; },
    toast(msg) {
      this.toastMsg = msg;
      setTimeout(() => (this.toastMsg = null), 2400);
    },
    addToCart(items, bundleLabel) {
      this.cart = [...this.cart, ...items];
      this.cartModal = { items, bundleLabel };
    },
    removeFromCart(uid) { this.cart = this.cart.filter((i) => i.uid !== uid); },
    setQty(uid, q) { this.cart = this.cart.map((i) => i.uid === uid ? { ...i, qty: Math.max(1, q) } : i); },
    setCartModal(v) { this.cartModal = v; },
    setMenuOpen(v) { this.menuOpen = v; },
    setFilterOpen(v) { this.filterOpen = v; },
    setCheckoutStep(v) { this.checkoutStep = v; },
    setSelAddress(v) { this.selAddress = v; },
    setSelCard(v) { this.selCard = v; },
    setTeamAccess(v) { this.teamAccess = v; },
    setGuestEmail(v) { this.guestEmail = v; },
    placeOrder() {
      const num = String(6600 + Math.floor(Math.random() * 300));
      const cart = this.cart;
      const teamItems = cart.filter((i) => i.badge === "required" || i.badge === "supplied");
      const pendingApproval = !!this.approvalRequired && cart.some((i) => i.badge === "supplied");
      const email = (this.teamAccess && this.teamAccess.email) || this.guestEmail || "";
      const order = {
        id: num, num, date: "Jul 28, 2026", status: pendingApproval ? "approval" : "processing",
        pendingApproval, email, guest: true,
        teamCode: this.teamAccess ? this.teamAccess.code : null, orderFor: this.teamAccess ? this.teamAccess.player : null,
        total: this.cartTotals.total, cancelRequested: false,
        items: cart.map((i) => ({ pid: i.pid, name: i.name, name2: i.personalization && i.personalization.name ? (i.personalization.name + (i.personalization.number ? " · #" + i.personalization.number : "")) : null, badge: i.badge, size: i.size, qty: i.qty, price: i.price, covered: i.covered, img: i.img, tone: i.tone })),
        ship: ADDRESSES.find((a) => a.id === this.selAddress),
        timeline: [
          { k: pendingApproval ? "Sent for team approval" : "Order placed", d: "Jul 28, 2026", done: true, active: true },
          { k: "Order confirmed", d: "Pending", done: false },
          { k: "Artwork production", d: "Pending", done: false },
          { k: "Factory production", d: "Pending", done: false },
          { k: "Shipped", d: "Pending", done: false },
          { k: "Delivered", d: "Pending", done: false },
        ],
      };
      // Consent-gated capture → the workspace bank zone (Epic C). Team-gear items
      // only, and only when the buyer opted in at the gate. Fan gear never captures;
      // declining still fulfills the order — it just creates no roster capture.
      if (this.teamAccess && this.teamAccess.optIn && teamItems.length) {
        try {
          const key = "prolook_bank_captures_v1";
          const prev = JSON.parse(localStorage.getItem(key) || "[]");
          const a = ADDRESSES.find((x) => x.id === this.selAddress);
          prev.push({
            id: "cap-" + Date.now(), player: this.teamAccess.player, email: this.teamAccess.email, phone: this.teamAccess.phone,
            code: this.teamAccess.code, order: num, date: "Jul 28, 2026",
            address: a ? `${a.line1}, ${a.city}, ${a.state} ${a.zip}` : "",
            items: teamItems.map((i) => ({ item: i.name, tier: i.badge === "supplied" ? "team-supplied" : "team-required", size: i.size, jersey: (i.personalization && i.personalization.number) || "", nameOnJersey: (i.personalization && i.personalization.name) || "" })),
          });
          localStorage.setItem(key, JSON.stringify(prev));
        } catch (e) {}
      }
      this.lastOrder = order;
      this.orders = [order, ...this.orders];
      this.cart = [];
      this.checkoutStep = 1;
      this.teamAccess = null;
      this.route = { screen: "confirm", params: {} };
      this.history = [];
    },
    requestCancel(orderId) {
      this.orders = this.orders.map((o) => o.id === orderId ? { ...o, status: "cancel", cancelRequested: true } : o);
    },
  },
};
</script>
