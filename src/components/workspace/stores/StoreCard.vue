<template>
  <!-- Condensed variant — same anatomy and styling, reduced content. Used by
       the Overview's Frequently Visited shelf, where the row must stay ~200px tall. -->
  <div v-if="condensed" @click="onManage" :title="'Open ' + (store.storeTitle || store.teamName || 'store')"
    class="wx-store-card-1"
    @mouseenter="cardEnter" @mouseleave="cardLeave">
    <div class="wx-store-card-2">
      <div :style="{ background: tagBg, color: tagColor }" class="wx-store-card-3">{{ tagLabel }}</div>
      <img v-if="store.teamLogo?.url" :src="store.teamLogo.url" alt="" class="wx-store-card-4">
      <div v-else :style="{ borderRadius: '50%', background: store.teamLogo?.color || store.teamColors?.[0] || '#1d3a8a', border: (store.teamColors?.[0] || '').toLowerCase() === '#ffffff' ? '1px solid #d4d4d8' : 'none' }" class="wx-store-card-5">
        {{ store.teamLogo?.mono || (store.teamName || store.storeTitle || "T").slice(0, 2).toUpperCase() }}
      </div>
    </div>
    <div class="wx-store-card-6">
      <div class="wx-store-card-7">{{ store.storeTitle || store.teamName || "Team Store" }}</div>
      <div class="wx-store-card-8">{{ typeLabel }} · {{ store.sport || "Sport" }}</div>
      <div v-if="context" class="wx-store-card-9">
        <span class="wx-store-card-10">
          <slot name="contextIcon" />
          <span class="wx-store-card-11">{{ context }}</span>
        </span>
      </div>
    </div>
    <div class="wx-store-card-12">
      <button @click="(e) => { e.stopPropagation(); onManage && onManage(); }" class="wx-store-card-13"
        @mouseenter="(e) => { e.currentTarget.style.background = '#0e0e10'; e.currentTarget.style.color = '#fff'; }"
        @mouseleave="(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#0e0e10'; }">
        Manage Store
      </button>
    </div>
  </div>

  <div v-else class="wx-group-card-1"
    @mouseenter="cardEnter" @mouseleave="cardLeave">
    <div class="wx-group-card-2">
      <div class="wx-store-card-14">
        <div :style="{ background: tagBg, color: tagColor }" class="wx-store-card-15">
          <svg v-if="archived" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="4" rx="1" /><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8" /><path d="M10 12h4" />
          </svg>
          {{ tagLabel }}
        </div>
        <div :style="{ background: isLeague ? '#0e0e10' : '#fff', color: isLeague ? '#fff' : '#0e0e10', border: isLeague ? '1px solid #0e0e10' : '1px solid #d4d4d8', borderRadius: '999px' }" class="wx-store-card-16">
          <IconLayers v-if="isLeague" :size="12" :style="{ strokeWidth: 2.2 }" />
          <IconUsers v-else :size="12" :style="{ strokeWidth: 2.2 }" />
          {{ typeLabel }}
        </div>
      </div>
      <div ref="menu" class="wx-store-card-17">
        <button @click="menuOpen = !menuOpen" class="wx-store-card-18" title="Store actions"
          @mouseenter="(e) => (e.currentTarget.style.background = '#ececf0')"
          @mouseleave="(e) => (e.currentTarget.style.background = 'transparent')">
          <span class="wx-member-menu-3">
            <span class="wx-store-card-19" />
            <span class="wx-store-card-19" />
            <span class="wx-store-card-19" />
          </span>
        </button>
        <div v-if="menuOpen" class="wx-store-card-20">
          <div v-for="item in menuItems" :key="item.label" @click="item.onClick" class="wx-store-card-21"
            @mouseenter="(e) => (e.currentTarget.style.background = '#fafafb')"
            @mouseleave="(e) => (e.currentTarget.style.background = 'transparent')">{{ item.label }}</div>
        </div>
      </div>
      <img v-if="store.teamLogo?.url" :src="store.teamLogo.url" alt="" :style="{ filter: archived ? 'grayscale(1)' : 'none', opacity: archived ? 0.5 : 1 }" class="wx-store-card-22">
      <div v-else :style="{ borderRadius: '50%', background: store.teamLogo?.color || store.teamColors?.[0] || '#1d3a8a', border: (store.teamColors?.[0] || '').toLowerCase() === '#ffffff' ? '1px solid #d4d4d8' : 'none', filter: archived ? 'grayscale(1)' : 'none', opacity: archived ? 0.5 : 1 }" class="wx-store-card-23">
        {{ store.teamLogo?.mono || (store.teamName || store.storeTitle || "T").slice(0, 2).toUpperCase() }}
      </div>
    </div>

    <div class="wx-store-card-24">
      <div class="wx-group-card-6">{{ store.storeTitle || store.teamName || "Team Store" }}</div>
      <div class="wx-store-card-25">{{ store.sport || "Sport" }}</div>
      <div class="wx-store-card-26">Created by {{ store.createdByName || store.managerName || store.contactName || "—" }}</div>
    </div>

    <div class="wx-group-card-7">
      <button @click="onManage" class="wx-group-card-8"
        @mouseenter="(e) => { e.currentTarget.style.background = '#0e0e10'; e.currentTarget.style.color = '#fff'; }"
        @mouseleave="(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#0e0e10'; }">
        Manage Store
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of StoreCard (workspace asset 11) — full card + the
// condensed variant used by the Overview's Frequently Visited shelf. The
// original's contextIcon React-element prop is the "contextIcon" slot here.
import { IconLayers, IconUsers } from "../icons.js";

