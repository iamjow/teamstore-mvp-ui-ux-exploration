<template>
  <div class="wx-products-tab-1">
    <button @click="onBack" class="wx-batch-decorate-view-1">← Back to channels</button>
    <div class="wx-marucci-catalog-view-1">
      <h2 class="wx-product-images-view-2">Add Marucci Products</h2>
      <span class="wx-products-list-v2-19">Ingested catalog · synced 2h ago · availability live</span>
    </div>
    <p class="wx-marucci-catalog-view-2">Select blanks to add as drafts, or select and decorate in one pass. Out-of-stock variants shown for planning; they publish hidden from the storefront.</p>
    <div class="wx-marucci-catalog-view-3">
      <button v-for="c in CATS" :key="c" @click="cat = c" :style="{ background: cat === c ? C.ink : '#fff', color: cat === c ? '#fff' : C.z700, border: '1px solid ' + (cat === c ? C.ink : C.z300), borderRadius: '999px' }" class="wx-marucci-catalog-view-4">{{ c }}</button>
    </div>
    <div class="wx-marucci-catalog-view-5">
      <button v-for="c in items" :key="c.id" @click="sel = { ...sel, [c.id]: !sel[c.id] }" :style="{ border: '2px solid ' + (sel[c.id] ? C.ink : C.z200), borderRadius: '10px' }" class="wx-marucci-catalog-view-6">
        <span :style="{ background: sel[c.id] ? C.ink : C.z100, color: sel[c.id] ? '#fff' : 'transparent' }" class="wx-marucci-catalog-view-7">✓</span>
        <span v-if="c.oos" class="wx-marucci-catalog-view-8">OUT OF STOCK</span>
        <span class="wx-marucci-catalog-view-9">
          <span v-if="c.photo" class="wx-marucci-catalog-view-10"><CatalogPhoto :photo="c.photo" :alt="c.title" /></span>
          <span v-else class="wx-marucci-catalog-view-11">{{ c.letter }}</span>
        </span>
        <span class="wx-marucci-catalog-view-12">{{ c.title }}</span>
        <span class="wx-marucci-catalog-view-13">{{ c.sku }} · {{ c.cat }}</span>
        <span class="wx-marucci-catalog-view-14">
          <span class="wx-batch-decorate-view-7">Cost <strong class="wx-marucci-catalog-view-15">{{ c.cost }}</strong></span>
          <span :style="{ background: c.dec ? C.indigoBg : C.z100, color: c.dec ? C.indigo : C.z400 }" class="wx-marucci-catalog-view-16">{{ c.dec ? "Decoratable" : "No zone map" }}</span>
        </span>
      </button>
    </div>
    <div v-if="selected.length > 0" class="wx-products-list-v2-52">
      <span class="wx-team-canvas-view-10">{{ selected.length }} selected</span>
      <button @click="onAddDrafts(selected.map(toItem))" class="wx-marucci-catalog-view-17">Add as drafts</button>
      <button @click="onDecorate(selected.map((c) => ({ ...toItem(c), fromStore: false, ok: c.dec })))" class="wx-marucci-catalog-view-18">Decorate selected →</button>
    </div>
  </div>
</template>

<script>
// Vue conversion of MarucciCatalogView (workspace-app-integrated.jsx) — the
// ingested Marucci/Victus catalog browse with the Decorate Selected exit.
// Window-exported but unreferenced in the original render tree; converted for
// completeness.
import { PTE_C } from "./pte-shared.js";
import { MARUCCI_CATALOG } from "./marucci-catalog.js";
import CatalogPhoto from "../wizard/CatalogPhoto.vue";

export default {
  name: "WxMarucciCatalogView",
  components: { CatalogPhoto },
  props: { store: {}, onBack: Function, onAddDrafts: Function, onDecorate: Function },
  data() {
    return { cat: "All", sel: {}, C: PTE_C, CATS: ["All", "Fleece", "Tees", "Polos", "Bags", "Hard goods"] };
  },
  computed: {
    items() { return MARUCCI_CATALOG.filter((c) => this.cat === "All" || c.cat === this.cat); },
    selected() { return MARUCCI_CATALOG.filter((c) => this.sel[c.id]); },
  },
  methods: {
    toItem(c) {
      return { id: c.id, title: c.title, sku: c.sku, photo: c.photo || null, letter: c.letter, brand: c.sku.startsWith("V") ? "Victus" : "Marucci", source: "Marucci stock", category: c.cat, stock: c.oos ? "out" : "in", deco: "none", decoratable: c.dec, subtitle: c.sku + " · blank — supplier cost " + c.cost };
    },
  },
};
</script>
