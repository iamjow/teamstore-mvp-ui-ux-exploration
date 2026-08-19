<template>
  <div class="wx-cust-sport-picker-step-1">
    <div class="wx-cust-sport-picker-step-2">
      <div class="wx-cust-sport-picker-step-3">
        <GenderTabs :gender="gender" :on-change="(v) => (gender = v)" />
      </div>
      <div class="wx-cust-sport-picker-step-4">
        <SportCard v-for="it in items" :key="gender + '-' + it.id" :item="it" :on-pick="() => onPick({ ...it, gender })" />
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of CustSportPickerStep (workspace asset 23) — step 0 of the
// Customize-New-Product workflow.
import { MEN_CATEGORIES, WOMEN_CATEGORIES, WOMEN_ONLY } from "./catalogs.js";
import GenderTabs from "./GenderTabs.vue";
import SportCard from "./SportCard.vue";

export default {
  name: "WxCustSportPickerStep",
  components: { GenderTabs, SportCard },
  props: { storeSport: {}, onPick: Function },
  data() {
    return { gender: WOMEN_ONLY.includes(this.storeSport) ? "women" : "men" };
  },
  computed: {
    items() {
      return this.gender === "women" ? WOMEN_CATEGORIES : MEN_CATEGORIES;
    },
  },
};
</script>
