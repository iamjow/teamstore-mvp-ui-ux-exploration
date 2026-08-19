<template>
  <div class="wx-canvas-team-node-1">
    <div v-if="rail" class="wx-canvas-team-node-2">
      <span class="wx-canvas-team-node-3" />
      <span class="wx-canvas-team-node-4" />
    </div>
    <div :ref="(el) => { nodeRefs.current['t:' + t.id] = el; }" @click.stop="onSelect()"
      :style="{ boxShadow: isSel ? '0 0 0 2px #0e0e10' : isTarget ? '0 0 0 2px #1f9d55' : '0 1px 2px rgba(20,20,30,.05)' }" class="wx-canvas-team-node-5">
      <span :style="{ background: rTint(color, 0.12), color }" class="wx-canvas-team-node-6">{{ t.division || rInitials(t.name) }}</span>
      <div class="wx-manage-store-workspace-4">
        <div class="wx-tpl-flag-pill-4">{{ t.name }}</div>
        <div class="wx-canvas-team-node-7">{{ rTeamCode(t.id) }} · {{ t.players || 0 }} players</div>
      </div>
      <span v-if="bankCount > 0" :title="bankCount + ' proposed players waiting in the bank zone'" class="wx-canvas-team-node-8"><IconBankInbox :size="11" /> {{ bankCount }}</span>
      <CanvasHandle side="left" :active="drag && drag.from.kind === 'team' && drag.from.id === t.id" :title="parent ? 'Drag to another division to move this team' : 'Drag to a division to connect'" :on-pointer-down="(e) => onHandleDown(e)" />
    </div>
  </div>
</template>

<script>
// Vue conversion of CanvasTeamNode (workspace asset 19) — team node hanging
// beneath a division lane (or unassigned).
import { IconBankInbox } from "../icons.js";
import CanvasHandle from "./CanvasHandle.vue";
import { rInitials } from "../roster-seeds.js";
import { rTint, rTeamCode } from "./roster-org.js";

export default {
  name: "WxCanvasTeamNode",
  components: { IconBankInbox, CanvasHandle },
  props: { t: {}, parent: {}, rail: { type: Boolean, default: false }, sel: {}, drag: {}, onSelect: Function, onHandleDown: Function, nodeRefs: {}, bankCount: {} },
  computed: {
    isSel() { return this.sel && this.sel.kind === "team" && this.sel.id === this.t.id; },
    isTarget() { return this.drag && this.drag.over === "t:" + this.t.id; },
    color() { return this.t.colorOverride || (this.parent && this.parent.color) || "#3f3f46"; },
  },
  methods: { rInitials, rTint, rTeamCode },
};
</script>