export default {
  name: "WxStoreCard",
  components: { IconLayers, IconUsers },
  props: {
    store: Object, onManage: Function, onArchive: Function, onCreateTemplate: Function,
    archived: { type: Boolean, default: false },
    onView: Function, onUnarchive: Function,
    condensed: { type: Boolean, default: false },
    context: {},
  },
  data() {
    return { menuOpen: false };
  },
  computed: {
    isDraft() {
      return !this.store.live;
    },
    isHold() {
      return (this.store.status || "active") === "hold";
    },
    tagBg() {
      return this.archived ? "#e4e4e7" : this.isDraft ? "#ebebed" : this.isHold ? "#fdeecb" : "#d8f5e3";
    },
    tagColor() {
      return this.archived ? "#52525b" : this.isDraft ? "#6b6b72" : this.isHold ? "#92670b" : "#1f7a44";
    },
    tagLabel() {
      return this.archived ? "Archived" : this.isDraft ? "Draft" : this.isHold ? "On Hold" : "Active";
    },
    isLeague() {
      return this.store.storeType === "league";
    },
    typeLabel() {
      return this.isLeague ? "League Store" : "Team Store";
    },
    menuItems() {
      return this.archived ? [
        { label: "View", onClick: () => { this.menuOpen = false; (this.onView || this.onManage) && (this.onView || this.onManage)(); } },
        { label: "Create Template", onClick: () => { this.menuOpen = false; this.onCreateTemplate && this.onCreateTemplate(this.store); } },
        { label: "Unarchive", onClick: () => { this.menuOpen = false; this.onUnarchive && this.onUnarchive(); } },
      ] : [
        { label: "Edit", onClick: () => { this.menuOpen = false; this.onManage && this.onManage(); } },
        { label: "Visit Store", onClick: () => { this.menuOpen = false; } },
        { label: "Create Template", onClick: () => { this.menuOpen = false; this.onCreateTemplate && this.onCreateTemplate(this.store); } },
        { label: "Archive", onClick: () => { this.menuOpen = false; this.onArchive && this.onArchive(); } },
      ];
    },
  },
  mounted() {
    this._outside = (e) => { if (this.$refs.menu && !this.$refs.menu.contains(e.target)) this.menuOpen = false; };
    document.addEventListener("mousedown", this._outside);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._outside);
  },
  methods: {
    cardEnter(e) {
      e.currentTarget.style.boxShadow = "0 8px 22px rgba(20,20,30,.09)";
      e.currentTarget.style.borderColor = "#d4d4d8";
    },
    cardLeave(e) {
      e.currentTarget.style.boxShadow = "0 1px 2px rgba(20,20,30,.03)";
      e.currentTarget.style.borderColor = "#ececf0";
    },
  },
};
</script>
