<template>
  <div v-if="S.cart.length === 0" class="sf-fade sfx-cart-1">
    <div class="sf-display sfx-checkout-1">Nothing to check out</div>
    <p class="sfx-checkout-2">Your cart is empty.</p>
    <SFButton :on-click="() => S.go('collection', { category: null })">Shop the Store</SFButton>
  </div>
  <div v-else class="sf-fade sfx-product-detail-10">
    <div v-if="!desktop" class="sfx-cart-8"><h1 class="sf-display sfx-cart-9">Checkout</h1></div>
    <div class="sfx-product-detail-11">
      <div v-if="desktop" class="sfx-checkout-34">
        <div>
          <SFCheckoutLeftCol :steps="steps" :step="step" :step-name="stepName" :step-title="stepTitle" :step-of="stepOf" :gate="gate" :set-gate="setGate" :gate-tried="gateTried" :code-ok="codeOk" :email-ok="emailOk" :has-team="hasTeam" :has-supplied="hasSupplied" :addr="addr" :card="card" :desktop="desktop" :add-new="addNew" :set-add-new="(v) => (addNew = v)" :add-card="addCard" :set-add-card="(v) => (addCard = v)" />
          <div class="sfx-checkout-35"><SFButton size="lg" :on-click="onCta">{{ ctaLabel }} <IconArrowRight :size="18" /></SFButton><SFButton v-if="step > 1" variant="ghost" size="lg" :on-click="() => S.setCheckoutStep(step - 1)" :style="{ marginLeft: '12px' }">Back</SFButton></div>
        </div>
        <div class="sfx-cart-13">
          <SFOrderSummary :totals="S.cartTotals" />
        </div>
      </div>
      <div v-else class="sfx-checkout-36">
        <SFCheckoutLeftCol :steps="steps" :step="step" :step-name="stepName" :step-title="stepTitle" :step-of="stepOf" :gate="gate" :set-gate="setGate" :gate-tried="gateTried" :code-ok="codeOk" :email-ok="emailOk" :has-team="hasTeam" :has-supplied="hasSupplied" :addr="addr" :card="card" :desktop="desktop" :add-new="addNew" :set-add-new="(v) => (addNew = v)" :add-card="addCard" :set-add-card="(v) => (addCard = v)" />
        <div class="sfx-checkout-37">
          <SFOrderSummary :totals="S.cartTotals" />
        </div>
      </div>
    </div>
    <SFAddBar v-if="!desktop">
      <SFButton full size="lg" :on-click="onCta">{{ ctaLabel }}{{ step === steps.length ? ` · $${S.cartTotals.total.toFixed(2)}` : "" }} <IconArrowRight v-if="step !== steps.length" :size="18" /></SFButton>
    </SFAddBar>
  </div>
</template>

<script>
// Vue conversion of SFCheckout (storefront asset 13) — multi-step checkout
// (Shipping → Payment → Review). Risk-tiered gate (Epic D): a cart holding
// team gear inserts a "Team Access" step at the front; fan-gear-only carts
// skip it entirely. The React `leftCol` element var renders through
// SFCheckoutLeftCol in both layout branches, with all state owned here.
import { ADDRESSES, CARDS } from "./sf-data.js";
import { IconArrowRight } from "./sf-icons.js";
import SFCheckoutLeftCol from "./SFCheckoutLeftCol.vue";
import SFOrderSummary from "./SFOrderSummary.vue";
import SFAddBar from "./SFAddBar.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFCheckout",
  components: { IconArrowRight, SFCheckoutLeftCol, SFOrderSummary, SFAddBar, SFButton },
  inject: { S: "sfStore" },
  data() {
    const ta = this.S.teamAccess;
    return {
      addNew: false,
      addCard: false,
      gate: { code: (ta && ta.code) || "", player: (ta && ta.player) || "", email: (ta && ta.email) || "", phone: (ta && ta.phone) || "", optIn: !!(ta && ta.optIn) },
      gateTried: false,
    };
  },
  computed: {
    desktop() { return this.S.mode === "desktop"; },
    hasTeam() { return this.S.cart.some((i) => i.badge === "required" || i.badge === "supplied"); },
    hasSupplied() { return this.S.cart.some((i) => i.badge === "supplied"); },
    steps() { return this.hasTeam ? ["Team Access", "Shipping", "Payment", "Review"] : ["Shipping", "Payment", "Review"]; },
    step() { return this.S.checkoutStep; },
    stepName() { return this.steps[Math.min(this.step, this.steps.length) - 1]; },
    codeOk() { return /^[A-Z]{2}[0-9]{2}[A-Z]$/.test(this.gate.code.trim().toUpperCase()); },
    emailOk() { return /.+@.+\..+/.test(this.gate.email); },
    gateOk() { return this.codeOk && this.gate.player.trim().length > 1 && this.emailOk; },
    addr() { return ADDRESSES.find((a) => a.id === this.S.selAddress); },
    card() { return CARDS.find((c) => c.id === this.S.selCard); },
    stepTitle() { return this.stepName === "Team Access" ? "Team Access & Player Info" : this.stepName === "Shipping" ? "Shipping Details" : this.stepName === "Payment" ? "Payment Method" : "Review & Place Order"; },
    ctaLabel() { return this.step === this.steps.length ? "Place Order" : "Continue to " + this.steps[this.step]; },
  },
  methods: {
    stepOf(name) { return this.steps.indexOf(name) + 1; },
    setGate(k, v) { this.gate = { ...this.gate, [k]: v }; },
    onCta() {
      if (this.stepName === "Team Access") {
        this.gateTried = true;
        if (!this.gateOk) return;
        this.S.setTeamAccess({ code: this.gate.code.trim().toUpperCase(), player: this.gate.player.trim(), email: this.gate.email.trim(), phone: this.gate.phone.trim(), optIn: this.gate.optIn });
        if (!this.S.guestEmail) this.S.setGuestEmail(this.gate.email.trim());
        this.S.setCheckoutStep(this.step + 1);
      } else if (this.step >= this.steps.length) this.S.placeOrder();
      else this.S.setCheckoutStep(this.step + 1);
    },
  },
};
</script>
