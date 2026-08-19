<template>
  <div v-if="open" @click="onClose" class="wx-team-database-modal-1">
    <div @click.stop class="wx-team-database-modal-2">
      <!-- Search header -->
      <div class="wx-team-database-modal-3">
        <div class="wx-team-database-modal-4">
          <span class="wx-team-database-modal-5">Team Database</span>
          <span class="wx-group-store-select-row-4">{{ rows.length.toLocaleString() }} organizations</span>
        </div>
        <input :value="name" @input="name = $event.target.value" @keydown="(e) => e.key === 'Enter' && runSearch()" placeholder="Organization name" :style="{ ...searchInput, width: '220px' }">
        <input :value="zip" @input="zip = $event.target.value" @keydown="(e) => e.key === 'Enter' && runSearch()" placeholder="ZIP code" :style="{ ...searchInput, width: '112px' }">
        <button @click="runSearch" :style="{ background: accent }" class="wx-team-database-modal-6"><IconSearch :size="15" /> Search</button>
        <button @click="clearSearch" class="wx-team-database-modal-7">Clear</button>
        <button @click="onClose" title="Close" class="wx-team-database-modal-8"
          @mouseenter="(e) => { e.currentTarget.style.background = '#f1f1f3'; }"
          @mouseleave="(e) => { e.currentTarget.style.background = 'transparent'; }">
          <IconX :size="20" />
        </button>
      </div>

      <!-- Status chips -->
      <div class="wx-team-database-modal-9">
        <span class="wx-team-database-modal-10">WIP Schools: 16,359</span>
        <span class="wx-team-database-modal-11">Completed Schools: 835</span>
        <span class="wx-team-database-modal-12">Total Vectored Logos: 6,016 / 19,843</span>
      </div>

      <!-- Rows -->
      <div class="wx-team-database-modal-13">
        <div v-for="t in rows" :key="t.id" class="wx-team-database-modal-14">
          <div :style="{ background: t.logoColor }" class="wx-team-database-modal-15">{{ t.mono }}</div>
          <div class="wx-store-select-row-3">
            <div class="wx-team-database-modal-16">{{ t.name }}</div>
            <div class="wx-team-database-modal-17">{{ t.address }}</div>
            <div class="wx-team-database-modal-18">{{ t.sports.join(" · ") }}</div>
          </div>
          <div class="wx-step-stores-11">
            <TeamMetricBar label="Mascot Traced" :value="t.mascot" :max="12" :color="accent" />
            <TeamMetricBar label="Master Reference" :value="t.master" :max="5" color="#0e0e10" />
          </div>
          <button @click="onSelect(t)" class="wx-team-database-modal-19"
            @mouseenter="(e) => e.currentTarget.style.background = accent"
            @mouseleave="(e) => e.currentTarget.style.background = '#0e0e10'">
            Select <IconChevronRight :size="14" :style="{ strokeWidth: 2.6 }" />
          </button>
        </div>
        <div v-if="rows.length === 0" class="wx-team-database-modal-20">
          No organizations match your search
        </div>
      </div>

      <!-- Pagination footer -->
      <div class="wx-team-database-modal-21">
        <span class="wx-group-store-select-row-4">Showing {{ rows.length }} of 17,194</span>
        <div class="wx-team-database-modal-22">
          <span v-for="(p, i) in ['1', '2', '3', '4', '5', '…', '860']" :key="i" :style="{ background: p === '1' ? accent : 'transparent', color: p === '1' ? '#fff' : '#6b6b72', cursor: p === '…' ? 'default' : 'pointer' }" class="wx-team-database-modal-23">{{ p }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of TeamDatabaseModal (workspace asset 15). Search fields
// reset on (re)open; Escape closes and body scroll locks while open, matching
// the original effects.
import { TEAM_DATABASE } from "./wizard-shared.js";
import { IconSearch, IconX, IconChevronRight } from "../icons.js";
import TeamMetricBar from "./TeamMetricBar.vue";

export default {
  name: "WxTeamDatabaseModal",
  components: { IconSearch, IconX, IconChevronRight, TeamMetricBar },
  props: { open: Boolean, onClose: Function, onSelect: Function, accent: {} },
  data() {
    return {
      name: "", zip: "", q: { name: "", zip: "" },
      searchInput: {
        height: "40px", borderRadius: "6px", border: "1px solid #d4d4d8", background: "#fff",
        padding: "0 12px", fontSize: "13px", color: "#0e0e10", outline: "none", fontFamily: "inherit",
      },
    };
  },
  computed: {
    rows() {
      return TEAM_DATABASE.filter((t) =>
        (!this.q.name || t.name.toLowerCase().includes(this.q.name.toLowerCase())) &&
        (!this.q.zip || t.address.includes(this.q.zip))
      );
    },
  },
  watch: {
    open: {
      immediate: true,
      handler(v) {
        if (v) {
          this.name = ""; this.zip = ""; this.q = { name: "", zip: "" };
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
    runSearch() {
      this.q = { name: this.name, zip: this.zip };
    },
    clearSearch() {
      this.name = ""; this.zip = ""; this.q = { name: "", zip: "" };
    },
  },
};
</script>
