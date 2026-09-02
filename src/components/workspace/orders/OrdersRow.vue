<template>
  <div
    @click="onOpen && onOpen(order)"
    :style="{ gridTemplateColumns: gridTemplate, background: accent === 'highlight' ? '#fcecec' : '#fff' }" :class="INT ? 'wx-orders-row-2' : 'wx-orders-row-1'"
    @mouseenter="if (accent !== 'highlight') $event.currentTarget.style.background = '#fafafb';"
    @mouseleave="if (accent !== 'highlight') $event.currentTarget.style.background = '#fff';">
    <div v-for="c in columns" :key="c.key" :style="{ textAlign: c.align || 'left', overflow: c.noClip ? 'visible' : 'hidden', textOverflow: 'ellipsis', whiteSpace: c.wrap ? 'normal' : 'nowrap' }" class="wx-all-orders-rich-table-9">
      <RenderCell v-if="c.render" :render="c.render" :o="order" :store="store" />
      <template v-else>{{ order[c.key] ?? "—" }}</template>
    </div>
    <div />
  </div>
</template>

<script>
// Vue conversion of OrdersRow (workspace asset 22).
import { RenderCell } from "./orders-columns.js";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxOrdersRow",
  components: { RenderCell },
  props: { columns: {}, order: {}, store: {}, onOpen: {}, accent: {} },
  data() {
    return { INT: INTEGRATION.on };
  },
  computed: {
    gridTemplate() { return this.columns.map((c) => c.w || "1fr").join(" ") + " 36px"; },
  },
};
</script>
