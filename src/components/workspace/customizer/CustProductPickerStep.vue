<template>
  <div class="wx-cust-product-picker-step-1">
    <!-- Toolbar -->
    <div class="wx-cust-product-picker-step-2">
      <div class="wx-general-info-37">
        <div>
          <h2 class="wx-cust-product-picker-step-3">{{ sportLabel }}</h2>
          <div class="wx-cust-product-picker-step-4">{{ genderLabel }}</div>
        </div>
        <div class="wx-color-picker-popup-5">
          <button class="wx-cust-product-picker-step-5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M2 12h2m16 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            Customize Your Look
          </button>
          <button class="wx-cust-product-picker-step-5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="12" y1="18" x2="20" y2="18"/></svg>
            Show Filters
          </button>
          <button class="wx-cust-product-picker-step-5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4"/></svg>
            Sort By: Default
          </button>
          <div class="wx-store-switcher-1">
            <input :value="search" @input="search = $event.target.value"
              :placeholder="'Search ' + sportLabel"
              class="wx-cust-product-picker-step-6">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9a9aa1" stroke-width="2" stroke-linecap="round" class="wx-text-field-3"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Product list -->
    <div class="wx-cust-product-picker-step-7">
      <!-- Group header -->
      <div class="wx-choice-card-2">
        <div>
          <div class="wx-option-row-3">
            <span class="wx-section-head-2">SFN Lite Round Neck Jerseys</span>
            <span class="wx-cust-product-picker-step-8">PRO SIZING</span>
          </div>
          <div class="wx-cross-store-pending-20">
            SFN Lite &nbsp;·&nbsp; {{ genderLabel }} &nbsp;·&nbsp; QXSFNLJ &nbsp;·&nbsp;
            <span class="wx-cust-product-picker-step-9">Size Guide</span>
          </div>
        </div>
        <div class="wx-overview-dashboard-75">
          <div class="wx-loading-overlay-2">
            <span class="wx-cust-product-picker-step-10">Sublimation</span>
            <span class="wx-cust-product-picker-step-11">QXX</span>
            <span class="wx-cust-product-picker-step-12">Estimated ship date 3/25/2026</span>
          </div>
          <div class="wx-edit-product-modal-25">
            <span class="wx-cust-product-picker-step-13">MSRP Pricing:</span>
            <span>  Adult </span><strong>$89.45</strong>
            <span>  Youth </span><strong>$89.45</strong>
          </div>
          <div class="wx-cust-product-picker-step-14">Team pricing available</div>
        </div>
      </div>

      <!-- Grid -->
      <div class="wx-cust-product-picker-step-15">
        <button v-for="p in products" :key="p.id" @click="onPick(p)"
          class="wx-cust-product-picker-step-16"
          @mouseenter="(e) => { e.currentTarget.style.boxShadow = '0 4px 16px rgba(20,20,30,.10)'; e.currentTarget.style.borderColor = '#c7c7cd'; }"
          @mouseleave="(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#ececf0'; }">
          <div class="wx-cust-product-picker-step-17">
            <img :src="p.photo" :alt="p.name" class="wx-cust-product-picker-step-18">
          </div>
          <div class="wx-edit-product-modal-23">{{ p.name }}</div>
        </button>
      </div>
    </div>

    <!-- Footer back -->
    <div class="wx-cust-product-picker-step-19">
      <button @click="onBack" class="wx-cust-product-picker-step-20">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        Back to Sport Picker
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of CustProductPickerStep (workspace asset 23) — step 1 of
// the Customize-New-Product workflow.
import { CUST_BASKETBALL_PRODUCTS } from "./catalogs.js";

export default {
  name: "WxCustProductPickerStep",
  props: { sport: {}, onBack: Function, onPick: Function },
  data() {
    return { search: "" };
  },
  computed: {
    sportLabel() {
      return this.sport ? this.sport.label : "Basketball";
    },
    genderLabel() {
      return this.sport && this.sport.gender === "women" ? "Women and Girls" : "Men and Boys";
    },
    products() {
      return CUST_BASKETBALL_PRODUCTS.filter((p) => p.name.toLowerCase().includes(this.search.toLowerCase()));
    },
  },
};
</script>
