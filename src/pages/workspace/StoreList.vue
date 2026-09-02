<template>
  <div class="wx-store-list-1">
    <!-- Header -->
    <div v-if="activeLeague" class="wx-store-list-2">
      <div>
        <div class="wx-store-list-3">
          <button @click="onBackToLeagues" class="wx-store-list-4">LEAGUES</button>
          <IconChevronRight :size="14" :style="{ color: '#c9c9cf' }" />
          <template v-if="activeGroup">
            <button @click="onCloseGroup" class="wx-store-list-4">{{ (activeLeague.name || "LEAGUE").toUpperCase() }}</button>
            <IconChevronRight :size="14" :style="{ color: '#c9c9cf' }" />
            <span class="wx-store-list-5">{{ activeGroup.name.toUpperCase() }}</span>
          </template>
          <span v-else class="wx-store-list-5">{{ activeLeague.name.toUpperCase() }}</span>
        </div>
        <h1 :class="INT ? 'wx-store-list-23' : 'wx-store-list-6'">{{ activeGroup ? activeGroup.name : activeLeague.name }}</h1>
        <div class="wx-store-list-7">
          <span class="wx-empty-state-5"><IconStore :size="16" /> {{ storeCount }} {{ storeCount === 1 ? "Store" : "Stores" }}</span>
          <span class="wx-empty-state-5"><IconDollar :size="16" :style="{ color: '#1f9d55' }" /><span class="wx-store-list-8">${{ formatMoney(totalRevenue) }}</span></span>
        </div>
      </div>
      <div class="wx-empty-state-7">
        <button v-if="!activeGroup" @click="onOpenSettings" class="wx-store-list-9">
          <IconSettings :size="17" /> League Settings
        </button>
        <ListToolbar
          search-placeholder="Search Team Stores"
          :search-value="search"
          :on-search="(v) => (search = v)"
          :filter="{ value: filter, options: storeFilterOptions, onChange: (v) => (filter = v), width: 232 }"
          :sort="{ value: sort, options: storeSortOptions, onChange: (v) => (sort = v), width: 224 }" />
      </div>
    </div>
    <ListPageHeader v-else title="Stores" :subtitle="storesSubtitle">
      <button @click="onAdd" class="wx-store-list-10">
        <IconPlus :size="16" :style="{ strokeWidth: 2.4 }" /> Add Store
      </button>
      <ListToolbar
        search-placeholder="Search Team Stores"
        :search-value="search"
        :on-search="(v) => (search = v)"
        :filter="{ value: filter, options: storeFilterOptions, onChange: (v) => (filter = v), width: 232 }"
        :sort="{ value: sort, options: storeSortOptions, onChange: (v) => (sort = v), width: 224 }" />
    </ListPageHeader>

    <!-- Ownership filter — only at the top-level stores view -->
    <div v-if="!activeLeague && !zeroTop" class="wx-store-list-11">
      <button v-for="t in ownershipTabs" :key="t.id" @click="ownership = t.id" :style="{ background: ownership === t.id ? '#0e0e10' : 'transparent', color: ownership === t.id ? '#fff' : '#52525a' }" class="wx-store-list-12">
        {{ t.label }}
        <span :style="{ background: ownership === t.id ? 'rgba(255,255,255,.18)' : '#e4e4e7', color: ownership === t.id ? '#fff' : '#52525a' }" class="wx-store-list-13">{{ ownershipCount(t.id) }}</span>
      </button>
    </div>

    <!-- Cards grid -->
    <div v-if="zeroTop" class="wx-store-list-14">
      <div class="wx-store-list-15">
        <svg width="78" height="78" viewBox="0 0 64 64" fill="none" stroke="#a1a1aa" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <!-- Storefront awning + shutter — empty retail rack -->
          <path d="M8 24 L12 12 H52 L56 24" />
          <path d="M8 24 v28 a2 2 0 0 0 2 2 h44 a2 2 0 0 0 2 -2 V24" />
          <path d="M8 24 h48" />
          <path d="M20 24 v-3 M32 24 v-3 M44 24 v-3" opacity="0.55" />
          <path d="M24 54 V38 a8 8 0 0 1 16 0 V54" />
        </svg>
      </div>
      <h2 class="wx-store-list-16">You don&rsquo;t have any Team Stores yet.</h2>
      <p class="wx-store-list-17">Create an always-on locker or a temporary pop-up store to start assigning customized gear collections to your teams.</p>
      <button @click="onAdd" class="wx-store-list-18"
        @mouseenter="(e) => (e.currentTarget.style.background = '#1f1f22')"
        @mouseleave="(e) => (e.currentTarget.style.background = '#0e0e10')">
        <IconPlus :size="18" :style="{ strokeWidth: 2.6 }" /> Create Your First Store
      </button>
    </div>
    <div v-else class="wx-store-list-19">
      <template v-if="activeLeague && !activeGroup">
        <GroupCard v-for="g in groups" :key="g.id" :group="g" :on-open="() => onOpenGroup(g.id)" />
      </template>
      <StoreCard v-for="s in finalStores" :key="s.id" :store="s" :on-manage="() => onManage(s.id)" :on-archive="() => onArchive && onArchive(s.id)" :on-create-template="onCreateTemplate" />
      <div v-if="finalStores.length === 0 && !(activeLeague && !activeGroup && groups.length)" class="wx-store-list-20">
        {{ filter !== "All" ? `No stores match “${filter}”.` :
           ownership === "mine" ? "You haven’t created any stores yet." : ownership === "joined" ? "No stores have been shared with you yet." : "No stores here yet." }}
      </div>
    </div>

    <!-- Floating actions — Add Group only (Add Store moved to toolbar) -->
    <div v-if="activeLeague" class="wx-store-list-21">
      <button @click="onAddGroup" class="wx-store-list-22">
        <IconGroupAdd :size="17" /> Add Group
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of StoreList (workspace asset 11) — high-density card grid
// of every team store the admin manages. Doubles as the drill-down view when
// a single league is opened from Leagues. The original's `storeToolbar`
// element is expanded in both header branches with identical props.
import { IconChevronRight, IconStore, IconDollar, IconSettings, IconPlus, IconGroupAdd } from "../../components/workspace/icons.js";
import ListToolbar from "../../components/workspace/ListToolbar.vue";
import ListPageHeader from "../../components/workspace/ListPageHeader.vue";
import GroupCard from "../../components/workspace/stores/GroupCard.vue";
import StoreCard from "../../components/workspace/stores/StoreCard.vue";
import { INTEGRATION } from "../../components/workspace/integration.js";

