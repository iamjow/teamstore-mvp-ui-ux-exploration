<template>
  <div class="wx-products-tab-1">
    <div v-if="menuId || colOpen" @click="menuId = null; colOpen = false;" class="wx-products-list-v2-1" />

    <!-- Pills + result line + primary actions -->
    <div class="wx-products-list-v2-2">
      <div class="wx-empty-state-7">
        <span class="wx-products-list-v2-3">Catalog</span>
        <span class="wx-products-list-v2-4">{{ total }}</span>
        <span v-if="anyFilter" class="wx-products-list-v2-5">{{ visible.length }} of {{ total }} match filters</span>
        <span v-else class="wx-products-list-v2-5">Items are live on the storefront once the store launches.</span>
      </div>
      <div class="wx-products-list-v2-6">
        <button @click="onAddProducts" class="wx-products-list-v2-7">+ Add Products</button>
        <button @click="onCreateBundle" class="wx-products-list-v2-8">Create Bundle</button>
      </div>
    </div>

    <!-- Search + faceted filters + column control -->
    <div class="wx-products-list-v2-9">
      <input :value="q" @input="q = $event.target.value" placeholder="Search products…" class="wx-products-list-v2-10" />
      <select v-for="f in facetDefs" :key="f.k" @change="setFacet(f.k, $event.target.value.startsWith(f.label + ': ') ? $event.target.value.split(': ')[1] : $event.target.value)" :style="facetStyle(facets[f.k] !== 'All')">
        <option v-for="o in f.opts" :key="o" :value="o === 'All' ? f.label + ': All' : o" :selected="(o === 'All' ? f.label + ': All' : o) === (facets[f.k] === 'All' ? f.label + ': All' : facets[f.k])">{{ o === "All" ? f.label + ": All" : o }}</option>
      </select>
      <button v-if="anyFilter" @click="q = ''; facets = { brand: 'All', source: 'All', cat: 'All', stock: 'All', deco: 'All', set: 'All', vis: 'All' };" class="wx-products-list-v2-11">Clear</button>
      <div class="wx-step1-basics-15" />
      <div class="wx-store-switcher-1">
        <button @click="colOpen = !colOpen" class="wx-products-list-v2-12">Columns ▾</button>
        <div v-if="colOpen" class="wx-products-list-v2-13">
          <button v-for="[k, label] in colDefs" :key="k" @click="cols = { ...cols, [k]: !cols[k] }" class="wx-products-list-v2-14">
            <span :style="{ color: cols[k] ? PTE_C.ink : 'transparent' }" class="wx-products-list-v2-15">✓</span>{{ label }}
          </button>
        </div>
      </div>
    </div>

    <!-- Requirement-groups strip (Epic E) -->
    <div v-if="reqGroups.length > 0" class="wx-products-list-v2-16">
      <span class="wx-products-list-v2-17">Requirement groups</span>
      <span v-for="(g, i) in reqGroups" :key="i" class="wx-products-list-v2-18">{{ g.name }} — pick 1 of {{ g.count }}</span>
      <span class="wx-products-list-v2-19">Buyers satisfy the requirement with any one member. Select 2+ Required items to create a group.</span>
    </div>

    <!-- Table -->
    <div class="wx-products-list-v2-20">
      <div :style="{ ...rowGrid, padding: '10px 20px', borderBottom: '1px solid ' + PTE_C.z200, background: PTE_C.z50 }">
        <span><input type="checkbox" :checked="allChecked" @change="toggleAll" class="wx-products-list-v2-21" /></span>
        <span class="wx-products-list-v2-head-cell">Product</span>
        <span v-if="cols.brand" class="wx-products-list-v2-head-cell">Brand</span>
        <span v-if="cols.source" class="wx-products-list-v2-head-cell">Source</span>
        <span v-if="cols.cat" class="wx-products-list-v2-head-cell">Category</span>
        <span v-if="cols.stock" class="wx-products-list-v2-head-cell">Stock</span>
        <span v-if="cols.deco" class="wx-products-list-v2-head-cell">Decoration</span>
        <span class="wx-products-list-v2-head-cell">Setting</span>
        <span v-if="cols.teams" class="wx-products-list-v2-head-cell">Teams</span>
        <span class="wx-products-list-v2-head-cell">Storefront</span>
        <span :style="{ ...headCell, textAlign: 'right' }">Youth / Adult</span>
        <span />
      </div>
      <template v-if="visible.length === 0">
        <div v-if="products.length === 0 && !anyFilter" class="wx-products-list-v2-22">
          <div class="wx-products-list-v2-23">
            <IconShirt :size="26" />
          </div>
          <div class="wx-products-list-v2-24">No products yet</div>
          <div class="wx-products-list-v2-25">
            Pull products from your saved designs and carts, or customize a new one, to start building this store.
          </div>
          <button type="button" @click="onAddProducts" class="wx-products-list-v2-26">+ Add Products</button>
        </div>
        <div v-else class="wx-products-list-v2-27">
          {{ anyFilter ? "No products match these filters." : "No products yet — added items appear here." }}
        </div>
      </template>
      <div v-for="p in visible" :key="p.id" :style="{ ...rowGrid, borderBottom: '1px solid ' + PTE_C.z100, minHeight: '48px', background: sel[p.id] ? PTE_C.z50 : '#fff' }">
        <span><input type="checkbox" :checked="!!sel[p.id]" @change="sel = { ...sel, [p.id]: !sel[p.id] }" class="wx-products-list-v2-21" /></span>
        <span :style="{ opacity: p.hidden ? 0.55 : 1 }" class="wx-products-list-v2-28">
          <PteThumb :product="p" :store="store" />
          <span class="wx-store-select-row-3">
            <button @click="titleClick(p)" class="wx-products-list-v2-29"
              @mouseenter="$event.currentTarget.style.color = PTE_C.redInk" @mouseleave="$event.currentTarget.style.color = PTE_C.ink">{{ p.title }}</button>
            <span class="wx-products-list-v2-30">
              <span v-if="pteLockState(p, store) !== 'none'" :title="PTE_LOCK_TIPS[pteLockState(p, store)]" :style="{ color: pteLockState(p, store) === 'full' ? PTE_C.redInk : PTE_C.z500 }" class="wx-products-list-v2-31"><IconLock :size="11" :style="{ strokeWidth: 2 }" /></span>
              <span class="wx-products-list-v2-32">{{ p.subtitle || p.sku || metaOf(p).source }}</span>
              <span v-if="p.group" class="wx-products-list-v2-33">{{ p.group }}</span>
              <span v-if="p.teamSetting === 'team-required' && p.optOut" class="wx-products-list-v2-34">OPT-OUT OK</span>
            </span>
          </span>
        </span>
        <span v-if="cols.brand"><span :style="pteChip(metaOf(p).brand === 'Prolook' ? PTE_C.ink : PTE_C.z100, metaOf(p).brand === 'Prolook' ? '#fff' : PTE_C.z700)">{{ metaOf(p).brand.toUpperCase() }}</span></span>
        <span v-if="cols.source"><span :style="pteChip(PTE_C.z100, PTE_C.z700)">{{ pteSourceBadge(p).toUpperCase() }}</span></span>
        <span v-if="cols.cat" class="wx-products-list-v2-35">{{ p.storeCategory || metaOf(p).category }}<span v-if="p.storeSubcategory" class="wx-products-list-v2-36"> · {{ p.storeSubcategory }}</span></span>
        <span v-if="cols.stock"><span :style="pteChip(stockMeta(p)[1], stockMeta(p)[2])">{{ stockMeta(p)[0] }}</span></span>
        <span v-if="cols.deco"><span v-if="metaOf(p).deco === 'na'" class="wx-products-list-v2-37">—</span><span v-else :style="pteChip(decoOf(p).bg, decoOf(p).ink, { display: 'inline-flex', alignItems: 'center', gap: '5px' })"><span :style="{ background: decoOf(p).dot }" class="wx-products-list-v2-38" />{{ decoOf(p).label }}</span></span>
        <span><span :style="pteChip(setMeta(p)[1], setMeta(p)[2], p.teamSetting === 'fan-gear' || !p.teamSetting ? { border: '1px solid ' + PTE_C.z200 } : null)">{{ setMeta(p)[0] }}</span></span>
        <span v-if="cols.teams" class="wx-products-list-v2-35">{{ teamsText(p) }}</span>
        <span>
          <button @click="onUpdateProduct({ ...p, hidden: !p.hidden }); onToast && onToast(p.hidden ? `&quot;${p.title}&quot; is visible on the storefront` : `&quot;${p.title}&quot; hidden from the storefront — orders, category and lock state are kept`);"
            :title="p.hidden ? 'Hidden from the storefront — click to show' : 'Visible on the storefront — click to hide'"
            class="wx-products-list-v2-39">
            <span :style="{ background: p.hidden ? PTE_C.z300 : PTE_C.ok }" class="wx-products-list-v2-40">
              <span :style="{ left: p.hidden ? '2px' : '15px' }" class="wx-products-list-v2-41" />
            </span>
            <span :style="{ color: p.hidden ? PTE_C.z500 : PTE_C.ok }" class="wx-products-list-v2-42">{{ p.hidden ? "Hidden" : "Visible" }}</span>
          </button>
        </span>
        <span class="wx-products-list-v2-43">
          {{ ptePriceText(p) }}
          <span v-if="p.erode != null" class="wx-products-list-v2-44">Margin −${{ Number(p.erode).toFixed(2) }}</span>
        </span>
        <span class="wx-products-list-v2-45">
          <button v-if="metaOf(p).decoratable" title="Edit decoration in the Image Editor" @click="onOpenEditor ? onOpenEditor(p.id) : onOpenImages(p.id)" class="wx-products-list-v2-46">✎</button>
          <button @click="menuId = menuId === p.id ? null : p.id" :style="{ background: menuId === p.id ? PTE_C.z100 : 'none' }" class="wx-products-list-v2-47">⋯</button>
          <div v-if="menuId === p.id" class="wx-products-list-v2-48">
            <button v-for="(mi, i) in menuItemsFor(p)" :key="i" :disabled="mi.disabled" @click="menuId = null; mi.act();" :style="{ color: mi.disabled ? PTE_C.z300 : mi.danger ? PTE_C.redInk : PTE_C.z800, cursor: mi.disabled ? 'default' : 'pointer' }" class="wx-products-list-v2-49">
              {{ mi.label }}
              <span v-if="mi.note" class="wx-products-list-v2-50">{{ mi.note }}</span>
            </button>
          </div>
        </span>
      </div>
      <div class="wx-products-list-v2-51">
        <span>Showing 1–{{ visible.length }} of {{ visible.length }}</span>
        <span>List virtualizes past 50 rows — pagination appears at 100+</span>
      </div>
    </div>

    <!-- Bulk actions bar -->
    <div v-if="selIds.length > 0" class="wx-products-list-v2-52">
      <span class="wx-team-canvas-view-10">{{ selIds.length }} selected</span>
      <span class="wx-products-list-v2-53" />
      <button @click="bulkOpen = true" :title="lockedSel.length ? lockedSel.length + ' locked item' + (lockedSel.length === 1 ? '' : 's') + ' will be excluded' : 'Bulk price selected'" :style="bulkBtn('primary')">Bulk price{{ lockedSel.length ? ` (${selIds.length - lockedSel.length} of ${selIds.length})` : "" }}</button>
      <button @click="onToast && onToast('Team assignment updated for ' + selIds.length + ' products'); sel = {};" :style="bulkBtn()">Assign to teams</button>
      <button v-if="!INT || multiSource" :disabled="decoSel.length === 0" @click="decorateSelected" title="Batch decoration via the Image Editor zone map" :style="{ ...bulkBtn(), ...(decoSel.length === 0 ? { opacity: .4, cursor: 'default' } : { borderColor: PTE_C.red, color: '#ffb3ae' }) }">Decorate selected ({{ decoSel.length }})</button>
      <button v-if="reqSel.length >= 2" @click="groupSelected" :style="bulkBtn()">Group as requirement</button>
      <button v-if="INT && multiSource" @click="saveSelectedToVault" :style="bulkBtn()">Save to Vault</button>
      <button @click="deleteSelected" :style="{ ...bulkBtn(), color: '#ff9d96' }">Delete</button>
    </div>

    <EditProductDrawer
      :open="!!editingProduct"
      :product="editingProduct"
      :store="store"
      :on-close="() => (editingId = null)"
      :on-save="(updated) => { onUpdateProduct && onUpdateProduct(updated); editingId = null; }"
      :on-delete="() => { if (editingProduct) { const p = editingProduct; editingId = null; deleting = p; } }" />

    <BulkPricingModal
      :open="bulkOpen"
      :store="store"
      :draft-products="selProds.length ? selProds : visible.filter((p) => !p.isBundle)"
      :on-close="() => (bulkOpen = false)"
      :on-apply="applyBulk" />

    <ProductDeleteModal
      :product="deleting"
      :store="store"
      :on-close="() => (deleting = null)"
      :on-confirm="() => { if (deleting) { onRemove(deleting.id); onToast && onToast(`&quot;${deleting.title}&quot; deleted`); } deleting = null; }"
      :on-go-to-orders="goToOrders" />
  </div>
