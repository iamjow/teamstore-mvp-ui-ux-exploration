<template>
  <span v-if="leagueWide" class="wx-teams-cell-1">League-wide</span>
  <span v-else-if="!names.length" class="wx-teams-cell-2">—</span>
  <div v-else class="wx-teams-cell-3">
    <span class="wx-teams-cell-4">{{ names[0] }}</span>
    <span v-if="names.length > 1"
      @mouseenter="hover = true"
      @mouseleave="hover = false"
      class="wx-teams-cell-5">
      +{{ names.length - 1 }}
      <div :style="{ transform: `translateX(-50%) translateY(${hover ? 0 : 6}px) scale(${hover ? 1 : 0.96})`, transformOrigin: 'bottom center', opacity: hover ? 1 : 0 }" class="wx-teams-cell-6">
        <div class="wx-teams-cell-7">Also on {{ names.length - 1 }} more</div>
        <div class="wx-step-stores-11">
          <div v-for="(n, i) in names.slice(1)" :key="i" class="wx-teams-cell-8">
            <span class="wx-teams-cell-9" />
            {{ n }}
          </div>
        </div>
        <span class="wx-teams-cell-10" />
      </div>
    </span>
  </div>
</template>

<script>
// Vue conversion of TeamsCell (workspace asset 20) — shows the first assigned
// team as a chip, then a "+N" affordance that reveals a tooltip listing the
// remaining teams on hover.
export default {
  name: "WxTeamsCell",
  props: { names: {}, leagueWide: {} },
  data() {
    return { hover: false };
  },
};
</script>
