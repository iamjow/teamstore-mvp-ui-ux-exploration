<template>
  <div v-if="open" @click="onClose" class="wx-select-team-color-modal-1">
    <div @click.stop class="wx-my-logos-modal-1">
      <!-- Header -->
      <div class="wx-my-logos-modal-2">
        <div class="wx-feature-gate-7">
          <img src="assets/prolook-logo.png" alt="PROLOOK" class="wx-my-logos-modal-3">
          <div class="wx-my-logos-modal-4">
            <div class="wx-my-logos-modal-5">PROLOOK</div>
            <div class="wx-section-head-2">Design Studio</div>
          </div>
        </div>
        <div class="wx-my-logos-modal-6">MY LOGOS</div>
        <button @click="onClose" title="Close" class="wx-my-logos-modal-7"
          @mouseenter="(e) => { e.currentTarget.style.background = '#f1f1f3'; }"
          @mouseleave="(e) => { e.currentTarget.style.background = 'transparent'; }">
          <IconX :size="22" />
        </button>
      </div>

      <!-- Body -->
      <div class="wx-my-logos-modal-8">
        <!-- Sidebar -->
        <aside class="wx-my-logos-modal-9">
          <div class="wx-my-logos-modal-10">
            <div class="wx-panel-2">
              <span class="wx-my-logos-modal-11">MY LOGOS</span>
              <IconChevron :size="18" :style="{ color: '#6b6b72' }" />
            </div>
            <div class="wx-my-logos-modal-12">
              <input
                :value="search"
                @input="search = $event.target.value"
                placeholder="SEARCH BY KEYWORD"
                class="wx-my-logos-modal-13">
              <IconSearch :size="18" :style="{ position: 'absolute', right: '12px', top: '12px', color: '#9a9aa1' }" />
            </div>
            <div class="wx-my-logos-modal-14">
              <label v-for="f in FILTERS" :key="f.id" class="wx-my-logos-modal-15">
                <span :style="{ borderRadius: '3px', border: `1.5px solid ${filter === f.id ? '#0e0e10' : '#9a9aa1'}`, background: filter === f.id ? '#0e0e10' : '#fff' }" class="wx-store-scope-selector-8">
                  <IconCheck v-if="filter === f.id" :size="13" :style="{ color: '#fff', strokeWidth: 3 }" />
                </span>
                <input type="checkbox" :checked="filter === f.id" @change="filter = f.id" class="wx-step-basic-2">
                <span class="wx-my-logos-modal-16">{{ f.label }}</span>
              </label>
            </div>
          </div>
        </aside>

        <!-- Logo grid -->
        <div class="wx-my-logos-modal-17">
          <input ref="file" type="file" accept="image/png,image/jpeg,image/svg+xml,application/pdf,.ai,.eps"
            @change="handleFile($event.target.files[0])" class="wx-step-basic-2">
          <div class="wx-my-logos-modal-18">
            <!-- Add logo card -->
            <div>
              <button @click="$refs.file && $refs.file.click()" class="wx-my-logos-modal-19"
                @mouseenter="(e) => { e.currentTarget.style.borderColor = '#0e0e10'; e.currentTarget.style.background = '#fafafb'; }"
                @mouseleave="(e) => { e.currentTarget.style.borderColor = '#d4d4d8'; e.currentTarget.style.background = '#fff'; }">
                <IconPlus :size="40" :style="{ color: '#0e0e10', strokeWidth: 1.4 }" />
                <span class="wx-my-logos-modal-20">ADD LOGO</span>
              </button>
              <div class="wx-my-logos-modal-21">
                <span class="wx-my-logos-modal-22">
                  <span class="wx-my-logos-modal-23">i</span>
                  Supported File types
                </span>
              </div>
            </div>

            <!-- Saved logos -->
            <div v-for="l in visible" :key="l.id">
              <button @click="onSelect({ name: l.name, url: l.url || null, mono: l.mono, color: l.color })"
                class="wx-my-logos-modal-24"
                @mouseenter="(e) => { e.currentTarget.style.boxShadow = '0 8px 22px rgba(20,20,30,.10)'; e.currentTarget.style.borderColor = '#d4d4d8'; }"
                @mouseleave="(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#ececf0'; }">
                <LogoArt :logo="l" />
                <span @click.stop="toggleFav(l.id)" title="Favorite" class="wx-my-logos-modal-25">
                  <HeartIcon :filled="l.favorite" />
                </span>
              </button>
              <div class="wx-my-logos-modal-26">{{ l.name }}</div>
            </div>
          </div>

          <div v-if="visible.length === 0" class="wx-my-logos-modal-27">
            No logos match your search
          </div>
          <div v-else class="wx-my-logos-modal-28">
            All logos are loaded
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of MyLogosModal (workspace asset 14) — the reps' saved-logo
// library. Escape closes and body scroll locks while open.
import { IconX, IconChevron, IconSearch, IconPlus, IconCheck } from "../icons.js";
import LogoArt from "./LogoArt.vue";
import HeartIcon from "./HeartIcon.vue";

