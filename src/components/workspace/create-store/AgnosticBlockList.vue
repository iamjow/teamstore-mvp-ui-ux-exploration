<template>
  <div :style="{ maxHeight: maxHeightCss, overflowY: maxHeight ? 'auto' : 'visible', paddingRight: maxHeight ? '4px' : 0 }" class="wx-step-stores-11">
    <div v-for="b in blocks" :key="b.key" :style="{ padding: dense ? '9px 11px' : '11px 13px' }" class="wx-agnostic-block-list-1">
      <span :style="{ width: dense ? '30px' : '36px', height: dense ? '30px' : '36px' }" class="wx-agnostic-block-list-2">
        <component :is="AGNOSTIC_BLOCKS[b.key].icon" :size="dense ? 16 : 18" />
      </span>
      <div class="wx-manage-store-workspace-4">
        <div :style="{ fontSize: dense ? '13px' : '13.5px', fontWeight: 700 }" class="wx-store-tag-2">{{ b.label }}</div>
        <div class="wx-agnostic-block-list-3">{{ b.cat }}</div>
      </div>
      <div v-if="editable" class="wx-agnostic-block-list-4">
        <div class="wx-agnostic-block-list-5">
          <button type="button" @click="onSetCount && onSetCount(b.key, Math.max(1, b.count - 1))"
            class="wx-agnostic-block-list-6">−</button>
          <input :value="b.count" @input="onCountInput(b.key, $event)"
            class="wx-agnostic-block-list-7">
          <button type="button" @click="onSetCount && onSetCount(b.key, b.count + 1)"
            class="wx-agnostic-block-list-6">+</button>
        </div>
        <button type="button" @click="onRemove && onRemove(b.key)" title="Remove product"
          class="wx-agnostic-block-list-8">
          <IconTrash :size="15" />
        </button>
      </div>
      <span v-else class="wx-agnostic-block-list-9">×{{ b.count }}</span>
    </div>
  </div>
</template>

<script>
// Vue conversion of AgnosticBlockList (workspace asset 14) — small stacked
// list of agnostic blocks (shared by modal + repository cards).
import { AGNOSTIC_BLOCKS } from "./template-shared.js";
import { IconTrash } from "../icons.js";

export default {
  name: "WxAgnosticBlockList",
  components: { IconTrash },
  props: { blocks: Array, maxHeight: {}, dense: Boolean, editable: Boolean, onSetCount: Function, onRemove: Function },
  data() {
    return { AGNOSTIC_BLOCKS };
  },
  computed: {
    maxHeightCss() {
      return typeof this.maxHeight === "number" ? this.maxHeight + "px" : this.maxHeight;
    },
  },
  methods: {
    onCountInput(key, e) {
      const n = parseInt(e.target.value.replace(/[^0-9]/g, ""), 10);
      this.onSetCount && this.onSetCount(key, isNaN(n) || n < 1 ? 1 : n);
    },
  },
};
</script>
