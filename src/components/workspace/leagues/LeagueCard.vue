<template>
  <div class="wx-group-card-1"
    @mouseenter="(e) => { e.currentTarget.style.boxShadow = '0 8px 22px rgba(20,20,30,.09)'; e.currentTarget.style.borderColor = '#d4d4d8'; }"
    @mouseleave="(e) => { e.currentTarget.style.boxShadow = '0 1px 2px rgba(20,20,30,.03)'; e.currentTarget.style.borderColor = '#ececf0'; }">
    <div class="wx-group-card-2">
      <div class="wx-league-card-1">
        <IconTrophy :size="12" /> League
      </div>
      <button class="wx-league-card-2" title="League actions"
        @mouseenter="(e) => (e.currentTarget.style.background = '#ececf0')"
        @mouseleave="(e) => (e.currentTarget.style.background = 'transparent')">
        <span class="wx-member-menu-3">
          <span class="wx-store-card-19" />
          <span class="wx-store-card-19" />
          <span class="wx-store-card-19" />
        </span>
      </button>
      <div :style="{ background: league.avatarColor || '#1d3a8a' }" class="wx-league-card-3">{{ mono }}</div>
    </div>
    <div class="wx-group-card-5">
      <div class="wx-group-card-6">{{ league.name }}</div>
      <div class="wx-store-card-26">
        {{ league.location || "—" }} · {{ storeCount }} {{ storeCount === 1 ? "team" : "teams" }}
      </div>
    </div>
    <div class="wx-group-card-7">
      <button @click="onOpen" class="wx-group-card-8"
        @mouseenter="(e) => { e.currentTarget.style.background = '#0e0e10'; e.currentTarget.style.color = '#fff'; }"
        @mouseleave="(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#0e0e10'; }">
        Manage League
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of LeagueCard (workspace asset 12).
import { IconTrophy } from "../icons.js";

export default {
  name: "WxLeagueCard",
  components: { IconTrophy },
  props: { league: Object, storeCount: {}, onOpen: Function },
  computed: {
    mono() {
      return (this.league.name || "L").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    },
  },
};
</script>
