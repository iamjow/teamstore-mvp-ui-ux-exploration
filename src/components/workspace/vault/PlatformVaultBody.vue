<template>
  <p class="wx-platform-vault-body-1">Spans every store on your platform. A Vault item carries its <strong class="wx-platform-vault-body-2">source, brand, and decoration record only</strong> — pricing, team setting, roster assignment and sizes are re-confirmed each time it deploys into a store. Decorate a blank once, deploy it store after store.</p>
  <template v-if="!rowActions">
    <div v-if="target" class="wx-platform-vault-body-3">Deploy target: <strong class="wx-marucci-catalog-view-15">{{ target.label }}</strong> · Entitled: {{ target.entitled.join(", ") }}</div>
    <div v-else class="wx-platform-vault-body-4">Open a store's Products tab to deploy Vault items into it.</div>
  </template>
  <div v-if="cats.length > 1" class="wx-platform-vault-body-5">
    <button v-for="c in cats" :key="c" type="button" @click="cat = c" :style="{ border: '1px solid ' + (c === cat ? C.ink : C.z300), background: c === cat ? C.ink : '#fff', color: c === cat ? '#fff' : C.z700, borderRadius: '999px' }" class="wx-platform-vault-body-6">{{ c }} <span class="wx-platform-vault-body-7">{{ c === "All" ? allItems.length : allItems.filter((v) => v.vaultCategory === c).length }}</span></button>
  </div>
  <div class="wx-platform-vault-body-8">
    <div :style="{ gridTemplateColumns: grid }" class="wx-platform-vault-body-9">
      <input v-if="selectable" type="checkbox" aria-label="Select all" :checked="allChecked" @change="toggleAll" class="wx-platform-vault-body-10" />
      <span>Item</span><span>Brand</span><span>Source</span><span>Decoration record</span><span>Ref. price</span><span>Used in</span><span />
    </div>
    <div v-for="v in items" :key="v.id" :style="{ gridTemplateColumns: grid, opacity: entitledOk(v) ? 1 : .65, background: sel[v.id] ? C.z50 : 'transparent' }" class="wx-platform-vault-body-11">
      <template v-if="selectable">
        <span v-if="v.discontinued" title="Discontinued SKUs can't start a store" />
        <input v-else type="checkbox" :aria-label="'Select ' + v.title" :checked="!!sel[v.id]" @change="sel = { ...sel, [v.id]: !sel[v.id] }" class="wx-platform-vault-body-10" />
      </template>
      <span class="wx-products-list-v2-28">
        <PteThumb :product="v" />
        <span class="wx-store-select-row-3">
          <span class="wx-platform-vault-body-12">{{ v.title }}</span>
          <span v-if="v.sku" class="wx-platform-vault-body-13">{{ v.sku }}</span>
          <span v-if="rowActions && v.discontinued" class="wx-platform-vault-body-14">SKU discontinued</span>
        </span>
      </span>
      <span><span :style="pteChip(entitledOk(v) ? C.z100 : C.z50, entitledOk(v) ? C.z700 : C.z400)">{{ v.brand }}</span></span>
      <span class="wx-products-list-v2-35">{{ v.source }}</span>
      <span class="wx-platform-vault-body-15">{{ v.deco }}</span>
      <span title="Reference price only — pricing is re-confirmed on every deploy" class="wx-platform-vault-body-16">{{ v.refPrice != null ? "$" + v.refPrice.toFixed(2) : "—" }}<span v-if="v.refPrice != null" class="wx-platform-vault-body-17">ref.</span></span>
      <span class="wx-products-list-v2-35">{{ v.used }}</span>
      <span class="wx-overview-dashboard-38">
        <VaultRowMenu v-if="rowActions" :on-rename="() => startRename(v)" :on-delete="() => (deleteTarget = v)" />
        <span v-else-if="v.discontinued" title="The referenced SKU is no longer in the seller's catalog — deploy is blocked with reason, never a silent partial load" class="wx-platform-vault-body-18">SKU discontinued</span>
        <span v-else-if="!entitledOk(v)" title="This store's seller is not entitled to this brand" class="wx-platform-vault-body-19">Not entitled</span>
        <button v-else :disabled="!deployable(v)" @click="deployItem(v)" :style="{ background: deployable(v) ? C.ink : C.z100, color: deployable(v) ? '#fff' : C.z400, cursor: deployable(v) ? 'pointer' : 'default' }" class="wx-platform-vault-body-20">Deploy to this store</button>
      </span>
    </div>
  </div>
  <div v-if="selectable && selIds.length > 0" class="wx-platform-vault-body-21">
    <span class="wx-platform-vault-body-22">{{ selIds.length }} selected</span>
    <button type="button" @click="sel = {}" class="wx-order-window-scheduler-39">Clear</button>
    <button type="button" @click="onStartStore(allItems.filter((v) => sel[v.id]))" class="wx-platform-vault-body-23">Start store with selected ({{ selIds.length }})</button>
  </div>
  <div class="wx-platform-vault-body-24">{{ rowActions
    ? "Vault records are managed here. Select items to start a new store with them, or open a store's Products tab and add from the Vault — pricing, team setting, sizes and roster assignment are confirmed at that point."
    : "Deploying opens the standard per-item confirm (pricing, team setting, sizes, roster assignment) before the item lands as a draft. Entitlement is enforced server-side against the destination store's seller." }}</div>
  <VaultModalShell v-if="renameTarget" title="Rename Vault item" :on-close="() => (renameTarget = null)">
    <label class="wx-platform-vault-body-25">Item name</label>
    <input ref="renameInput" :value="renameText" @input="renameText = $event.target.value"
      @keydown="renameKeydown"
      class="wx-platform-vault-body-26" />
    <div class="wx-product-images-view-30">Renaming affects the Vault record only — products already deployed into stores keep their own names.</div>
    <template #footer>
      <button type="button" @click="renameTarget = null" class="wx-platform-vault-body-vault-btn-ghost">Cancel</button>
      <button type="button" :disabled="!renameText.trim()" @click="commitRename" :style="{ ...vaultBtnInk, opacity: renameText.trim() ? 1 : .45, cursor: renameText.trim() ? 'pointer' : 'default' }">Save name</button>
    </template>
  </VaultModalShell>
  <VaultModalShell v-if="deleteTarget" title="Delete Vault item" :on-close="() => (deleteTarget = null)">
    <div class="wx-platform-vault-body-27">
      Delete <strong class="wx-account-profile-12">{{ deleteTarget.title }}</strong> from the Product Vault?
    </div>
    <div class="wx-platform-vault-body-28">
      <PteThumb :product="deleteTarget" />
      <span class="wx-store-select-row-3">
        <span class="wx-platform-vault-body-29">Used in {{ deleteTarget.used || "0 stores" }}</span>
        <span class="wx-catalog-policy-section-12">{{ deleteTarget.brand }} · {{ deleteTarget.source }}</span>
      </span>
    </div>
    <div class="wx-platform-vault-body-30">Products already deployed into those stores are unaffected — this only removes the reusable Vault record. This can’t be undone.</div>
    <template #footer>
      <button type="button" @click="deleteTarget = null" class="wx-platform-vault-body-vault-btn-ghost">Cancel</button>
      <button type="button" @click="commitDelete" class="wx-platform-vault-body-vault-btn-danger">Delete item</button>
    </template>
  </VaultModalShell>
  <div v-if="rowToast" class="wx-platform-vault-body-31">{{ rowToast }}</div>