// Reps' saved-logo library — seeded mock data for the My Logos modal.
const SAVED_LOGOS_SEED = [
  { id: "l-padres", name: "Carlsbad Padres", mono: "CP", color: "#1d3a8a", favorite: true, recent: true },
  { id: "l-eazy-1", name: "Final Eazy Clean Utah", mono: "EC", color: "#b3a24c", favorite: false, recent: true },
  { id: "l-eazy-2", name: "Eazy Clean Utah", mono: "EU", color: "#8f8748", favorite: false, recent: false },
  { id: "l-broncos", name: "Broncos", mono: "D", color: "#e8590c", favorite: true, recent: false },
  { id: "l-hoyas", name: "Valley Hoyas", mono: "VH", color: "#0e0e10", favorite: false, recent: true },
  { id: "l-rams", name: "North Rams", mono: "NR", color: "#1f7a44", favorite: false, recent: false }];

export default {
  name: "WxMyLogosModal",
  components: { IconX, IconChevron, IconSearch, IconPlus, IconCheck, LogoArt, HeartIcon },
  props: { open: Boolean, onClose: Function, onSelect: Function },
  data() {
    return {
      logos: SAVED_LOGOS_SEED,
      search: "",
      filter: "all", // "all" | "favorites" | "recent"
      FILTERS: [
        { id: "all", label: "All" },
        { id: "favorites", label: "Favorites" },
        { id: "recent", label: "Most Recent" }],
    };
  },
  computed: {
    visible() {
      const q = this.search.trim().toLowerCase();
      return this.logos.filter((l) => {
        if (q && !l.name.toLowerCase().includes(q)) return false;
        if (this.filter === "favorites") return l.favorite;
        if (this.filter === "recent") return l.recent;
        return true;
      });
    },
  },
  watch: {
    open: {
      immediate: true,
      handler(v) {
        if (v) {
          this._esc = (e) => { if (e.key === "Escape") this.onClose(); };
          window.addEventListener("keydown", this._esc);
          document.body.style.overflow = "hidden";
        } else if (this._esc) {
          window.removeEventListener("keydown", this._esc);
          document.body.style.overflow = "";
          this._esc = null;
        }
      },
    },
  },
  beforeUnmount() {
    if (this._esc) {
      window.removeEventListener("keydown", this._esc);
      document.body.style.overflow = "";
    }
  },
  methods: {
    handleFile(file) {
      if (!file) return;
      const url = URL.createObjectURL(file);
      const next = { id: "up-" + Date.now(), name: file.name.replace(/\.[^.]+$/, ""), url, favorite: false, recent: true };
      this.logos = [next, ...this.logos];
      this.onSelect({ name: next.name, url });
    },
    toggleFav(id) {
      this.logos = this.logos.map((x) => x.id === id ? { ...x, favorite: !x.favorite } : x);
    },
  },
};
</script>
