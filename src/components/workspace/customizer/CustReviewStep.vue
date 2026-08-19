<template>
  <div class="wx-cust-product-picker-step-1">
    <div class="wx-cust-builder-step-11">
      <!-- Left: product card -->
      <div class="wx-cust-review-step-1">
        <div class="wx-team-assign-prompt-6">
          <div class="wx-cust-review-step-2">
            <img :src="photo" :alt="product ? product.name : 'Product'" class="wx-cust-builder-step-25">
          </div>
          <div class="wx-cust-review-step-3">
            <div class="wx-cust-review-step-4">{{ product ? product.name.toUpperCase() : "CUSTOM" }}</div>
            <!-- the literal backslash-escape text below is intentional: the
                 original JSX text did not process it, so it rendered literally -->
            <div class="wx-roster-group-modal-14">{{ sport ? sport.label : "Sport" }} \u00b7 Uniform Jersey</div>
            <button @click="onBack" class="wx-cust-review-step-5">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              Customize
            </button>
          </div>
        </div>
      </div>

      <!-- Right: settings -->
      <div class="wx-create-league-modal-7">
        <!-- Product Settings -->
        <div class="wx-cust-review-step-6">
          <div class="wx-modal-config-sections-3">Product Settings</div>
          <div v-for="opt in TEAM_OPTS" :key="opt.key" class="wx-modal-config-sections-4">
            <BundleToggle :on="teamSetting === opt.key" :on-change="(v) => { if (v) teamSetting = opt.key; }" />
            <span class="wx-toggle-3">{{ opt.label }}</span>
            <InfoTooltip :title="opt.label" :body="opt.tip" />
          </div>
        </div>

        <!-- Price Settings -->
        <div class="wx-cust-review-step-6">
          <div class="wx-edit-product-modal-13">Price Settings</div>
          <div v-for="(size, si) in ['youth', 'adult']" :key="size" :style="{ paddingTop: si > 0 ? '14px' : 0, borderTop: si > 0 ? '1px solid #ececf0' : 0, marginTop: si > 0 ? '14px' : 0 }">
            <div class="wx-cust-review-step-7">
              <div>SIZE</div><div>BASE COST</div><div>DEALER PROFIT</div><div>TEAM PROFIT</div><div>RETAIL</div>
            </div>
            <div class="wx-cust-review-step-8">
              <div class="wx-bank-zone-15">{{ size.toUpperCase() }}</div>
              <div class="wx-cross-store-pending-18">${{ pricing[size].base }}</div>
              <ProfitInput :unit="pricing[size].dealerUnit" :value="pricing[size].dealer" :on-unit="(u) => updatePricing(size, 'dealerUnit', u)" :on-value="(v) => updatePricing(size, 'dealer', v)" />
              <ProfitInput :unit="pricing[size].teamUnit" :value="pricing[size].team" :on-unit="(u) => updatePricing(size, 'teamUnit', u)" :on-value="(v) => updatePricing(size, 'team', v)" />
              <div class="wx-cust-review-step-9">${{ pricing[size].retail }}</div>
            </div>
          </div>
          <div class="wx-edit-product-modal-24">
            <span class="wx-group-store-select-row-4">Retail price visible to customers</span>
            <span class="wx-step1-basics-38">
              <span class="wx-modal-config-sections-15">YOUTH </span><strong class="wx-step1-basics-46">${{ pricing.youth.retail }}</strong>
              <span class="wx-modal-config-sections-16">ADULT </span><strong class="wx-step1-basics-46">${{ pricing.adult.retail }}</strong>
            </span>
          </div>
        </div>

        <!-- Confirm Application Sizes -->
        <div class="wx-cust-review-step-10">
          <div class="wx-modal-config-sections-3">Confirm Application Sizes</div>
          <div class="wx-cust-review-step-11">
            <div>TYPE</div><div>DETAILS</div><div>COLORS</div><div>SELECT SIZES</div><div>NOTES</div>
          </div>
          <div v-for="row in sizes" :key="row.id" class="wx-cust-review-step-12">
            <div>
              <div class="wx-cust-review-step-13">{{ row.type }}</div>
              <div class="wx-confirm-sizes-modal-15">( {{ row.placement }} )</div>
            </div>
            <div class="wx-row-2">
              <div class="wx-cust-review-step-14">
                {{ row.iconKind === "hash" ? "#" : "T" }}
              </div>
              <div class="wx-confirm-sizes-modal-17">
                <div v-for="(v, k) in row.details" :key="k"><span class="wx-new-roster-modal-1">{{ k }}</span><span class="wx-team-database-modal-12"> : </span><span>{{ v }}</span></div>
              </div>
            </div>
            <div class="wx-saved-asset-card-16">
              <div v-for="(c, i) in row.colors" :key="i" :style="{ borderRadius: '4px', background: c, border: c && c.toLowerCase() === '#ffffff' ? '1px solid #d4d4d8' : 'none' }" class="wx-cust-review-step-15" />
            </div>
            <div class="wx-overview-dashboard-35">
              <SizeRow label="ADULT" :value="row.adultSize" :options="sizeOptions" :on-change="(v) => updateRow(row.id, { adultSize: v })" />
              <SizeRow label="YOUTH" :value="row.youthSize" :options="sizeOptions" :on-change="(v) => updateRow(row.id, { youthSize: v })" />
            </div>
            <div>
              <textarea placeholder="Notes Here" :value="row.notes" @input="updateRow(row.id, { notes: $event.target.value })"
                class="wx-cust-review-step-16" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="wx-edit-modal-shell-5">
      <button @click="onCancel" class="wx-edit-product-modal-34">Cancel</button>
      <button @click="handleAddToStore" class="wx-cust-review-step-17">Add to Store</button>
    </div>
  </div>