</template>

<script>
// Vue conversion of PlatformVaultBody (workspace-app-integrated.jsx) — the
// shared Vault table used by both the dedicated page (rowActions) and the
// deploy overlay. React re-reads window.__vaultItems each render after a
// `rev` bump; the computeds here register `rev` as a dependency for the same
// effect. The rename input's autoFocus becomes a watcher focus.
import { PTE_C, pteChip } from "../products/pte-shared.js";
import PteThumb from "../products/PteThumb.vue";
import VaultRowMenu from "./VaultRowMenu.vue";
import VaultModalShell from "./VaultModalShell.vue";
import "./vault-shared.js";

const vaultBtnInk = { background: PTE_C.ink, color: "#fff", border: 0, borderRadius: "6px", padding: "9px 18px", fontSize: "12.5px", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" };

export default {
  name: "WxPlatformVaultBody",
  components: { PteThumb, VaultRowMenu, VaultModalShell },
  props: { onDeployed: Function, rowActions: { type: Boolean, default: false }, onItemsChange: Function, onStartStore: Function },
  data() {
    return {
      rev: 0,
      renameTarget: null,
      renameText: "",
      deleteTarget: null,
      rowToast: null,
      noticeOpen: true, // declared but unused in the original render
      cat: "All",
      sel: {},
      C: PTE_C,
      vaultBtnInk,
    };
  },
  computed: {
    allItems() { this.rev; return window.__vaultItems || []; },
    // Category facet — data-driven per vendor; "All" is always present.
    cats() { return ["All"].concat(Array.from(new Set(this.allItems.map((v) => v.vaultCategory).filter(Boolean)))); },
    items() { return this.cat === "All" ? this.allItems : this.allItems.filter((v) => v.vaultCategory === this.cat); },
    selectable() { return !!(this.rowActions && this.onStartStore); },
    selIds() { return Object.keys(this.sel).filter((k) => this.sel[k]); },
    selectableItems() { return this.items.filter((v) => !v.discontinued); },
    allChecked() { return this.selectableItems.length > 0 && this.selectableItems.every((v) => this.sel[v.id]); },
    target() { this.rev; return window.__vaultDeployTarget || null; },
    grid() { return (this.selectable ? "36px " : "") + "minmax(240px,1.4fr) 100px 130px 1.5fr 100px 90px " + (this.rowActions ? "56px" : "200px"); },
  },
  watch: {
    rowToast(v) {
      clearTimeout(this._toastTimer);
      if (!v) return;
      this._toastTimer = setTimeout(() => (this.rowToast = null), 2600);
    },
    renameTarget(v) {
      if (v) this.$nextTick(() => { if (this.$refs.renameInput) this.$refs.renameInput.focus(); });
    },
  },
  beforeUnmount() {
    clearTimeout(this._toastTimer);
  },
  methods: {
    pteChip,
    entitledOk(v) { return !this.target || this.target.entitled.includes(v.brand); },
    deployable(v) { return this.entitledOk(v) && !v.discontinued && !!this.target; },
    deployItem(v) { this.target.deploy(v); this.onDeployed && this.onDeployed(); },
    toggleAll() {
      this.sel = this.allChecked ? {} : Object.fromEntries(this.selectableItems.map((v) => [v.id, true]));
    },
    startRename(v) { this.renameText = v.title; this.renameTarget = v; },
    renameKeydown(e) { if (e.key === "Enter") this.commitRename(); },
    commitRename() {
      const name = this.renameText.trim();
      if (!name) return;
      const it = (window.__vaultItems || []).find((x) => x.id === this.renameTarget.id);
      if (it) it.title = name;
      this.renameTarget = null; this.rev += 1; this.onItemsChange && this.onItemsChange(); this.rowToast = "Renamed to “" + name + "”";
    },
    commitDelete() {
      window.__vaultItems = (window.__vaultItems || []).filter((x) => x.id !== this.deleteTarget.id);
      this.rowToast = "“" + this.deleteTarget.title + "” deleted from the Vault";
      this.deleteTarget = null; this.rev += 1; this.onItemsChange && this.onItemsChange();
    },
  },
};
</script>