export default {
  name: "WxStoreList",
  components: { IconChevronRight, IconStore, IconDollar, IconSettings, IconPlus, IconGroupAdd, ListToolbar, ListPageHeader, GroupCard, StoreCard },
  props: {
    stores: Array, onAdd: Function, onAddLeague: Function, onAddGroup: Function, onManage: Function,
    onArchive: Function, onCreateTemplate: Function,
    leagues: { type: Array, default: () => [] },
    activeLeagueId: {}, onSelectLeague: Function, activeGroupId: {}, onOpenGroup: Function,
    onCloseGroup: Function, onOpenSettings: Function, onBackToLeagues: Function,
    zeroState: { type: Boolean, default: false },
  },
  data() {
    return {
      INT: INTEGRATION.on,
      ownership: "all",
      sort: "Name (A-Z)",
      filter: "All",
      search: "",
      ownershipTabs: [
        { id: "all", label: "All Stores" },
        { id: "mine", label: "My Stores" },
        { id: "joined", label: "Joined Stores" },
      ],
      storeSortOptions: ["Name (A-Z)", "Name (Z-A)", "Revenue (high to low)", "Revenue (low to high)"],
    };
  },
  computed: {
    // Zero-state usability test: strip the top-level stores landing to a true
    // first-run milestone — no cards, pills, org labels or ownership counts.
    zeroTop() {
      return this.zeroState && !this.activeLeagueId;
    },
    activeLeague() {
      return this.leagues.find((l) => l.id === this.activeLeagueId);
    },
    groups() {
      return this.activeLeague?.groups || [];
    },
    activeGroup() {
      return this.activeGroupId ? this.groups.find((g) => g.id === this.activeGroupId) : null;
    },
    leagueStores() {
      return this.activeLeague ? this.stores.filter((s) => this.activeLeague.storeIds.includes(s.id)) : this.stores;
    },
    visibleStores() {
      if (this.activeGroup) {
        return this.leagueStores.filter((s) => this.activeGroup.storeIds.includes(s.id));
      } else if (this.activeLeague) {
        const grouped = new Set(this.groups.flatMap((g) => g.storeIds || []));
        return this.leagueStores.filter((s) => !grouped.has(s.id));
      }
      return this.ownership === "mine" ? this.stores.filter((s) => s.ownership === "mine") :
        this.ownership === "joined" ? this.stores.filter((s) => s.ownership === "joined") :
        this.stores; // "all" — every storefront accessible to the logged-in user
    },
    // Toolbar sort + filter — options are derived from the stores currently in
    // scope so a choice never points at data that isn't present.
    scopePool() {
      return this.activeLeague ? this.leagueStores : this.stores;
    },
    sportsPresent() {
      return [...new Set(this.scopePool.map((s) => s.sport).filter(Boolean))].sort();
    },
    citiesPresent() {
      return [...new Set(this.scopePool.map((s) => s.shipCity).filter(Boolean))].sort();
    },
    hasHold() {
      return this.scopePool.some((s) => (s.status || "active") === "hold");
    },
    storeFilterOptions() {
      return [
        "All",
        { label: "Status", sub: this.hasHold ? ["Active", "On Hold"] : ["Active"] },
        ...(this.sportsPresent.length ? [{ label: "Sport", sub: this.sportsPresent }] : []),
        ...(this.citiesPresent.length ? [{ label: "Location", sub: this.citiesPresent }] : []),
      ];
    },
    finalStores() {
      return this.zeroTop ? [] : this.applySort(this.visibleStores.filter(this.matchesFilter).filter(this.matchesSearch));
    },
    scopeStores() {
      return this.activeGroup ? this.visibleStores : this.leagueStores;
    },
    totalRevenue() {
      return (this.activeLeague ? this.scopeStores : this.finalStores).reduce((sum, s) => sum + (s.revenue || 0), 0);
    },
    storeCount() {
      return this.activeLeague ? this.scopeStores.length : this.finalStores.length;
    },
    storesSubtitle() {
      const inLeague = new Set(this.leagues.flatMap((l) => l.storeIds || []));
      const teamN = this.stores.filter((s) => !inLeague.has(s.id)).length;
      return `${teamN} Team Stores • ${this.stores.length - teamN} League Stores`;
    },
  },
  methods: {
    nameOf(s) {
      return (s.storeTitle || s.teamName || "").toLowerCase();
    },
    matchesFilter(s) {
      switch (this.filter) {
        case "All": return true;
        case "Active": return (s.status || "active") !== "hold";
        case "On Hold": return (s.status || "active") === "hold";
        default:
          if (this.sportsPresent.includes(this.filter)) return (s.sport || "") === this.filter;
          if (this.citiesPresent.includes(this.filter)) return (s.shipCity || "") === this.filter;
          return true;
      }
    },
    applySort(arr) {
      const a = [...arr];
      if (this.sort === "Name (A-Z)") a.sort((x, y) => this.nameOf(x).localeCompare(this.nameOf(y)));
      else if (this.sort === "Name (Z-A)") a.sort((x, y) => this.nameOf(y).localeCompare(this.nameOf(x)));
      else if (this.sort === "Revenue (high to low)") a.sort((x, y) => (y.revenue || 0) - (x.revenue || 0));
      else if (this.sort === "Revenue (low to high)") a.sort((x, y) => (x.revenue || 0) - (y.revenue || 0));
      return a;
    },
    matchesSearch(s) {
      const q = this.search.trim().toLowerCase();
      if (!q) return true;
      return [s.storeTitle, s.teamName, s.sport, s.shipCity].some((v) => (v || "").toLowerCase().includes(q));
    },
    ownershipCount(id) {
      return id === "all" ? this.stores.length : this.stores.filter((s) => s.ownership === id).length;
    },
    formatMoney(v) {
      return v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
  },
};
</script>
