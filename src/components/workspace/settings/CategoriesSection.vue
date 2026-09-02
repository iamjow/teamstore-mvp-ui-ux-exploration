<template>
  <div>
    <h3 class="wx-general-info-1">Product Categories</h3>
    <p class="wx-tmaccess-section-1">Workspace defaults applied to every store — stores can override. Categories and subcategories appear as dropdowns when editing a store product; Vault items are not categorized here.</p>
    <div class="wx-categories-section-1">
      <input :value="newCat" @input="newCat = $event.target.value" @keydown="(e) => { if (e.key === 'Enter') addCat(); }" placeholder="New category name" class="wx-categories-section-2" />
      <Button variant="secondary" :disabled="!newCat.trim()" @click="addCat">Add Category</Button>
    </div>
    <div class="wx-access-apply-form-11">
      <div v-for="c in cats" :key="c.id" class="wx-product-images-view-18">
        <div class="wx-categories-section-3">
          <span class="wx-products-list-v2-28">
            <span class="wx-step1-basics-3">{{ c.name }}</span>
            <span class="wx-categories-section-4">{{ productCount(c.name) }} product{{ productCount(c.name) === 1 ? "" : "s" }}</span>
          </span>
          <button type="button" title="Delete category" @click="deleteTarget = c; reassignTo = (cats.find((x) => x.id !== c.id) || {}).name || '';" class="wx-categories-section-5"><IconTrash :size="14" /></button>
        </div>
        <div class="wx-categories-section-6">Subcategories</div>
        <div class="wx-categories-section-7">
          <span v-if="c.subs.length === 0" class="wx-store-select-row-5">None yet</span>
          <span v-for="s in c.subs" :key="s" class="wx-categories-section-8">
            {{ s }}
            <button type="button" @click="removeSub(c.id, s)" :title="'Remove ' + s" class="wx-categories-section-9">×</button>
          </span>
        </div>
        <div class="wx-loading-overlay-2">
          <input :value="newSub[c.id] || ''" @input="newSub = { ...newSub, [c.id]: $event.target.value }" @keydown="(e) => { if (e.key === 'Enter') addSub(c.id); }" placeholder="Add subcategory" class="wx-categories-section-10" />
          <button type="button" @click="addSub(c.id)" class="wx-categories-section-11">Add</button>
        </div>
      </div>
    </div>
    <Modal :open="!!deleteTarget" :on-close="() => (deleteTarget = null)" :width="480">
      <div class="wx-archive-store-modal-1">
        <h2 class="wx-tmaccess-section-19">Delete “{{ deleteTarget && deleteTarget.name }}”?</h2>
        <template v-if="deleteTarget && productCount(deleteTarget.name) > 0">
          <p class="wx-general-info-50">
            {{ productCount(deleteTarget.name) }} product{{ productCount(deleteTarget.name) === 1 ? " uses" : "s use" }} this category. Choose where they go:
          </p>
          <select @change="reassignTo = $event.target.value" class="wx-categories-section-12">
            <option v-for="c in cats.filter((c) => c.id !== deleteTarget.id)" :key="c.id" :value="c.name" :selected="c.name === reassignTo">Reassign to {{ c.name }}</option>
            <option value="" :selected="reassignTo === ''">Leave uncategorized</option>
          </select>
        </template>
        <p v-else class="wx-general-info-50">No products use this category{{ deleteTarget && deleteTarget.subs.length > 0 ? " — its " + deleteTarget.subs.length + " subcategor" + (deleteTarget.subs.length === 1 ? "y" : "ies") + " will be removed with it" : "" }}. This can't be undone.</p>
      </div>
      <div class="wx-archive-store-modal-8">
        <Button variant="secondary" @click="deleteTarget = null">Cancel</Button>
        <Button variant="primary" @click="confirmDelete">Delete Category</Button>
      </div>
    </Modal>
    <div v-if="toast" class="wx-tmaccess-section-20">{{ toast }}</div>
  </div>
</template>

<script>
// Vue conversion of CategoriesSection (workspace asset 28) — 3.3 product
// categories & subcategories (workspace defaults). State persists on
// window.__prodCats, matching the original's cross-mount bridge (seeded by
// workspace-globals.js at module scope, like the React asset-28 module).
import "./workspace-globals.js";
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import { IconTrash } from "../icons.js";

export default {
  name: "WxCategoriesSection",
  components: { Modal, Button, IconTrash },
  props: { stores: {} },
  data() {
    return {
      cats: window.__prodCats.map((c) => ({ ...c, subs: c.subs.slice() })),
      newCat: "",
      newSub: {},
      deleteTarget: null,
      reassignTo: "",
      toast: null,
    };
  },
  watch: {
    toast(v) {
      clearTimeout(this._toastTimer);
      if (!v) return;
      this._toastTimer = setTimeout(() => (this.toast = null), 2600);
    },
  },
  beforeUnmount() {
    clearTimeout(this._toastTimer);
  },
  methods: {
    sync(next) { window.__prodCats = next; this.cats = next; },
    productCount(catName) {
      let n = 0;
      (this.stores || []).forEach((s) => (s.products || []).forEach((p) => { if (p.storeCategory === catName) n++; }));
      return n;
    },
    addCat() {
      const name = this.newCat.trim();
      if (!name || this.cats.some((c) => c.name.toLowerCase() === name.toLowerCase())) return;
      this.sync([...this.cats, { id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name, subs: [] }]);
      this.newCat = ""; this.toast = "Category “" + name + "” created";
    },
    addSub(cid) {
      const name = (this.newSub[cid] || "").trim();
      if (!name) return;
      this.sync(this.cats.map((c) => c.id === cid ? (c.subs.some((x) => x.toLowerCase() === name.toLowerCase()) ? c : { ...c, subs: [...c.subs, name] }) : c));
      this.newSub = { ...this.newSub, [cid]: "" };
    },
    removeSub(cid, sub) { this.sync(this.cats.map((c) => c.id === cid ? { ...c, subs: c.subs.filter((x) => x !== sub) } : c)); },
    confirmDelete() {
      if (!this.deleteTarget) return;
      const n = this.productCount(this.deleteTarget.name);
      this.sync(this.cats.filter((c) => c.id !== this.deleteTarget.id));
      this.toast = n > 0
        ? ("“" + this.deleteTarget.name + "” deleted — " + n + " product" + (n === 1 ? "" : "s") + " reassigned to “" + (this.reassignTo || "Uncategorized") + "”")
        : ("“" + this.deleteTarget.name + "” deleted");
      this.deleteTarget = null; this.reassignTo = "";
    },
  },
};
</script>
