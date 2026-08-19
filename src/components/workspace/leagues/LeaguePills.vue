<template>
  <div v-if="leagues.length" class="wx-league-pills-1">
    <button @click="onSelect(null)" :style="pillStyle(!activeLeagueId)" class="wx-pill-1">All Stores</button>
    <button v-for="lg in leagues" :key="lg.id" @click="onSelect(lg.id)" :style="pillStyle(activeLeagueId === lg.id)" class="wx-pill-1">{{ lg.name }}</button>
  </div>
</template>

<script>
// Vue conversion of LeaguePills (workspace asset 9) — league filter pills
// (shown on the overview once leagues exist). Renders nothing when there are
// no leagues, like the original's early return.
export default {
  name: "WxLeaguePills",
  props: { leagues: Array, activeLeagueId: {}, onSelect: Function },
  methods: {
    pillStyle(active) {
      return { border: `1px solid ${active ? "#0e0e10" : "#d4d4d8"}`, background: active ? "#0e0e10" : "#fff", color: active ? "#fff" : "#0e0e10", borderRadius: "999px" };
    },
  },
};
</script>
