<template>
  <div :style="{ border: `1px solid ${OV_LINE}`, borderRadius: '12px' }" class="wx-panel-1">
    <div class="wx-panel-2">
      <div>
        <h3 :style="{ color: OV_INK }" :class="INT ? 'wx-panel-6' : 'wx-panel-3'">{{ title }}</h3>
        <div v-if="subtitle" :style="{ color: OV_MUTED }" class="wx-panel-4">{{ subtitle }}</div>
      </div>
      <slot name="right" />
      <button v-if="action" @click="onAction" class="wx-panel-5">{{ action }}</button>
    </div>
    <slot />
  </div>
</template>

<script>
// Vue conversion of Panel (workspace asset 13). The `right` React-element
// prop is the "right" slot; the `style` prop arrives via attr fallthrough
// (merged after the border styles, same as the React spread).
import { OV_INK, OV_MUTED, OV_LINE } from "./ov.js";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxPanel",
  props: { title: {}, subtitle: {}, action: {}, onAction: Function },
  data() {
    return { OV_INK, OV_MUTED, OV_LINE, INT: INTEGRATION.on };
  },
};
</script>
