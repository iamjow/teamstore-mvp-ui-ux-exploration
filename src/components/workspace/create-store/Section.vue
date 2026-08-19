<template>
  <div class="wx-section-1">
    <div class="wx-section-2">
      <div class="wx-manage-store-workspace-4">
        <h2 class="wx-section-3">{{ title }}</h2>
        <p v-if="intro" class="wx-section-4">{{ intro }}</p>
      </div>
      <div v-if="$slots.action" class="wx-top-sort-head-2"><slot name="action" /></div>
    </div>
    <slot />
  </div>
</template>

<script>
// Vue conversion of Section (workspace asset 14) — reusable card wrapper
// (kept for back-compat with any callers). The `action` React-element prop
// is the "action" slot.
export default {
  name: "WxSection",
  props: { title: {}, intro: {} },
};
</script>
