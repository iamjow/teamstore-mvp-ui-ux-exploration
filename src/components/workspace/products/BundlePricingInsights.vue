<template>
  <div class="wx-shell-1">
    <div class="wx-shell-2">
      <span class="wx-shell-3">
        Bundle Pricing Information
      </span>
      <span class="wx-frequently-visited-shelf-5">Updates as members, profit and options change</span>
    </div>
    <div v-if="!my || !ma" class="wx-group-store-select-row-4">Add products to see the bundle’s pricing breakdown.</div>
    <template v-else>
      <div :style="{ ...grid, fontSize: '10px', fontWeight: 800, letterSpacing: '.08em', color: '#9a9aa1', paddingBottom: '8px', borderBottom: '1px solid #ececf0' }">
        <div></div><div class="wx-league-settings-20">YOUTH</div><div class="wx-league-settings-20">ADULT</div>
      </div>
      <div v-for="(r, i) in rows" :key="r.label" :style="{ ...grid, padding: '9px 0', borderTop: i > 0 ? '1px solid #f1f1f3' : '0' }">
        <div class="wx-store-select-row-3">
          <span :style="{ fontSize: '12.5px', fontWeight: r.strong ? 700 : 500, color: r.strong ? '#0e0e10' : '#6b6b72' }">{{ r.label }}</span>
          <span v-if="r.hint" class="wx-bundle-pricing-insights-1">{{ r.hint }}</span>
        </div>
        <div v-for="(v, k) in [r.y, r.a]" :key="k" :style="{ fontSize: r.strong ? '13.5px' : '12.5px', fontWeight: r.strong || r.free ? 700 : 500, color: r.free || v === 'Covered' ? '#1f8a55' : r.strong ? '#0e0e10' : '#3f3f46' }" class="wx-league-settings-20">{{ v }}</div>
      </div>
      <div v-if="choice && !supplied" class="wx-bundle-pricing-insights-2">
        Catalog card reads “from {{ bmoney(Math.min(my.customer.lo, ma.customer.lo)) }}” — the lowest-priced option.
      </div>
    </template>
  </div>
</template>

<script>
// Vue conversion of BundlePricingInsights (workspace asset 21) — read-only,
// recalculates live. The inline `shell()` render helper is expanded around
// both branches.
import { bundleSizeMath, brange, bmoney } from "./bundle-shared.js";

export default {
  name: "WxBundlePricingInsights",
  props: { items: {}, pricings: {}, profit: {}, bundleType: {}, supplied: {}, freeShipping: {}, fundOn: {} },
  data() {
    return { grid: { display: "grid", gridTemplateColumns: "minmax(150px,1.4fr) 1fr 1fr", gap: "12px", alignItems: "baseline" } };
  },
  computed: {
    my() { return bundleSizeMath(this.items, this.pricings, this.profit, "youth", this.bundleType, this.fundOn); },
    ma() { return bundleSizeMath(this.items, this.pricings, this.profit, "adult", this.bundleType, this.fundOn); },
    choice() { return this.bundleType === "choice"; },
    rows() {
      const { my, ma, supplied, choice } = this;
      const anyFund = this.fundOn && (my.fund.hi > 0 || ma.fund.hi > 0);
      return [
        { label: "Store price", hint: "Members’ base cost", y: brange(my.base), a: brange(ma.base) },
        { label: "Dealer profit", y: brange(my.dealer), a: brange(ma.dealer) },
        { label: "Team profit", y: brange(my.team), a: brange(ma.team) },
        anyFund && { label: "Fundraising", y: brange(my.fund), a: brange(ma.fund) },
        {
          label: "Customer price",
          hint: supplied ? "Paid by the team" : choice ? "Per option" : "One combined price",
          y: supplied ? "Covered" : brange(my.customer),
          a: supplied ? "Covered" : brange(ma.customer),
          strong: true,
        },
        this.freeShipping && { label: "Est. shipping", y: "Free", a: "Free", free: true },
      ].filter(Boolean);
    },
  },
  methods: { bmoney },
};
</script>
