<template>
  <div v-if="isMultiSourceStore(store)" class="wx-general-info-49">
    <h3 class="wx-general-info-1">Catalog &amp; Decoration</h3>
    <p class="wx-general-info-2">Only the sections the multi-brand catalog touches; the rest of Settings is unchanged.</p>
    <div class="wx-access-apply-form-11">
      <div class="wx-catalog-policy-section-card" @mouseenter="cardEnter" @mouseleave="cardLeave">
        <div class="wx-catalog-policy-section-1">Seller &amp; brand scope</div>
        <div class="wx-catalog-policy-section-2">{{ INT ? "Set at store creation; drives catalog access, checkout merchant, and Vault entitlement." : "Set at store creation; drives catalog access, checkout merchant, and brand entitlement." }}</div>
        <div class="wx-catalog-policy-section-3">
          <span class="wx-product-images-view-21">Seller of record</span><span class="wx-roster-player-table-16">{{ INT ? (store.seller || "Marucci Team Stores") : store.seller }}</span>
        </div>
        <div class="wx-catalog-policy-section-4">
          <span class="wx-product-images-view-21">Entitled brands</span>
          <span class="wx-catalog-policy-section-5">
            <span v-for="(b, i) in (store.entitledBrands || [])" :key="b" :style="{ background: i === 0 ? PTE_C.ink : PTE_C.z100, color: i === 0 ? '#fff' : PTE_C.z700 }" class="wx-catalog-policy-section-6">{{ b.toUpperCase() }}</span>
          </span>
        </div>
      </div>
      <div class="wx-catalog-policy-section-card" @mouseenter="cardEnter" @mouseleave="cardLeave">
        <div class="wx-catalog-policy-section-1">Team artwork library</div>
        <div class="wx-catalog-policy-section-2">Lives on the Team, not the store — persists across seasons. The Image Editor reads from here.</div>
        <div class="wx-catalog-policy-section-7">
          <div v-for="am in artMarks" :key="am.label" class="wx-catalog-policy-section-8">
            <span :style="{ background: am.label === 'Primary' ? ((store.teamColors && store.teamColors[0]) || PTE_C.ink) : PTE_C.z100, color: am.label === 'Primary' ? '#fff' : PTE_C.z400 }" class="wx-catalog-policy-section-9">{{ am.tile }}</span>
            <div class="wx-catalog-policy-section-10">{{ am.label }}</div>
            <span :style="{ background: am.ok ? PTE_C.okBg : PTE_C.warnBg, color: am.ok ? PTE_C.ok : PTE_C.warn }" class="wx-catalog-policy-section-11">{{ am.ok ? "Production-ready" : "Needs vector" }}</span>
          </div>
        </div>
      </div>
      <div class="wx-catalog-policy-section-card" @mouseenter="cardEnter" @mouseleave="cardLeave">
        <div class="wx-catalog-policy-section-1">Decoration &amp; art approval policy</div>
        <div class="wx-catalog-policy-section-2">Default is strict — matches the existing publish-gate discipline. Flippable per seller.</div>
        <button v-for="o in POLICY_OPTS" :key="o.key" @click="onUpdate && onUpdate({ artPolicy: o.key })" :style="optBtn(policy === o.key)">
          <span :style="radio(policy === o.key)" />
          <span><strong class="wx-cross-store-pending-19">{{ o.label }}</strong><span class="wx-catalog-policy-section-12">{{ o.desc }}</span></span>
        </button>
      </div>
      <div class="wx-catalog-policy-section-card" @mouseenter="cardEnter" @mouseleave="cardLeave">
        <div class="wx-catalog-policy-section-1">{{ INT ? "Out-of-stock treatment & Vault" : "Out-of-stock treatment" }}</div>
        <div class="wx-catalog-policy-section-2">Stock is binary per variant — no quantities. Bundle members stay purchasable regardless.</div>
        <button v-for="o in OOS_OPTS" :key="o.key" @click="onUpdate && onUpdate({ oosTreatment: o.key })" :style="optBtn(oos === o.key)">
          <span :style="radio(oos === o.key)" />
          <span><strong class="wx-cross-store-pending-19">{{ o.label }}</strong><span class="wx-catalog-policy-section-12">{{ o.desc }}</span></span>
        </button>
        <div v-if="INT" class="wx-catalog-policy-section-13">
          <span class="wx-template-repository-12">Suggest “Save to Vault” after each decoration save</span>
          <span class="wx-catalog-policy-section-14">ON</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of CatalogPolicySection (workspace asset 28, pulled forward
// for phase 10) — Store Settings touches (Epic H), multi-source stores only.
// The original's unused `card` style const is not carried (the
// wx-catalog-policy-section-card class carries it).
import { isMultiSourceStore, PTE_C } from "../products/pte-shared.js";
import { INTEGRATION } from "../integration.js";

const POLICY_OPTS = [
  { key: "block-publish", label: "Unapproved art blocks publish (default)", desc: "A decorated product cannot go live until its placement is approved. Strict — matches the factory-bound PO discipline." },
  { key: "block-submission", label: "Publishable; blocks order submission", desc: "Store can open while art is in review; the close-out gate holds any line whose art is unapproved." },
];
const OOS_OPTS = [
  { key: "hidden", label: "Hidden from storefront (default)", desc: "Out-of-stock items disappear from buyers; reps still see them with an OUT badge." },
  { key: "shown", label: "Shown, disabled", desc: "Visible with an OUT OF STOCK badge and a disabled buy action." },
];

export default {
  name: "WxCatalogPolicySection",
  props: { store: {}, onUpdate: {} },
  data() {
    return { PTE_C, POLICY_OPTS, OOS_OPTS, INT: INTEGRATION.on };
  },
  computed: {
    policy() { return this.store.artPolicy || "block-publish"; },
    oos() { return this.store.oosTreatment || "hidden"; },
    artMarks() {
      const mark = (this.store.teamName || "Team").split(/[\s—-]/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
      return [
        { label: "Primary", tile: mark, ok: true }, { label: "Wordmark", tile: "W", ok: true }, { label: "Alternate", tile: "A", ok: false },
      ];
    },
  },
  methods: {
    isMultiSourceStore,
    radio(on) { return { width: "16px", height: "16px", borderRadius: "999px", border: "2px solid " + (on ? PTE_C.red : PTE_C.z300), background: on ? PTE_C.red : "#fff", boxShadow: "inset 0 0 0 3px #fff", flexShrink: 0, marginTop: "2px" }; },
    optBtn(on) { return { display: "flex", gap: "12px", alignItems: "flex-start", width: "100%", textAlign: "left", background: "none", border: "1px solid " + (on ? PTE_C.ink : PTE_C.z200), borderRadius: "8px", padding: "12px 14px", cursor: "pointer", fontFamily: "inherit", marginBottom: "8px" }; },
    cardEnter(e) { e.currentTarget.style.boxShadow = "0 4px 14px rgba(20,20,30,.08)"; e.currentTarget.style.borderColor = "#c9c9cf"; },
    cardLeave(e) { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e4e4e7"; },
  },
};
</script>
