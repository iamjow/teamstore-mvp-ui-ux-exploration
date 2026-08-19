<template>
  <div :style="{ background: rTint(color, 0.08), borderLeft: `4px solid ${color}`, borderRadius: '10px' }" class="wx-roster-banner-1">
    <div :style="{ background: color, fontWeight: 800, fontSize: avatar.length > 2 ? '15px' : '17px' }" class="wx-roster-banner-2">{{ avatar }}</div>
    <div class="wx-manage-store-workspace-4">
      <div class="wx-empty-state-7">
        <h1 class="wx-add-manager-modal-2">{{ title }}</h1>
      </div>
      <div class="wx-orders-overview-6"><slot name="subtitle" /></div>
    </div>
    <div v-if="$slots.right" class="wx-roster-banner-3"><slot name="right" /></div>
    <button v-if="onEdit" @click="onEdit" title="Edit group" class="wx-roster-banner-4"><IconEdit :size="16" :style="{ strokeWidth: 2 }" /></button>
  </div>
</template>

<script>
// Vue conversion of RosterBanner (workspace asset 19) — breadcrumb + colored
// banner shared by the roster detail views. React's `subtitle`/`right`
// element props become slots. `onDelete` is declared but unused in the
// original — kept declared.
import { IconEdit } from "../icons.js";
import { rTint } from "./roster-org.js";

export default {
  name: "WxRosterBanner",
  components: { IconEdit },
  props: { color: {}, avatar: {}, title: {}, onEdit: Function, onDelete: Function },
  methods: { rTint },
};
</script>
