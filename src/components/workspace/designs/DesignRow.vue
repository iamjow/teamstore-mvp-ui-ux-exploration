<template>
  <div :style="{ background: hovering ? '#fafafb' : 'transparent' }" class="wx-design-row-1"
    @mouseenter="hovering = true"
    @mouseleave="hovering = false">
    <!-- Design info -->
    <div>
      <div class="wx-design-row-2">{{ design.title }}</div>
      <div class="wx-design-row-3">
        <DesignField label="USER" :value="design.user" />
        <DesignField label="SPORTS" :value="design.sport" />
        <DesignField label="DATE / TIME">{{ design.date }}<br />{{ design.time }}</DesignField>
        <DesignField label="CATEGORY">
          <span class="wx-empty-state-5">
            {{ design.category }}
            <span title="Category info" class="wx-design-row-4">i</span>
          </span>
        </DesignField>
        <DesignField label="SALES REP" :value="design.salesRep" />
      </div>
    </div>

    <!-- Thumbnails -->
    <div class="wx-design-row-5">
      <div v-for="(src, i) in (design.thumbs || [])" :key="i" class="wx-design-row-6">
        <img :src="src" :alt="design.title + ' thumbnail ' + (i + 1)"
          class="wx-catalog-photo-1" />
      </div>
    </div>

    <!-- Actions -->
    <div class="wx-design-row-7">
      <button @click="onFav(!fav)" :style="{ color: fav ? '#f5b400' : '#9a9aa1' }" class="wx-design-row-8">
        <svg width="18" height="18" viewBox="0 0 24 24" :fill="fav ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2" />
        </svg>
        <span class="wx-cart-row-9">Favorite</span>
      </button>
      <DesignActionButton>
        <template #icon><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg></template>
        LOAD DESIGN
      </DesignActionButton>
      <DesignActionButton>
        <template #icon><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.6 13.5l6.8 4M8.6 10.5l6.8-4" /></svg></template>
        SHARE DESIGN
      </DesignActionButton>
      <DesignActionButton>
        <template #icon><IconCart :size="14" /></template>
        MOVE TO CART
      </DesignActionButton>
      <DesignActionButton>
        <template #icon><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1" /><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8" /><path d="M10 12h4" /></svg></template>
        ARCHIVE
      </DesignActionButton>
      <DesignActionButton primary :on-click="onAddToStore">
        <template #icon><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9" /><path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9" /><path d="M3 9h18" /></svg></template>
        ADD TO TEAM STORE
      </DesignActionButton>
    </div>
  </div>
</template>

<script>
// Vue conversion of DesignRow (workspace asset 25).
import { IconCart } from "../icons.js";
import DesignField from "./DesignField.vue";
import DesignActionButton from "./DesignActionButton.vue";

export default {
  name: "WxDesignRow",
  components: { IconCart, DesignField, DesignActionButton },
  props: { design: {}, fav: {}, onFav: Function, onAddToStore: {} },
  data() {
    return { hovering: false };
  },
};
</script>
