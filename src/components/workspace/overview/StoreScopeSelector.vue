<template>
  <div ref="root" class="wx-store-switcher-1">
    <button @click="open = !open" :style="{ background: scope.size ? '#f1f1f3' : '#fff', border: `1px solid ${scope.size ? '#c4c4c8' : '#d4d4d8'}`, borderRadius: '8px' }" class="wx-store-scope-selector-1">
      <IconStore :size="16" /> {{ label }} <IconChevron :size="15" :style="{ color: '#6b6b72' }" />
    </button>
    <div v-if="open" class="wx-store-scope-selector-2">
      <div class="wx-store-scope-selector-3">
        <span class="wx-store-scope-selector-4">Filter by store</span>
        <button v-if="scope.size > 0" @click="onChange(new Set())" class="wx-store-scope-selector-5">Clear</button>
      </div>
      <div class="wx-store-scope-selector-6">
        <button v-for="s in stores" :key="s.id" @click="toggle(s.id)" :style="{ background: scope.has(s.id) ? '#fafafb' : 'transparent' }" class="wx-store-scope-selector-7">
          <span :style="{ borderRadius: '4px', background: scope.has(s.id) ? '#0e0e10' : '#fff', border: `1.5px solid ${scope.has(s.id) ? '#0e0e10' : '#c4c4c8'}` }" class="wx-store-scope-selector-8">
            <svg v-if="scope.has(s.id)" :width="11" :height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6" /></svg>
          </span>
          <span :style="{ background: s.teamColors?.[0] || '#1d3a8a' }" class="wx-store-scope-selector-9">{{ (s.teamName || s.storeTitle || "Store").slice(0, 2).toUpperCase() }}</span>
          <span class="wx-store-scope-selector-10">{{ s.teamName || s.storeTitle || "Store" }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of StoreScopeSelector (workspace asset 13) — multi-select
// store scope for the Overview. Defaults to none selected (= all stores).
// The outside-click listener is registered only while open, matching the
// original effect gated on `open`.
import { IconStore, IconChevron } from "../icons.js";

export default {
  name: "WxStoreScopeSelector",
  components: { IconStore, IconChevron },
  props: {
    stores: { type: Array, default: () => [] },
    scope: {}, onChange: Function,
  },
  data() {
    return { open: false };
  },
  computed: {
    label() {
      const { scope, stores } = this;
      return scope.size === 0 ? "All Stores" : scope.size === 1
        ? (stores.find((s) => scope.has(s.id))?.teamName || stores.find((s) => scope.has(s.id))?.storeTitle || "1 store")
        : `${scope.size} stores`;
    },
  },
  watch: {
    open(v) {
      if (v) {
        this._outside = (e) => { if (this.$refs.root && !this.$refs.root.contains(e.target)) this.open = false; };
        document.addEventListener("mousedown", this._outside);
      } else if (this._outside) {
        document.removeEventListener("mousedown", this._outside);
        this._outside = null;
      }
    },
  },
  beforeUnmount() {
    if (this._outside) document.removeEventListener("mousedown", this._outside);
  },
  methods: {
    toggle(id) {
      const next = new Set(this.scope);
      next.has(id) ? next.delete(id) : next.add(id);
      this.onChange(next);
    },
  },
};
</script>
