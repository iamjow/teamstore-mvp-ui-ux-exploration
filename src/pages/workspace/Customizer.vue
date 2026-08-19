<template>
  <div class="wx-customizer-1">
    <div class="wx-customizer-2">
      <button @click="onClose" class="wx-customizer-3">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        Back to store
      </button>
    </div>

    <div class="wx-customizer-4">
      <GenderTabs :gender="gender" :on-change="(v) => (gender = v)" />

      <div class="wx-customizer-5">
        <SportCard v-for="it in items" :key="gender + '-' + it.id" :item="it" :on-pick="handlePick" />
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of Customizer (workspace asset 23) — the full-page sport /
// category picker screen.
import { MEN_CATEGORIES, WOMEN_CATEGORIES, WOMEN_ONLY } from "../../components/workspace/customizer/catalogs.js";
import GenderTabs from "../../components/workspace/customizer/GenderTabs.vue";
import SportCard from "../../components/workspace/customizer/SportCard.vue";

export default {
  name: "WxCustomizer",
  components: { GenderTabs, SportCard },
  props: { storeSport: {}, onPick: Function, onClose: Function },
  data() {
    return { gender: WOMEN_ONLY.includes(this.storeSport) ? "women" : "men" };
  },
  computed: {
    items() {
      return this.gender === "women" ? WOMEN_CATEGORIES : MEN_CATEGORIES;
    },
  },
  methods: {
    handlePick(item) {
      this.onPick({ ...item, gender: this.gender });
    },
  },
};
</script>