</template>

<script>
// Vue conversion of CustReviewStep (workspace asset 23) — step 3 of the
// Customize-New-Product workflow. (The literal "·" text next to the
// sport label is carried verbatim — JSX text does not process escapes, so
// the original rendered it literally too.)
import { defaultPricing } from "../product-config/product-photos.js";
import { defaultApplicationSizes } from "../product-config/application-sizes.js";
import BundleToggle from "../product-config/BundleToggle.vue";
import InfoTooltip from "../product-config/InfoTooltip.vue";
import ProfitInput from "../product-config/ProfitInput.vue";
import SizeRow from "../product-config/SizeRow.vue";

const TEAM_OPTS = [
  { key: "team-required", label: "Team Required", tip: "Mandatory gear rostered players must purchase to participate." },
  { key: "team-supplied", label: "Team Supplied", tip: "Mandatory gear already paid for collectively — players pick sizes but pay $0." },
];

export default {
  name: "WxCustReviewStep",
  components: { BundleToggle, InfoTooltip, ProfitInput, SizeRow },
  props: { sport: {}, product: {}, onBack: Function, onCancel: Function, onAddToStore: Function },
  data() {
    return {
      teamSetting: "team-required",
      pricing: defaultPricing(),
      sizes: defaultApplicationSizes(),
      sizeOptions: ["AS SHOWN", "XS", "S", "M", "L", "XL", "XXL"],
      TEAM_OPTS,
    };
  },
  computed: {
    photo() {
      return this.product ? this.product.photo : "assets/products/jersey-warriors.png";
    },
  },
  methods: {
    updatePricing(size, field, value) {
      const next = { ...this.pricing, [size]: { ...this.pricing[size], [field]: value } };
      const baseNum = parseFloat(next[size].base) || 0;
      const dealerNum = parseFloat(next[size].dealer) || 0;
      const teamNum = parseFloat(next[size].team) || 0;
      const dealerAmt = next[size].dealerUnit === "$" ? dealerNum : baseNum * dealerNum / 100;
      const teamAmt = next[size].teamUnit === "$" ? teamNum : baseNum * teamNum / 100;
      next[size].retail = (baseNum + dealerAmt + teamAmt).toFixed(2);
      this.pricing = next;
    },
    updateRow(id, patch) {
      this.sizes = this.sizes.map((r) => r.id === id ? { ...r, ...patch } : r);
    },
    handleAddToStore() {
      const ts = Date.now();
      const photoKey = this.photo.replace("assets/products/", "").replace(".png", "");
      this.onAddToStore({
        id: `wx-${this.product ? this.product.id : "custom"}-${ts}`,
        title: (this.product ? this.product.name : "Custom") + " — Custom",
        style: (this.sport ? this.sport.label : "Sport") + " · Uniform Jersey",
        photo: photoKey,
        adult: this.pricing.adult.retail,
        youth: this.pricing.youth.retail,
        teamProfit: parseFloat(this.pricing.adult.team) || 15,
        teamSetting: this.teamSetting,
        applicationSizes: this.sizes,
        pricing: this.pricing,
        sizesConfirmed: true,
      });
    },
  },
};
</script>
