<template>
  <button @click="onClick" :style="{ background: active ? '#f7f7f8' : 'transparent' }" class="wx-status-option-1"
    @mouseenter="(e) => { if (!active) e.currentTarget.style.background = '#fafafb'; }"
    @mouseleave="(e) => { if (!active) e.currentTarget.style.background = 'transparent'; }">
    <span :style="{ background: dotColor }" class="wx-status-option-2" />
    <span class="wx-step1-basics-15">
      <span class="wx-status-option-3">{{ label }}</span>
      <span class="wx-status-option-4">{{ desc }}</span>
    </span>
    <IconCheck v-if="active" :size="15" :style="{ color: '#0e0e10', marginTop: '2px' }" />
  </button>
</template>

<script>
// Vue conversion of StatusOption (workspace asset 17).
import { IconCheck } from "../icons.js";

export default {
  name: "WxStatusOption",
  components: { IconCheck },
  props: { label: {}, desc: {}, dotColor: {}, active: Boolean, onClick: Function },
};
</script>
