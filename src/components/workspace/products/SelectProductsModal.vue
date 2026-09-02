<template>
  <Modal :open="open" :on-close="onClose" :width="780">
    <div class="wx-select-products-modal-1">
      <div class="wx-panel-2">
        <h3 class="wx-select-products-modal-2">Select Products</h3>
        <button @click="onClose" class="wx-step3-products-13">
          <IconX :size="20" />
        </button>
      </div>

      <!-- Search -->
      <div class="wx-my-logos-modal-12">
        <span class="wx-create-bundle-section-21">
          <IconSearch :size="16" />
        </span>
        <input
          :value="search"
          @input="search = $event.target.value"
          placeholder="Find products"
          class="wx-create-bundle-section-22" />
      </div>

      <!-- Filter chips -->
      <div class="wx-select-products-modal-3">
        <button v-for="c in filterChips" :key="c.id" @click="filter = c.id" :style="{ background: filter === c.id ? '#0e0e10' : '#fff', color: filter === c.id ? '#fff' : '#0e0e10', border: `1px solid ${filter === c.id ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '999px' }" class="wx-select-products-modal-4">
          {{ c.label }}
        </button>
      </div>
    </div>

    <!-- List -->
    <div class="wx-select-products-modal-5">
      <div v-if="filtered.length === 0" class="wx-select-products-modal-6">
        No products match.
      </div>
      <template v-else>
        <div v-for="p in filtered"
          :key="p.id"
          @click="toggle(p.id)"
          :style="{ border: '1px solid #ececf0', borderRadius: '8px', background: localIds.includes(p.id) ? '#f6fbf8' : '#fff', borderColor: localIds.includes(p.id) ? '#bfe5d0' : '#ececf0' }" class="wx-select-products-modal-7">
          <ProductMiniThumb :product="p" :store="store" :size="44" />
          <div class="wx-manage-store-workspace-4">
            <div class="wx-picker-card-2">{{ p.title || "Untitled" }}</div>
            <div class="wx-picker-card-3">
              <SettingPill :team-setting="p.teamSetting" small />
            </div>
          </div>
          <span :style="{ borderRadius: '50%', border: `1.5px solid ${localIds.includes(p.id) ? '#1f9d55' : '#d4d4d8'}`, background: localIds.includes(p.id) ? '#1f9d55' : '#fff' }" class="wx-group-store-select-row-5">
            <IconCheck v-if="localIds.includes(p.id)" :size="14" :style="{ color: '#fff', strokeWidth: 3 }" />
          </span>
        </div>
      </template>
    </div>

    <!-- Footer -->
    <div class="wx-select-products-modal-8">
      <div class="wx-cross-store-pending-18">
        {{ localIds.length }} {{ localIds.length === 1 ? "product" : "products" }} selected
      </div>
      <button
        @click="onConfirm(localIds)"
        class="wx-select-products-modal-9">
        Add to Bundle
      </button>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of SelectProductsModal (workspace asset 21) — full product
// picker. Incoming selection re-syncs whenever the modal is (re)opened.
import Modal from "../Modal.vue";
import { IconX, IconSearch, IconCheck } from "../icons.js";
import ProductMiniThumb from "./ProductMiniThumb.vue";
import SettingPill from "./SettingPill.vue";

export default {
  name: "WxSelectProductsModal",
  components: { Modal, IconX, IconSearch, IconCheck, ProductMiniThumb, SettingPill },
  props: { open: {}, store: {}, products: {}, initialSelectedIds: {}, onClose: Function, onConfirm: Function },
  data() {
    return { localIds: this.initialSelectedIds || [], filter: "all", search: "" };
  },
  computed: {
    filtered() {
      const q = this.search.trim().toLowerCase();
      return this.products.filter((p) => {
        if (q && !(p.title || "").toLowerCase().includes(q)) return false;
        if (this.filter === "team-required" && p.teamSetting !== "team-required") return false;
        if (this.filter === "team-supplied" && p.teamSetting !== "team-supplied") return false;
        return true;
      });
    },
    filterChips() {
      return [
        { id: "all", label: "All" },
        { id: "team-required", label: "Team Required" },
        { id: "team-supplied", label: "Team Supplied" },
      ];
    },
  },
  watch: {
    // Sync incoming selection whenever the modal is (re)opened.
    open() { this.seed(); },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() {
      if (this.open) {
        this.localIds = this.initialSelectedIds || [];
        this.search = "";
        this.filter = "all";
      }
    },
    toggle(id) {
      this.localIds = this.localIds.includes(id) ? this.localIds.filter((x) => x !== id) : [...this.localIds, id];
    },
  },
};
</script>
