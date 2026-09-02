<template>
  <div ref="root" class="wx-store-switcher-1">
    <div
      tabindex="0"
      @focus="focus = true"
      @blur="focus = false"
      @click="open = !open"
      :style="{ border: `1px solid ${open || focus ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '4px' }" class="wx-team-store-select-1">
      <label :style="{ top: float ? '-7px' : '18px', fontSize: float ? '11px' : '13px', color: open || focus ? '#0e0e10' : '#6b6b72', padding: float ? '0 4px' : '0', fontWeight: float ? 500 : 400 }" class="wx-select-field-2">Select Team Store</label>
      <TeamBadge v-if="selected" :option="selected" />
      <div class="wx-toggle-3">{{ selected?.label || "" }}</div>
      <IconChevron :size="18" :style="{ position: 'absolute', right: '12px', top: '50%', transform: `translateY(-50%) rotate(${open ? 180 : 0}deg)`, transition: 'transform .15s', color: '#6b6b72' }" />
    </div>
    <div v-if="open" class="wx-select-field-3">
      <div v-if="options.length === 0" class="wx-team-store-select-2">No team stores yet.</div>
      <template v-else>
        <div v-for="o in options" :key="o.value"
          @mousedown.prevent="onChange(o.value); open = false;"
          :style="{ background: o.value === value ? '#f7f7f8' : 'transparent' }" class="wx-team-store-select-3"
          @mouseenter="if (o.value !== value) $event.currentTarget.style.background = '#fafafb';"
          @mouseleave="if (o.value !== value) $event.currentTarget.style.background = 'transparent';">
          <TeamBadge :option="o" />
          <span>{{ o.label }}</span>
          <IconCheck v-if="o.value === value" :size="16" :style="{ marginLeft: 'auto' }" />
        </div>
      </template>
    </div>
  </div>
</template>

<script>
// Vue conversion of TeamStoreSelect (workspace asset 24) — floating-label
// team-store picker with logo/initial badges.
import { IconChevron, IconCheck } from "../icons.js";
import TeamBadge from "./TeamBadge.vue";

export default {
  name: "WxTeamStoreSelect",
  components: { IconChevron, IconCheck, TeamBadge },
  props: { value: {}, options: {}, onChange: Function },
  data() {
    return { open: false, focus: false };
  },
  computed: {
    float() { return this.focus || !!this.value || this.open; },
    selected() { return this.options.find((o) => o.value === this.value); },
  },
  mounted() {
    this._h = (e) => { if (this.$refs.root && !this.$refs.root.contains(e.target)) this.open = false; };
    document.addEventListener("mousedown", this._h);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._h);
  },
};
</script>
