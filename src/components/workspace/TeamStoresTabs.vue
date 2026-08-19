<template>
  <div class="wx-team-stores-tabs-1">
    <div class="wx-team-stores-tabs-2">
      <button v-for="t in tabs" :key="t.id" @click="onChange && onChange(t.id)"
        :style="{ background: active === t.id ? '#fff' : 'transparent', border: active === t.id ? '1px solid #e6e6ea' : '1px solid transparent', boxShadow: active === t.id ? '0 1px 3px rgba(20,20,30,.10)' : 'none', borderRadius: '8px', color: active === t.id ? '#0e0e10' : '#6b6b72' }" class="wx-team-stores-tabs-3"
        @mouseenter="(e) => { if (active !== t.id) e.currentTarget.style.color = '#0e0e10'; }"
        @mouseleave="(e) => { if (active !== t.id) e.currentTarget.style.color = '#6b6b72'; }">
        <component :is="t.icon" :size="17" :stroke="1.8" />
        <span>{{ t.label }}</span>
        <span v-if="t.count != null" :style="{ background: active === t.id ? '#eef0f2' : '#e5e5e9' }" class="wx-team-stores-tabs-4">{{ t.count }}</span>
      </button>
    </div>
    <a href="#" @click.prevent title="Account & profile" class="wx-team-stores-tabs-5">
      <span class="wx-team-stores-tabs-6">Hi, Jane</span>
      <IconUser :size="21" :stroke="1.7" />
    </a>
  </div>
</template>

<script>
// Vue conversion of the Team Stores section sub-tabs (workspace asset 4).
// The right side hosts the section-wide global search + filter/sort tools.
// leagueCount is carried over from the original signature; the original
// render doesn't use it either.
import { IconGrid, IconStore, IconUser } from "./icons.js";

export default {
  name: "WxTeamStoresTabs",
  components: { IconUser },
  props: {
    active: { type: String, default: "overview" },
    onChange: Function,
    storeCount: { type: Number, default: 0 },
    leagueCount: { type: Number, default: 0 },
  },
  computed: {
    tabs() {
      return [
        { id: "overview", label: "OVERVIEW", icon: IconGrid, count: null },
        { id: "stores", label: "STORES", icon: IconStore, count: this.storeCount },
      ];
    },
  },
};
</script>
