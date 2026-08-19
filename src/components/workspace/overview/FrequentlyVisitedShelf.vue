<template>
  <div class="wx-frequently-visited-shelf-1">
    <div class="wx-frequently-visited-shelf-2">
      <div class="wx-frequently-visited-shelf-3">
        <span :style="{ color: OV_MUTED }" class="wx-frequently-visited-shelf-4">Frequently Visited</span>
        <span class="wx-frequently-visited-shelf-5">Updated automatically from your activity</span>
      </div>
      <button v-if="ranked.length > 0" @click="onGoStores" class="wx-panel-5">All stores →</button>
    </div>
    <div v-if="ranked.length > 0" class="wx-frequently-visited-shelf-6">
      <div v-for="r in ranked" :key="r.store.id" class="wx-frequently-visited-shelf-7">
        <StoreCard
          :store="r.store"
          condensed
          :context="visitLabel(r)"
          :on-manage="() => openStore(r.store.id)">
          <template #contextIcon><IconClock :size="11" :style="{ color: '#9a9aa1', strokeWidth: 2 }" /></template>
        </StoreCard>
      </div>
    </div>
    <div v-else class="wx-frequently-visited-shelf-8">
      <span class="wx-frequently-visited-shelf-9">
        <IconClock :size="18" :style="{ color: '#9a9aa1' }" />
      </span>
      <div class="wx-manage-store-workspace-4">
        <div :style="{ color: OV_INK }" class="wx-frequently-visited-shelf-10">Nothing to shortcut yet</div>
        <div :style="{ color: OV_MUTED }" class="wx-frequently-visited-shelf-11">Open a store and it earns its place here — the stores you work most land in this row.</div>
      </div>
      <button @click="onGoStores" :style="{ border: '1px solid ' + OV_INK, borderRadius: '7px', color: OV_INK }" class="wx-frequently-visited-shelf-12">Browse stores →</button>
    </div>
  </div>
</template>

<script>
// Vue conversion of FrequentlyVisitedShelf (workspace asset 13) — one-click
// shortcuts to the stores this rep actually opens. Visit counts re-read from
// localStorage on window focus, like the original.
import { OV_INK, OV_MUTED } from "./ov.js";
import { readStoreVisits, rankFrequentStores, visitLabel } from "./visits.js";
import { IconClock } from "../icons.js";
import StoreCard from "../stores/StoreCard.vue";

export default {
  name: "WxFrequentlyVisitedShelf",
  components: { IconClock, StoreCard },
  props: {
    stores: { type: Array, default: () => [] },
    onManageStore: Function,
    onGoStores: Function,
  },
  data() {
    return { visits: readStoreVisits(), OV_INK, OV_MUTED };
  },
  computed: {
    ranked() {
      return rankFrequentStores(this.stores, this.visits);
    },
  },
  mounted() {
    this._onFocus = () => { this.visits = readStoreVisits(); };
    window.addEventListener("focus", this._onFocus);
  },
  beforeUnmount() {
    window.removeEventListener("focus", this._onFocus);
  },
  methods: {
    visitLabel,
    openStore(id) {
      this.onManageStore && this.onManageStore(id);
    },
  },
};
</script>
