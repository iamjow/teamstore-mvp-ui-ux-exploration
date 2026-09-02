<template>
  <div :style="{ border: `1px solid ${REP_LINE}`, borderRadius: '12px' }" class="wx-panel-1">
    <div class="wx-panel-2">
      <h3 :style="{ color: REP_INK }" :class="INT ? 'wx-panel-6' : 'wx-panel-3'">{{ title }}</h3>
    </div>
    <slot />
  </div>
</template>

<script>
// Vue conversion of RepPanel (workspace asset 19) — card shell identical to
// the Overview dashboard's Panel. The `style` prop arrives via fallthrough.
import { REP_INK, REP_LINE } from "./rep-shared.js";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxRepPanel",
  props: { title: {} },
  data() {
    return { REP_INK, REP_LINE, INT: INTEGRATION.on };
  },
};
</script>