</template>

<script>
// Vue conversion of ProductsListV2 (workspace asset 28, pulled forward for
// phase 9) — products list V2, table at scale (Epic A): search, faceted
// filters, column control, requirement groups, row menus, bulk actions.
// The original's unused `pillStyle`/`cntStyle` helpers are not carried.
// INT branches carry the workspace-app-integrated.jsx fork: multi-source
// columns/facets, Save to Vault, and the compact facet-pill styling.
import { IconShirt, IconLock } from "../icons.js";
import { INTEGRATION } from "../integration.js";
import { pteMeta, pteLockState, pteSourceBadge, pteChip, ptePriceText, pteHasActiveTM, PTE_C, PTE_DECO, PTE_LOCK_TIPS } from "./pte-shared.js";
import PteThumb from "./PteThumb.vue";
import EditProductDrawer from "./EditProductDrawer.vue";
import BulkPricingModal from "./BulkPricingModal.vue";
import ProductDeleteModal from "./ProductDeleteModal.vue";

export default {
  name: "WxProductsListV2",
  components: { IconShirt, IconLock, PteThumb, EditProductDrawer, BulkPricingModal, ProductDeleteModal },
  props: { products: {}, store: {}, multiSource: {}, onPublish: {}, onUnpublish: {}, onSendForApproval: {}, onRemove: Function, onAddProducts: Function, onCreateBundle: Function, onUpdateProduct: Function, onBulkPrice: {}, onOpenImages: Function, onOpenEditor: {}, onDecorateBatch: Function, onPatchStore: Function, onToast: {} },
  data() {
    return {
      q: "",
      deleting: null, // product pending delete confirmation
      sel: {},
      menuId: null,
      colOpen: false,
      editingId: null,
      bulkOpen: false,
      cols: INTEGRATION.on
        ? (this.multiSource
          ? { brand: true, source: true, cat: true, stock: true, deco: true, teams: false }
          : { brand: false, source: false, cat: true, stock: false, deco: false, teams: true })
        : { brand: false, source: true, cat: true, stock: false, deco: true, teams: true },
      facets: { brand: "All", source: "All", cat: "All", stock: "All", deco: "All", set: "All", vis: "All" },
      PTE_C, PTE_LOCK_TIPS,
      INT: INTEGRATION.on,
    };
  },
  computed: {
    reqGroups() { return this.store.reqGroups || []; },
    filtered() { return this.products.filter((p) => this.match(p)); },
    visible() { return this.filtered; },
    anyFilter() { return !!this.q || Object.values(this.facets).some((v) => v !== "All"); },
    total() { return this.products.length; },
    presentCats() { return Array.from(new Set(this.products.map((p) => p.storeCategory || pteMeta(p).category))); },
    facetDefs() {
      if (this.INT) {
        return [
          this.multiSource && { k: "brand", label: "Brand", opts: ["All", "Marucci", "Victus", "Prolook"] },
          this.multiSource && { k: "source", label: "Source", opts: ["All", "Prolook custom", "Marucci stock", "Decorated stock", "External customizer"] },
          { k: "cat", label: "Category", opts: ["All"].concat(this.presentCats) },
          this.multiSource && { k: "stock", label: "Stock", opts: ["All", "In stock", "Out of stock", "N/A (made to order)"] },
          this.multiSource && { k: "deco", label: "Decoration", opts: ["All", "Not decorated", "Render pending", "Art: Draft", "Art: Submitted", "Art: Approved", "Art: Rejected"] },
          { k: "set", label: "Setting", opts: ["All", "Team Required", "Team Supplied", "Fan Gear"] },
          { k: "vis", label: "Visibility", opts: ["All", "Visible", "Hidden"] },
        ].filter(Boolean);
      }
      return [
        { k: "cat", label: "Category", opts: ["All"].concat(this.presentCats) },
        { k: "deco", label: "Decoration", opts: ["All", "Not decorated", "Render pending", "Art: Draft", "Art: Submitted", "Art: Approved", "Art: Rejected"] },
        { k: "set", label: "Setting", opts: ["All", "Team Required", "Team Supplied", "Fan Gear"] },
        { k: "vis", label: "Visibility", opts: ["All", "Visible", "Hidden"] },
      ].filter(Boolean);
    },
    colDefs() {
      if (this.INT) {
        return [
          this.multiSource && ["brand", "Brand"], this.multiSource && ["source", "Source"], ["cat", "Category"],
          this.multiSource && ["stock", "Stock"], this.multiSource && ["deco", "Decoration"], ["teams", "Teams"],
        ].filter(Boolean);
      }
      return [["cat", "Category"], ["deco", "Decoration"], ["teams", "Teams"]];
    },
    gridCols() {
      const cols = this.cols;
      return ["36px", "minmax(230px,1.6fr)", cols.brand && "minmax(86px,.7fr)", cols.source && "minmax(112px,.9fr)", cols.cat && "minmax(90px,.8fr)", cols.stock && "minmax(96px,.8fr)", cols.deco && "minmax(120px,1fr)", "minmax(100px,.9fr)", cols.teams && "minmax(96px,.8fr)", "minmax(96px,.8fr)", "minmax(100px,.9fr)", "76px"].filter(Boolean).join(" ");
    },
    rowGrid() { return { display: "grid", gridTemplateColumns: this.gridCols, gap: "14px", alignItems: "center", padding: "7px 20px" }; },
    headCell() { return { fontSize: "10.5px", fontWeight: 700, letterSpacing: ".8px", textTransform: "uppercase", color: PTE_C.z400 }; },
    selIds() { return this.visible.filter((p) => this.sel[p.id]).map((p) => p.id); },
    selProds() { return this.visible.filter((p) => this.sel[p.id]); },
    decoSel() { return this.selProds.filter((p) => pteMeta(p).decoratable); },
    reqSel() { return this.selProds.filter((p) => p.teamSetting === "team-required"); },
    allChecked() { return this.visible.length > 0 && this.visible.every((p) => this.sel[p.id]); },
    editingProduct() { return this.products.find((p) => p.id === this.editingId) || null; },
    lockedSel() { return this.selProds.filter((p) => pteLockState(p, this.store) === "full"); },
    hasActiveTM() { return pteHasActiveTM(this.store); },
  },
  methods: {
    pteLockState, pteSourceBadge, pteChip, ptePriceText,
    metaOf: pteMeta,
    setFacet(k, v) { this.facets = { ...this.facets, [k]: v }; },
    match(p) {
      const m = pteMeta(p);
      const { q, facets } = this;
      if (q && !((p.title || "") + " " + (p.subtitle || "") + " " + (p.sku || "")).toLowerCase().includes(q.toLowerCase())) return false;
      if (facets.brand !== "All" && m.brand !== facets.brand) return false;
      if (facets.source !== "All" && m.source !== facets.source) return false;
      if (facets.cat !== "All" && (p.storeCategory || m.category) !== facets.cat) return false;
      if (facets.stock !== "All" && ({ "In stock": "in", "Out of stock": "out", "N/A (made to order)": "na" })[facets.stock] !== m.stock) return false;
      if (facets.deco !== "All") {
        const dm = { "Not decorated": "none", "Render pending": "render", "Art: Draft": "draft", "Art: Submitted": "submitted", "Art: Approved": "approved", "Art: Rejected": "rejected" };
        if (dm[facets.deco] !== m.deco) return false;
      }
      if (facets.set !== "All" && ({ "Team Required": "team-required", "Team Supplied": "team-supplied", "Fan Gear": "fan-gear" })[facets.set] !== (p.teamSetting || "fan-gear")) return false;
      if (facets.vis !== "All" && (facets.vis === "Hidden") !== !!p.hidden) return false;
      return true;
    },
    decoOf(p) { return PTE_DECO[pteMeta(p).deco] || PTE_DECO.na; },
    setMeta(p) { return { "team-required": ["REQUIRED", PTE_C.ink, "#fff"], "team-supplied": ["SUPPLIED", PTE_C.z100, PTE_C.z700], "fan-gear": ["FAN GEAR", "#fff", PTE_C.z500] }[p.teamSetting || "fan-gear"]; },
    stockMeta(p) {
      const m = pteMeta(p);
      return m.stock === "in" ? ["In stock", PTE_C.okBg, PTE_C.ok] : m.stock === "out" ? [(this.store.oosTreatment || "hidden") === "hidden" ? "Out · hidden" : "Out of stock", PTE_C.z800, "#fff"] : ["Made to order", PTE_C.z50, PTE_C.z400];
    },
    teamsText(p) { return p.teams || (p.rosters && p.rosters.length ? p.rosters.length + (p.rosters.length === 1 ? " team" : " teams") : "Available league-wide"); },
    menuItemsFor(p) {
      const m = pteMeta(p);
      const menuItems = [];
      menuItems.push({ label: "Update Product", act: () => (this.editingId = p.id) });
      if (this.hasActiveTM) menuItems.push({ label: "Send for Approval", note: "Optional — reviewed by this store's team manager", act: () => this.onSendForApproval && this.onSendForApproval(p.id) });
      if (!this.INT || this.multiSource) menuItems.push({ label: "Images & decoration", act: () => this.onOpenImages(p.id) });
      if ((!this.INT || this.multiSource) && m.decoratable) menuItems.push({ label: "Open Image Editor", act: () => this.onOpenEditor && this.onOpenEditor(p.id) });
      if (p.teamSetting === "team-required") menuItems.push({ label: "Allow opt-out: " + (p.optOut ? "On" : "Off"), note: "“I already own this” counts as satisfied", act: () => { this.onUpdateProduct({ ...p, optOut: !p.optOut }); this.onToast && this.onToast(p.optOut ? "Opt-out disabled" : "Opt-out enabled — counts as satisfied in required-gear tracking"); } });
      if (this.INT && this.multiSource) menuItems.push({ label: "Save to Vault", note: "Carries source, brand, decoration record", act: () => { this.saveToVault([p]); this.onToast && this.onToast("Saved “" + p.title + "” to Product Vault"); } });
      menuItems.push({ label: "Delete", danger: true, act: () => (this.deleting = p) });
      return menuItems;
    },
    selArrow(active) { return "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22%3E%3Cpath d=%22M1 1l4 4 4-4%22 stroke=%22" + (active ? "%23fff" : "%23666") + "%22 fill=%22none%22 stroke-width=%221.5%22/%3E%3C/svg%3E')"; },
    facetStyle(active) {
      if (this.INT) return { appearance: "none", "-webkit-appearance": "none", border: "1px solid " + (active ? PTE_C.ink : PTE_C.z300), background: (active ? PTE_C.ink : "#fff") + " " + this.selArrow(active) + " no-repeat right 10px center", color: active ? "#fff" : PTE_C.z700, borderRadius: "999px", padding: "0 30px 0 12px", height: "32px", boxSizing: "border-box", fontSize: "12.5px", fontWeight: 600, fontFamily: "inherit", cursor: "pointer" };
      return { appearance: "none", "-webkit-appearance": "none", border: "1px solid " + (active ? PTE_C.ink : PTE_C.z300), background: (active ? PTE_C.ink : "#fff") + " " + this.selArrow(active) + " no-repeat right 10px center", color: active ? "#fff" : PTE_C.z700, borderRadius: "999px", padding: "8px 30px 8px 12px", fontSize: "12.5px", fontWeight: 600, fontFamily: "inherit", cursor: "pointer" };
    },
    bulkBtn(kind) { return { background: kind === "primary" ? "#fff" : "transparent", color: kind === "primary" ? PTE_C.ink : "#fff", border: kind === "primary" ? "0" : "1px solid rgba(255,255,255,.25)", borderRadius: "6px", padding: "8px 13px", fontSize: "12px", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }; },
    toggleAll() {
      const next = { ...this.sel };
      const allChecked = this.allChecked;
      this.visible.forEach((p) => { next[p.id] = !allChecked; });
      this.sel = next;
    },
    groupSelected() {
      const name = pteMeta(this.reqSel[0]).category === "Bags" ? "Bag" : "Gear";
      const tag = name + " · 1 of " + this.reqSel.length;
      const ids = new Set(this.reqSel.map((p) => p.id));
      this.onPatchStore({
        products: this.products.map((p) => ids.has(p.id) ? { ...p, group: tag } : p),
        reqGroups: [...this.reqGroups, { name, count: this.reqSel.length }],
      });
      this.sel = {};
      this.onToast && this.onToast("Requirement group created — buyers pick 1 of " + this.reqSel.length);
    },
    decorateSelected() {
      if (!this.decoSel.length) return;
      this.onDecorateBatch(this.decoSel.map((p) => ({ fromStore: true, id: p.id, title: p.title, photo: p.photo, brand: pteMeta(p).brand, category: pteMeta(p).category, ok: pteMeta(p).category !== "Hard goods" })));
      this.sel = {};
    },
    deleteSelected() {
      const ok = this.selProds.filter((p) => pteLockState(p, this.store) !== "full");
      const blockedN = this.selProds.length - ok.length;
      ok.forEach((p) => this.onRemove(p.id));
      this.sel = {};
      this.onToast && this.onToast(ok.length + " deleted" + (blockedN ? " — " + blockedN + " with orders kept (cancel their orders first)" : ""));
    },
    applyBulk(ids, profit) {
      this.onBulkPrice && this.onBulkPrice(ids, profit);
      this.bulkOpen = false;
      if (this.multiSource) this.onToast && this.onToast(this.INT ? "Bulk pricing applied — 1 held at MAP floor $24.00" : "Bulk pricing applied — 1 held at MAP floor $24.00; published prices stay frozen");
      this.sel = {};
    },
    titleClick(p) {
      if (this.INT) { this.multiSource ? this.onOpenImages(p.id) : (this.editingId = p.id); return; }
      pteMeta(p).deco !== "na" ? this.onOpenImages(p.id) : (this.editingId = p.id);
    },
    saveToVault(arr) {
      window.__vaultItems = window.__vaultItems || [];
      arr.forEach((p) => {
        const m = pteMeta(p);
        window.__vaultItems.push({ id: "v-" + p.id + "-" + Date.now(), title: p.title, brand: m.brand, source: m.source, photo: p.photo, category: m.category, deco: (this.store.teamName || "Team") + " mark · Left chest 3.5in · Embroidery · " + (m.deco === "approved" ? "Approved" : "Art " + m.deco), used: "This store" });
      });
    },
    saveSelectedToVault() {
      this.saveToVault(this.selProds);
      this.onToast && this.onToast(this.selIds.length + " saved to Product Vault");
      this.sel = {};
    },
    goToOrders() { this.deleting = null; window.__goToPendingOrder && window.__goToPendingOrder(); },
  },
};
</script>
