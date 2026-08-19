<template>
  <div>
    <StepHeader num="3" :accent="accent" title="Review &amp; Deploy"
      desc="Confirm every setting — campaign URL, taxes, logistics, and projected yield — before deploying the store." />

    <div class="wx-step6-review-1">
      <WizardPanel label="Review Your Setup" :style="{ marginBottom: 0 }">
        <SummaryRowWiz label="Domain Web Slug" mono :accent="accent"
          :value="`prolookstores.com/${data.storeSlug || '—'}`" />
        <SummaryRowWiz label="Connected Team" :value="(WIZARD_TEAMS.find((t) => t.value === data.connectedTeam) || {}).label || '—'" />
        <SummaryRowWiz label="Sports" :value="(data.sports && data.sports.length) ? data.sports.join(', ') : '—'" />
        <SummaryRowWiz label="Campaign Type" :value="FORMAT_LABELS[data.distributionFormat] || '—'" />
        <SummaryRowWiz label="Point of Contact" :value="contactSummary(data)" />
        <SummaryRowWiz label="Compliance Sales Tax Code" :value="taxValue" :accent="!data.collectTax ? '#1f7a44' : undefined" />
        <SummaryRowWiz label="Curated SKUs" :value="`${(data.curatedProducts || []).length} Product${(data.curatedProducts || []).length === 1 ? '' : 's'} Curated`" />
        <SummaryRowWiz label="Logistics Shipping Rule" :value="SHIP_LABELS[data.distributionModel] || '—'" last />
      </WizardPanel>

      <ReviewProducts :products="data.curatedProducts || []" :accent="accent" />
    </div>

    <p class="wx-step6-review-2">
      On initialization, products index into centralized factory inventory and launch configurations propagate online immediately.
    </p>
  </div>
</template>

<script>
// Vue conversion of Step6Review (workspace asset 15). The unused estimated
// yield computation is carried over from the original (yieldAmt was computed
// but not rendered).
import { WIZARD_TEAMS, FORMAT_LABELS, SHIP_LABELS, contactSummary, estimateYield } from "./wizard-shared.js";
import StepHeader from "./StepHeader.vue";
import WizardPanel from "./WizardPanel.vue";
import SummaryRowWiz from "./SummaryRowWiz.vue";
import ReviewProducts from "./ReviewProducts.vue";

export default {
  name: "WxStep6Review",
  components: { StepHeader, WizardPanel, SummaryRowWiz, ReviewProducts },
  props: { data: Object, accent: {}, athletes: { default: 30 } },
  data() {
    return { WIZARD_TEAMS, FORMAT_LABELS, SHIP_LABELS };
  },
  computed: {
    yieldAmt() {
      return estimateYield(this.data, this.athletes);
    },
    taxValue() {
      return this.data.collectTax
        ? `Collecting${this.data.taxState ? ` — ${this.data.taxState}` : ""} @ ${this.data.taxRate || "0"}%`
        : "Tax Exempt";
    },
  },
  methods: { contactSummary },
};
</script>
