<template>
  <div class="wx-my-carts-1">
    <div class="wx-tsp-feature-card-2">
      <div>
        <button @click="onClose" class="wx-my-carts-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          Back to store
        </button>
        <h1 class="wx-my-carts-3">SAVED DESIGNS</h1>
      </div>
      <div class="wx-feature-gate-7">
        <InlineDropdown label="Sort by" :value="sort" :options="['None', 'Newest', 'Oldest', 'Title (A→Z)']" :on-change="(v) => (sort = v)" />
        <InlineDropdown label="Filter by" :value="filter" :options="['All', 'Basketball', 'Baseball', 'Football', 'Soccer']" :on-change="(v) => (filter = v)" />
        <div class="wx-saved-designs-1">
          <IconSearch :size="14" :style="{ position: 'absolute', left: '12px', color: '#9a9aa1' }" />
          <input :value="search" @input="search = $event.target.value" placeholder="Keyword Search" class="wx-empty-state-9" />
        </div>
      </div>
    </div>

    <div class="wx-saved-designs-2">
      <div class="wx-saved-designs-3">DESIGN INFORMATION</div>
      <div>THUMBNAILS</div>
      <div>ACTIONS</div>
    </div>

    <DesignRow v-for="d in visible" :key="d.id" :design="d"
      :fav="!!favs[d.id]"
      :on-fav="(v) => (favs = { ...favs, [d.id]: v })"
      :on-add-to-store="() => (addModalDesign = d)" />

    <AddDesignToStoreModal
      :open="!!addModalDesign"
      :design="addModalDesign"
      :stores="stores"
      :default-store-id="activeStoreId"
      :on-close="() => (addModalDesign = null)"
      :on-confirm="(payload) => {
        addModalDesign = null;
        onAddToStore && onAddToStore(payload);
      }" />

    <Toast :message="toast" :on-done="() => (toast = null)" />
  </div>
</template>

<script>
// Vue conversion of SavedDesigns (workspace asset 25) — reached from the Add
// Product modal → "Add Saved Design". The original's `sort`/`filter` states
// drive the dropdowns but are never applied to `visible` (behavior
// preserved); `storeTeamName` is declared but unused — kept declared.
import Toast from "../../components/workspace/Toast.vue";
import { IconSearch } from "../../components/workspace/icons.js";
import InlineDropdown from "../../components/workspace/designs/InlineDropdown.vue";
import DesignRow from "../../components/workspace/designs/DesignRow.vue";
import AddDesignToStoreModal from "../../components/workspace/designs/AddDesignToStoreModal.vue";

export const SAVED_DESIGNS = [
  {
    id: "d1", title: "HOYAS WHITE", user: "Cody Scott",
    date: "March 18, 2026", time: "00:07 MST", salesRep: "—",
    sport: "Basketball", category: "Uniform Jersey",
    palette: { primary: "#e6e7e2", secondary: "#1d3a8a", textColor: "#1d3a8a", num: "15" },
    thumbs: [
      "assets/products/jersey-grizzlies.png",
      "assets/products/jersey-lancers.png",
      "assets/products/shorts-green.png",
      "assets/products/shorts-navy.png",
    ],
  },
  {
    id: "d2", title: "HOYAS DARK", user: "Cody Scott",
    date: "March 18, 2026", time: "00:11 MST", salesRep: "—",
    sport: "Basketball", category: "Uniform Jersey",
    palette: { primary: "#1d3a8a", secondary: "#142659", textColor: "#cfd6e6", num: "25" },
    thumbs: [
      "assets/products/jersey-warriors.png",
      "assets/products/jersey-asteroid.png",
      "assets/products/pants-navy.png",
      "assets/products/shorts-navy.png",
    ],
  },
  {
    id: "d3", title: "Basketball Sample", user: "Cody Scott",
    date: "February 02, 2026", time: "12:48 MST", salesRep: "Jordan Lee",
    sport: "Basketball", category: "Uniform Jersey",
    palette: { primary: "#0e0e10", secondary: "#e1251b", textColor: "#fff", num: "22", text: "FALCONS" },
    thumbs: [
      "assets/products/jersey-padres.png",
      "assets/products/jersey-grizzlies.png",
      "assets/products/pants-orange.png",
      "assets/products/shorts-green.png",
    ],
  },
];

export default {
  name: "WxSavedDesigns",
  components: { Toast, IconSearch, InlineDropdown, DesignRow, AddDesignToStoreModal },
  props: { onClose: Function, onAddToStore: {}, storeTeamName: {}, stores: { default: () => [] }, activeStoreId: {} },
  data() {
    return { sort: "None", filter: "All", search: "", favs: {}, toast: null, addModalDesign: null };
  },
  computed: {
    visible() { return SAVED_DESIGNS.filter((d) => d.title.toLowerCase().includes(this.search.toLowerCase())); },
  },
};
</script>
