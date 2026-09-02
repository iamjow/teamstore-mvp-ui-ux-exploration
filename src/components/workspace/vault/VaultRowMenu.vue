<template>
  <button ref="btn" type="button" aria-label="Item actions" aria-haspopup="menu" :aria-expanded="open" @click="toggle" :style="{ borderRadius: '6px', border: '1px solid ' + (open ? C.z300 : 'transparent'), background: open ? C.z100 : 'transparent' }" class="wx-vault-row-menu-1"
    @mouseenter="btnEnter" @mouseleave="btnLeave">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <circle cx="3" cy="8" r="1.5" /><circle cx="8" cy="8" r="1.5" /><circle cx="13" cy="8" r="1.5" />
    </svg>
  </button>
  <div v-if="open" ref="pop" role="menu" :style="{ top: pos.top + 'px', left: pos.left + 'px' }" class="wx-vault-row-menu-2">
    <button type="button" :style="{ color: C.z800 }" class="wx-item-1" @click="pick(onRename)"
      @mouseenter="itemEnter($event, false)" @mouseleave="itemLeave">Rename</button>
    <button type="button" :style="{ color: C.redInk }" class="wx-item-1" @click="pick(onDelete)"
      @mouseenter="itemEnter($event, true)" @mouseleave="itemLeave">Delete</button>
  </div>
</template>

<script>
// Vue conversion of VaultRowMenu (workspace-app-integrated.jsx) — row actions
// on the main Product Vault page. The [open]-gated document/scroll listeners
// become a watcher; the inline Item component is expanded per call site.
import { PTE_C } from "../products/pte-shared.js";

export default {
  name: "WxVaultRowMenu",
  props: { onRename: Function, onDelete: Function },
  data() {
    return { open: false, pos: { top: 0, left: 0 }, C: PTE_C };
  },
  watch: {
    open(v) {
      if (v) {
        document.addEventListener("mousedown", this._onDoc);
        document.addEventListener("keydown", this._onKey);
        window.addEventListener("scroll", this._onScroll, true);
      } else {
        this.removeListeners();
      }
    },
  },
  created() {
    this._onDoc = (e) => {
      if (this.$refs.pop && this.$refs.pop.contains(e.target)) return;
      if (this.$refs.btn && this.$refs.btn.contains(e.target)) return;
      this.open = false;
    };
    this._onKey = (e) => { if (e.key === "Escape") this.open = false; };
    this._onScroll = () => { this.open = false; };
  },
  beforeUnmount() {
    this.removeListeners();
  },
  methods: {
    removeListeners() {
      document.removeEventListener("mousedown", this._onDoc);
      document.removeEventListener("keydown", this._onKey);
      window.removeEventListener("scroll", this._onScroll, true);
    },
    toggle() {
      if (this.open) { this.open = false; return; }
      const r = this.$refs.btn.getBoundingClientRect();
      this.pos = { top: r.bottom + 6, left: Math.max(12, r.right - 176) };
      this.open = true;
    },
    pick(fn) { this.open = false; fn(); },
    btnEnter(e) { if (!this.open) e.currentTarget.style.background = this.C.z100; },
    btnLeave(e) { if (!this.open) e.currentTarget.style.background = "transparent"; },
    itemEnter(e, danger) { e.currentTarget.style.background = danger ? "#fdf3f2" : this.C.z50; },
    itemLeave(e) { e.currentTarget.style.background = "transparent"; },
  },
};
</script>
