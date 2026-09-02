<template>
  <div class="wx-products-tab-4">
    <button @click="onBack" class="wx-batch-decorate-view-1">← Back to Products</button>
    <div class="wx-product-images-view-1">
      <h2 class="wx-product-images-view-2">{{ product.title }}</h2>
      <span class="wx-product-images-view-3">{{ m.brand }} · {{ m.source }} · {{ dm.label }}</span>
    </div>
    <div class="wx-product-images-view-4">
      <div class="wx-product-images-view-5">
        <div class="wx-product-images-view-6">
          <span class="wx-product-images-view-7">Variant image set — composited renders</span>
          <button @click="onOpenEditor && onOpenEditor()" class="wx-product-images-view-8">✎ Edit in Image Editor</button>
        </div>
        <div class="wx-product-images-view-9">
          <div v-for="(v, i) in variants" :key="i" class="wx-product-images-view-10">
            <span class="wx-product-images-view-11">
              <span v-if="v.photo" class="wx-product-images-view-12"><CatalogPhoto :photo="v.photo" :alt="v.label" /></span>
              <span v-else class="wx-product-images-view-13" />
            </span>
            <div class="wx-product-images-view-14">{{ v.label }}</div>
            <span :style="{ background: vChipC(v.state)[0], color: vChipC(v.state)[1] }" class="wx-product-images-view-15">{{ v.state }}</span>
          </div>
        </div>
        <div class="wx-product-images-view-16">Storefront imagery is derived — the server compositor renders every image from the placement record. A change to artwork or placement invalidates and re-queues the set.</div>
      </div>
      <div class="wx-product-images-view-17">
        <div class="wx-product-images-view-18">
          <div class="wx-product-images-view-19">Production imprint record</div>
          <div v-for="[k, v] in imprint" :key="k" class="wx-product-images-view-20">
            <span class="wx-product-images-view-21">{{ k }}</span><span class="wx-product-images-view-22">{{ v }}</span>
          </div>
        </div>
        <div class="wx-product-images-view-18">
          <div class="wx-product-images-view-19">Art approval</div>
          <div v-for="(s, i) in steps" :key="i" class="wx-product-images-view-23">
            <span class="wx-product-images-view-24">
              <span :style="{ background: s.on ? (s.red ? PTE_C.red : PTE_C.ink) : PTE_C.z200 }" class="wx-product-images-view-25" />
              <span v-if="s.line" class="wx-product-images-view-26" />
            </span>
            <span class="wx-product-images-view-27">
              <strong :style="{ color: s.on ? PTE_C.ink : PTE_C.z400 }">{{ s.label }}</strong>
              <span class="wx-product-images-view-28">{{ s.note }}</span>
            </span>
          </div>
          <button :disabled="!canSubmit" @click="submit" :style="{ cursor: canSubmit ? 'pointer' : 'default', background: canSubmit ? PTE_C.ink : PTE_C.z100, color: canSubmit ? '#fff' : PTE_C.z400 }" class="wx-product-images-view-29">
            {{ m.deco === "submitted" ? "Awaiting review" : m.deco === "approved" ? "Approved" : m.deco === "rejected" ? "Resubmit for approval" : "Submit for approval" }}
          </button>
          <div class="wx-product-images-view-30">
            {{ (store.artPolicy || "block-publish") === "block-publish" ? "Policy: unapproved art blocks publish (strict, default). Flip in Store Settings." : "Policy: publishable while in review; order submission is gated. Flip in Store Settings." }}
          </div>
        </div>
        <button v-if="INT" @click="saveToVault" class="wx-product-images-view-31">Save to Product Vault</button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of ProductImagesView (workspace asset 28, pulled forward for
// phase 9) — product images view: renders, imprint record, approval (Epic C).
import CatalogPhoto from "../wizard/CatalogPhoto.vue";
import { pteMeta, PTE_C, PTE_DECO } from "./pte-shared.js";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxProductImagesView",
  components: { CatalogPhoto },
  props: { product: {}, store: {}, onBack: Function, onOpenEditor: {}, onUpdateProduct: Function, onToast: {} },
  data() {
    return { PTE_C, INT: INTEGRATION.on };
  },
  computed: {
    m() { return pteMeta(this.product); },
    dm() { return PTE_DECO[this.m.deco] || PTE_DECO.na; },
    stateLabel() { return { none: "Not decorated", render: "Render pending", draft: "Draft", submitted: "Submitted", approved: "Approved", rejected: "Rejected", na: "—" }[this.m.deco]; },
    variants() {
      const p = this.product;
      return [
        { label: "Primary · Front", photo: p.photo, state: this.stateLabel },
        { label: "Primary · Back", photo: p.photo, state: this.stateLabel },
        { label: "Alt colorway · Front", photo: null, state: "Render pending" },
        { label: "Alt colorway · Back", photo: null, state: "Render pending" },
      ];
    },
    stepIdx() { return { none: -1, render: 0, draft: 0, submitted: 1, approved: 2, rejected: 1, na: -1 }[this.m.deco]; },
    steps() {
      const deco = this.m.deco;
      const stepIdx = this.stepIdx;
      return ["Draft", "Submitted", deco === "rejected" ? "Rejected" : "Approved"].map((label, i) => ({
        label, line: i < 2,
        note: i === 0 ? "Placement saved from the editor" : i === 1 ? "Awaiting seller art review" : deco === "rejected" ? "Logo too small for embroidery at 3.5in — resize to 4in" : "Cleared for production & storefront",
        on: i <= stepIdx, red: deco === "rejected" && i === 1,
      }));
    },
    canSubmit() { return ["draft", "rejected"].includes(this.m.deco); },
    imprint() {
      const p = this.product;
      return [
        ["Zone", "Left chest"], ["Size", "3.5 in wide"], ["Method", "Embroidery"],
        ["Artwork", (this.store.teamName || "Team") + " primary (vector)"], ["Colors", "PMS 289C · 152C"],
        ["Personalization", this.m.source === "Prolook custom" ? "Name & number (roster pre-fill)" : "Not supported (stock)"],
        ["Record", "IMP-" + String(p.id).replace(/[^A-Z0-9]/gi, "").slice(-6).toUpperCase()],
      ];
    },
  },
  methods: {
    vChipC(state) { return ({ Approved: [PTE_C.okBg, PTE_C.ok], Draft: [PTE_C.warnBg, PTE_C.warn], Submitted: [PTE_C.blueBg, PTE_C.blue], Rejected: [PTE_C.rejBg, PTE_C.redInk], "Render pending": [PTE_C.indigoBg, PTE_C.indigo] })[state] || [PTE_C.z100, PTE_C.z500]; },
    // Integrated fork: vault the product together with its decoration record.
    saveToVault() {
      const p = this.product;
      const m = this.m;
      window.__vaultItems = window.__vaultItems || [];
      window.__vaultItems.push({ id: "v-" + p.id + "-" + Date.now(), title: p.title, brand: m.brand, source: m.source, photo: p.photo, category: m.category, deco: (this.store.teamName || "Team") + " primary · Left chest 3.5in · Embroidery · " + this.stateLabel, used: "This store" });
      this.onToast && this.onToast("Saved to Product Vault with its decoration record");
    },
    submit() {
      this.onUpdateProduct({ ...this.product, deco: "submitted" });
      this.onToast && this.onToast("Art submitted — entered the seller art approver's review queue");
    },
  },
};
</script>
