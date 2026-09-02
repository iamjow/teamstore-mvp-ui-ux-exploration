<template>
  <div class="wx-products-tab-4">
    <button @click="onCancel" class="wx-batch-decorate-view-1">← Cancel batch</button>
    <h2 class="wx-batch-decorate-view-2">Batch decoration — review</h2>
    <p class="wx-batch-decorate-view-3">One placement, resolved per product through each template's imprint-zone map. Spot-check the grid; override or exclude before committing. Renders are produced server-side after save.</p>
    <div class="wx-batch-decorate-view-4">
      <span :style="{ background: (store.teamColors && store.teamColors[0]) || PTE_C.ink }" class="wx-batch-decorate-view-5">{{ mark }}</span>
      <div>
        <div class="wx-batch-decorate-view-6">{{ store.teamName || "Team" }} — Primary mark</div>
        <div class="wx-batch-decorate-view-7">Left chest · 3.5 in wide · Embroidery · From team artwork library</div>
      </div>
      <span class="wx-batch-decorate-view-8">Production-ready</span>
    </div>
    <div class="wx-batch-decorate-view-9">
      <div v-for="(b, i) in rows" :key="b.id" :style="{ opacity: b.included && b.ok ? 1 : .55 }" class="wx-batch-decorate-view-10">
        <span class="wx-batch-decorate-view-11">
          <span v-if="b.photo" class="wx-batch-decorate-view-12"><CatalogPhoto :photo="b.photo" :alt="b.title" /></span>
          <span v-else class="wx-batch-decorate-view-13">{{ (b.category || "P").slice(0, 1) }}</span>
          <span v-if="b.ok" :style="{ background: (store.teamColors && store.teamColors[0]) || PTE_C.ink }" class="wx-batch-decorate-view-14">{{ mark }}</span>
        </span>
        <div class="wx-batch-decorate-view-6">{{ b.title }}</div>
        <div class="wx-batch-decorate-view-15">{{ b.ok ? "Left chest · resolves to 3.5 in · Embroidery" : "No imprint zone on this template" }}</div>
        <div class="wx-stat-card-2">
          <span :style="{ background: !b.ok ? PTE_C.warnBg : b.included ? PTE_C.okBg : PTE_C.z100, color: !b.ok ? PTE_C.warn : b.included ? PTE_C.ok : PTE_C.z400 }" class="wx-batch-decorate-view-16">{{ b.ok ? (b.included ? "Resolved" : "Excluded") : "Needs review" }}</span>
          <button @click="rows = rows.map((x, j) => j === i ? { ...x, included: !x.included } : x)" class="wx-batch-decorate-view-17">{{ b.included ? "Exclude" : "Include" }}</button>
        </div>
      </div>
    </div>
    <div class="wx-batch-decorate-view-18">
      <button @click="onSave(included)" :disabled="included.length === 0" :style="{ background: included.length ? PTE_C.ink : PTE_C.z100, color: included.length ? '#fff' : PTE_C.z400, cursor: included.length ? 'pointer' : 'default' }" class="wx-batch-decorate-view-19">Save all — {{ included.length }} decorated drafts</button>
      <span class="wx-batch-decorate-view-20">Creates placement records → server render queued → art enters approval as <strong>Draft</strong></span>
    </div>
  </div>
</template>

<script>
// Vue conversion of BatchDecorateView (workspace asset 28, pulled forward for
// phase 9) — batch decoration review grid (Epic D).
import CatalogPhoto from "../wizard/CatalogPhoto.vue";
import { PTE_C } from "./pte-shared.js";

export default {
  name: "WxBatchDecorateView",
  components: { CatalogPhoto },
  props: { store: {}, items: {}, onCancel: Function, onSave: Function },
  data() {
    return { rows: (this.items || []).map((b) => ({ ...b, ok: b.ok !== false, included: true })), PTE_C };
  },
  computed: {
    included() { return this.rows.filter((b) => b.included && b.ok); },
    mark() { return (this.store.teamName || "Team").split(/[\s—-]/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase(); },
  },
};
</script>
