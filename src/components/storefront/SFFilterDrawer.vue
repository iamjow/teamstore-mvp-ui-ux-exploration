<template>
  <div v-if="S.filterOpen" class="sfx-filter-drawer-1">
    <div @click="S.setFilterOpen(false)" class="sfx-cart-modal-2" />
    <div class="sfx-filter-drawer-2">
      <div class="sfx-filter-drawer-3">
        <div class="sfx-section-title-1">
          <span class="sf-display sf-up sfx-filter-drawer-4">Filter</span>
          <button class="sf-tap sfx-filter-drawer-5" @click="S.setFilterOpen(false)"><IconX :size="22" /></button>
        </div>
        <div class="sfx-search-bar-1">
          <SFButton variant="light" full size="sm" :on-click="reset">Reset</SFButton>
          <SFButton variant="primary" full size="sm" :on-click="() => S.setFilterOpen(false)">Apply Filters</SFButton>
        </div>
      </div>
      <div class="sfx-filter-drawer-6">
        <div v-for="g in FILTER_GROUPS" :key="g.id" class="sfx-filter-drawer-7">
          <button class="sf-tap sfx-filter-drawer-8" @click="openId = openId === g.id ? null : g.id">
            <span class="sf-mono sfx-filter-drawer-9">{{ g.label }}</span>
            <span class="sfx-filter-drawer-10">
              <span :style="{ color: vals[g.id] !== 'All' ? SF.covered : SF.muted }" class="sfx-filter-drawer-11">{{ vals[g.id] }}</span>
              <IconChevron :size="17" :style="{ color: SF.muted, transform: openId === g.id ? 'rotate(180deg)' : 'none', transition: 'transform .15s' }" />
            </span>
          </button>
          <div v-if="openId === g.id" class="sfx-filter-drawer-12">
            <button v-for="o in g.opts" :key="o" class="sf-tap sfx-filter-drawer-13" @click="vals = { ...vals, [g.id]: o }">
              <span :style="{ borderRadius: '5px', border: `1.6px solid ${vals[g.id] === o ? SF.ink : SF.muted2}`, background: vals[g.id] === o ? SF.ink : '#fff' }" class="sfx-filter-drawer-14"><IconCheck v-if="vals[g.id] === o" :size="13" :stroke="3" :style="{ color: '#fff' }" /></span>
              <span :style="{ fontSize: '14px', fontWeight: vals[g.id] === o ? 600 : 400 }" class="sfx-filter-drawer-15">{{ o }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFFilterDrawer (storefront asset 7).
import { SF } from "./sf-shared.js";
import { FILTER_GROUPS } from "./sf-cards-shared.js";
import { IconX, IconChevron, IconCheck } from "./sf-icons.js";
import SFButton from "./SFButton.vue";

export default {
  name: "SFFilterDrawer",
  components: { IconX, IconChevron, IconCheck, SFButton },
  inject: { S: "sfStore" },
  data() {
    return {
      SF, FILTER_GROUPS,
      vals: Object.fromEntries(FILTER_GROUPS.map((g) => [g.id, g.value])),
      openId: "gender",
    };
  },
  methods: {
    reset() { this.vals = Object.fromEntries(FILTER_GROUPS.map((g) => [g.id, "All"])); },
  },
};
</script>
