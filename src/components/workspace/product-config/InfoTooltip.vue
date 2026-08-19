<template>
  <span
    @mouseenter="open = true"
    @mouseleave="open = false"
    @focus="open = true"
    @blur="open = false"
    tabindex="0"
    class="wx-info-tooltip-1">
    <span :style="{ borderRadius: '50%', border: '1.5px solid #9a9aa1', color: open ? '#0e0e10' : '#9a9aa1', borderColor: open ? '#0e0e10' : '#9a9aa1' }" class="wx-info-tooltip-2">i</span>
    <span v-if="open"
      role="tooltip"
      class="wx-info-tooltip-3">
      <span class="wx-info-tooltip-4">{{ title }}</span>
      <span class="wx-info-tooltip-5">{{ body }}</span>
      <span class="wx-info-tooltip-6" />
    </span>
    <component :is="'style'">@keyframes tipIn { from { opacity: 0; transform: translate(-50%, 4px) } to { opacity: 1; transform: translate(-50%, 0) } }</component>
  </span>
</template>

<script>
// Vue conversion of InfoTooltip (workspace asset 20; converted early for the
// wizard's ModalConfigSections). Keyframes injected while mounted, like the
// original inline <style>.
export default {
  name: "WxInfoTooltip",
  props: { title: {}, body: {} },
  data() {
    return { open: false };
  },
};
</script>
