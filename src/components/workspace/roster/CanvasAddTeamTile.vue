<template>
  <div class="wx-canvas-team-node-1">
    <div v-if="rail" class="wx-canvas-team-node-2">
      <span class="wx-canvas-add-team-tile-1" />
      <span class="wx-canvas-team-node-4" />
    </div>
    <button @click="onAdd" class="wx-canvas-add-team-tile-2"><IconPlus :size="13" :style="{ strokeWidth: 2.4 }" /> Add Team</button>
  </div>
</template>

<script>
// Vue conversion of CanvasAddTeamTile (workspace asset 19).
import { IconPlus } from "../icons.js";

export default {
  name: "WxCanvasAddTeamTile",
  components: { IconPlus },
  props: { onAdd: Function, rail: {} },
};
</script>
