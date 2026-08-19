<template>
  <div class="wx-leagues-grid-1">
    <ListPageHeader title="Leagues" :store-count="totalStores" :revenue="totalRevenue">
      <ListToolbar v-if="leagues.length > 0"
        :show-search="false"
        :filter="{ value: filter, options: leagueFilterOptions, onChange: (v) => (filter = v), width: 240 }"
        :sort="{ value: sort, options: leagueSortOptions, onChange: (v) => (sort = v), width: 232 }" />
    </ListPageHeader>

    <div v-if="leagues.length === 0" class="wx-leagues-grid-2">
      <div class="wx-leagues-grid-3">
        <IconTrophy :size="28" />
      </div>
      <div class="wx-empty-state-12">No leagues yet</div>
      <div class="wx-leagues-grid-4">
        Group multiple team stores under a league to manage them together and roll up reporting.
      </div>
      <Button variant="primary" size="lg" @click="onAddLeague">Create League</Button>
    </div>
    <div v-else-if="finalLeagues.length === 0" class="wx-store-list-20">
      No leagues match “{{ filter }}”.
    </div>
    <div v-else class="wx-store-list-19">
      <LeagueCard v-for="l in finalLeagues" :key="l.id" :league="l" :store-count="leagueStoreCount(l)" :on-open="() => onOpenLeague && onOpenLeague(l.id)" />
    </div>

    <div v-if="leagues.length > 0" class="wx-leagues-grid-5">
      <button @click="onAddLeague" class="wx-leagues-grid-6">
        <IconTrophy :size="17" /> Add League
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of LeaguesGrid (workspace asset 12) — high-level card grid
// mirroring the Stores tab, one tier up.
import { IconTrophy } from "../../components/workspace/icons.js";
import Button from "../../components/workspace/Button.vue";
import ListPageHeader from "../../components/workspace/ListPageHeader.vue";
import ListToolbar from "../../components/workspace/ListToolbar.vue";
import LeagueCard from "../../components/workspace/leagues/LeagueCard.vue";

export default {
  name: "WxLeaguesGrid",
  components: { IconTrophy, Button, ListPageHeader, ListToolbar, LeagueCard },
  props: {
    leagues: { type: Array, default: () => [] },
    stores: { type: Array, default: () => [] },
    onOpenLeague: Function,
    onAddLeague: Function,
  },
  data() {
    return { sort: "Name (A-Z)", filter: "All" };
  },
  computed: {
    storesById() {
      const m = {};
      this.stores.forEach((s) => { m[s.id] = s; });
      return m;
    },
    locationsPresent() {
      return [...new Set(this.leagues.map((l) => l.location).filter(Boolean))].sort();
    },
    leagueSortOptions() {
      return ["Name (A-Z)", "Name (Z-A)", "Teams (most to fewest)", "Revenue (high to low)"];
    },
    leagueFilterOptions() {
      return [
        "All",
        ...(this.locationsPresent.length ? [{ label: "Location", sub: this.locationsPresent }] : []),
      ];
    },
    finalLeagues() {
      return this.applySort(this.leagues.filter((l) => this.filter === "All" || l.location === this.filter));
    },
    totalStores() {
      return this.finalLeagues.reduce((n, l) => n + this.leagueStoreCount(l), 0);
    },
    totalRevenue() {
      return this.finalLeagues.reduce((sum, l) => sum + this.leagueRevenue(l), 0);
    },
  },
  methods: {
    leagueStoreCount(l) {
      return (l.storeIds || []).length;
    },
    leagueRevenue(l) {
      return (l.storeIds || []).reduce((a, id) => a + (this.storesById[id]?.revenue || 0), 0);
    },
    nameOf(l) {
      return (l.name || "").toLowerCase();
    },
    applySort(arr) {
      const a = [...arr];
      if (this.sort === "Name (A-Z)") a.sort((x, y) => this.nameOf(x).localeCompare(this.nameOf(y)));
      else if (this.sort === "Name (Z-A)") a.sort((x, y) => this.nameOf(y).localeCompare(this.nameOf(x)));
      else if (this.sort === "Teams (most to fewest)") a.sort((x, y) => this.leagueStoreCount(y) - this.leagueStoreCount(x));
      else if (this.sort === "Revenue (high to low)") a.sort((x, y) => this.leagueRevenue(y) - this.leagueRevenue(x));
      return a;
    },
  },
};
</script>
