<template>
  <div :ref="(el) => { nodeRefs.current['p:' + g.id] = el; }" @click.stop="onSelect()"
    :style="{ background: g.color, boxShadow: isSel ? '0 0 0 2px #fff, 0 0 0 4px #0e0e10' : isTarget ? '0 0 0 2px #fff, 0 0 0 4px #1f9d55' : '0 1px 2px rgba(20,20,30,.08)', outline: canTarget && !isTarget ? '2px dashed rgba(14,14,16,.3)' : 'none', outlineOffset: '4px' }" class="wx-canvas-parent-node-1">
    <span class="wx-canvas-parent-node-2">{{ rInitials(g.name) }}</span>
    <div class="wx-manage-store-workspace-4">
      <div class="wx-canvas-parent-node-3">{{ g.name }}</div>
      <div class="wx-canvas-parent-node-4">Division · {{ g.rosters.length }} {{ g.rosters.length === 1 ? "team" : "teams" }}</div>
    </div>
    <button title="Add team" @click.stop="onAddTeam()" class="wx-canvas-parent-node-5"><IconPlus :size="14" :style="{ strokeWidth: 2.6 }" /></button>
    <CanvasHandle side="bottom" :active="drag && drag.from.kind === 'parent' && drag.from.id === g.id" title="Drag to a team to connect it" :on-pointer-down="(e) => onHandleDown(e)" />
  </div>
</template>

<script>
// Vue conversion of CanvasParentNode (workspace asset 19) — division lane
// header node on the My Teams canvas.
import { IconPlus } from "../icons.js";
import CanvasHandle from "./CanvasHandle.vue";
import { rInitials } from "../roster-seeds.js";

export default {
  name: "WxCanvasParentNode",
  components: { IconPlus, CanvasHandle },
  props: { g: {}, sel: {}, drag: {}, onSelect: Function, onAddTeam: Function, onHandleDown: Function, nodeRefs: {} },
  computed: {
    isSel() { return this.sel && this.sel.kind === "parent" && this.sel.id === this.g.id; },
    isTarget() { return this.drag && this.drag.over === "p:" + this.g.id; },
    canTarget() { return this.drag && this.drag.from.kind === "team"; },
  },
  methods: { rInitials },
};
</script>
