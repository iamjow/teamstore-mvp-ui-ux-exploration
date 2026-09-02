<template>
  <div class="wx-my-carts-1">
    <div class="wx-league-settings-16">
      <div>
        <button @click="onClose" class="wx-my-carts-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          Back to store
        </button>
        <h1 class="wx-my-carts-3">MY CARTS</h1>
      </div>
      <div class="wx-feature-gate-7">
        <div ref="sortRef" class="wx-store-switcher-1">
          <button @click="sortOpen = !sortOpen" class="wx-my-carts-4">
            <span class="wx-create-group-modal-7">Sort by</span>
            <span class="wx-roster-player-table-16">{{ sort }}</span>
            <IconChevron :size="14" />
          </button>
          <div v-if="sortOpen" class="wx-my-carts-5">
            <div v-for="o in SORT_OPTIONS" :key="o" @click="sort = o; sortOpen = false;" :style="{ background: sort === o ? '#fafafb' : 'transparent' }" class="wx-store-card-21"
              @mouseenter="$event.currentTarget.style.background = '#fafafb'"
              @mouseleave="$event.currentTarget.style.background = sort === o ? '#fafafb' : 'transparent'">{{ o }}</div>
          </div>
        </div>
        <input
          :value="search"
          @input="search = $event.target.value"
          placeholder="Keyword search"
          class="wx-my-carts-6" />
      </div>
    </div>

    <div>
      <!-- Column headers -->
      <div class="wx-my-carts-7">
        <div>DATE/TIME</div>
        <div class="wx-overview-dashboard-29">CART NAME</div>
        <div class="wx-overview-dashboard-29">QUANTITY</div>
        <div class="wx-overview-dashboard-29">TOTAL</div>
        <div class="wx-overview-dashboard-29">ACTIONS</div>
      </div>
      <div v-if="visible.length === 0" class="wx-my-carts-8">
        No carts match your search.
      </div>
      <template v-else>
        <CartRow v-for="c in visible" :key="c.id" :cart="c"
          :on-favorite="(v) => setFavorite(c.id, v)"
          :on-load="() => { onLoadCart(c); toast = `Loaded &quot;${c.name}&quot;`; }"
          :on-add-to-store="() => (addModalCart = c)"
          :on-delete="() => remove(c.id)" />
      </template>
    </div>

    <AddCartToStoreModal
      :open="!!addModalCart"
      :cart="addModalCart"
      :carts="carts"
      :stores="stores"
      :default-store-id="activeStoreId"
      :on-close="() => (addModalCart = null)"
      :on-confirm="(payload) => {
        addModalCart = null;
        onAddToStore && onAddToStore(payload);
      }" />

    <Toast :message="toast" :on-done="() => (toast = null)" />
  </div>
</template>

<script>
// Vue conversion of MyCarts (workspace asset 24) — the "Add From Cart"
// picker, reached from the Add Product modal → "Add From Cart". The
// original's unused `tab` state is kept declared.
import Toast from "../../components/workspace/Toast.vue";
import { IconChevron } from "../../components/workspace/icons.js";
import CartRow from "../../components/workspace/carts/CartRow.vue";
import AddCartToStoreModal from "../../components/workspace/carts/AddCartToStoreModal.vue";

const SAMPLE_CARTS = [
{
  id: "c1", date: "March 2, 2026", time: "10:05 MST",
  name: "SKU Item Test", qty: 3, total: 156.00,
  statuses: ["rework", "active"], favorite: false,
},
{
  id: "c2", date: "May 21, 2026", time: "14:52 MST",
  name: "Test", qty: 0, total: 0,
  statuses: [], favorite: false,
},
{
  id: "c3", date: "May 21, 2026", time: "14:20 MST",
  name: "Test Team Store", qty: 2, total: 178.90,
  statuses: ["active"], favorite: false,
},
{
  id: "c4", date: "April 14, 2026", time: "09:31 MST",
  name: "Carlsbad Hoyas — Jersey + Hat Bundle", qty: 12, total: 624.00,
  statuses: ["active"], favorite: true,
},
{
  id: "c5", date: "April 02, 2026", time: "16:12 MST",
  name: "Spring Practice Tees", qty: 8, total: 312.50,
  statuses: [], favorite: false,
}];

const SORT_OPTIONS = ["None", "Newest", "Oldest", "Total (High → Low)", "Total (Low → High)"];

export default {
  name: "WxMyCarts",
  components: { Toast, IconChevron, CartRow, AddCartToStoreModal },
  props: { onClose: Function, onLoadCart: Function, onAddToStore: {}, stores: { default: () => [] }, activeStoreId: {} },
  data() {
    return {
      tab: "saved",
      carts: SAMPLE_CARTS,
      sort: "None",
      search: "",
      toast: null,
      sortOpen: false,
      addModalCart: null,
      SORT_OPTIONS,
    };
  },
  computed: {
    visible() {
      let arr = this.carts.filter((c) => c.name.toLowerCase().includes(this.search.toLowerCase()));
      if (this.sort === "Newest") arr = [...arr].sort((a, b) => new Date(b.date) - new Date(a.date));
      if (this.sort === "Oldest") arr = [...arr].sort((a, b) => new Date(a.date) - new Date(b.date));
      if (this.sort === "Total (High → Low)") arr = [...arr].sort((a, b) => b.total - a.total);
      if (this.sort === "Total (Low → High)") arr = [...arr].sort((a, b) => a.total - b.total);
      return arr;
    },
  },
  mounted() {
    this._h = (e) => { if (this.$refs.sortRef && !this.$refs.sortRef.contains(e.target)) this.sortOpen = false; };
    document.addEventListener("mousedown", this._h);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._h);
  },
  methods: {
    setFavorite(id, v) { this.carts = this.carts.map((c) => c.id === id ? { ...c, favorite: v } : c); },
    remove(id) { this.carts = this.carts.filter((c) => c.id !== id); },
  },
};
</script>
