<template>
  <div class="wx-products-tab-4">
    <button @click="onBack" class="wx-batch-decorate-view-1">← Back to Products</button>
    <h2 class="wx-batch-decorate-view-2">Add Products</h2>
    <p class="wx-add-channels-view-1">Every channel writes into the same canonical product record — the source is an attribute, not a separate type. Items land as drafts and go through the same publish gate.</p>
    <div class="wx-add-channels-view-2">
      <button v-for="ch in channels" :key="ch.k" @click="onChannel(ch.k)" :style="{ border: '1px solid ' + (ch.isNew ? C.z300 : C.z200), borderRadius: '10px', boxShadow: ch.isNew ? '0 1px 3px rgba(20,20,30,.05)' : 'none' }" class="wx-add-channels-view-3">
        <span v-if="ch.isNew" class="wx-add-channels-view-4">NEW</span>
        <span class="wx-add-channels-view-5">{{ ch.label }}</span>
        <span class="wx-add-channels-view-6">{{ ch.desc }}</span>
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of AddChannelsView (workspace-app-integrated.jsx) — the six
// intake channels (Epic G). Window-exported but unreferenced in the original
// render tree; converted for completeness.
import { PTE_C } from "./pte-shared.js";

export default {
  name: "WxAddChannelsView",
  props: { onBack: Function, onChannel: Function },
  data() {
    return {
      C: PTE_C,
      channels: [
        { k: "marucci", label: "Add Marucci Products", desc: "Browse the ingested Marucci / Victus catalog by sport, category and product line. Availability visible at selection.", isNew: true },
        { k: "external", label: "External Customizer", desc: "Hand off to Marucci's bat or glove builder; the configured item returns here as a draft.", isNew: true },
        { k: "vault", label: "Add from Vault", desc: "Pull previously vaulted items — including pre-decorated blanks — into this store.", isNew: true },
        { k: "designs", label: "Saved Designs", desc: "Add products from your saved Customizer designs.", isNew: false },
        { k: "carts", label: "Saved Carts", desc: "Pull products from a saved cart.", isNew: false },
        { k: "custom", label: "Custom Products", desc: "Design a new product in a brand Customizer.", isNew: false },
      ],
    };
  },
};
</script>
