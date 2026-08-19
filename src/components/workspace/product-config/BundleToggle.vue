<template>
  <span
    @click="onChange(!on)"
    role="switch"
    :aria-checked="on"
    :style="{ background: on ? '#0e0e10' : '#d4d4d8' }" class="wx-bundle-toggle-1">
    <span :style="{ left: on ? '22px' : '2px' }" class="wx-bundle-toggle-2" />
  </span>
</template>

<script>
// Vue conversion of BundleToggle (workspace asset 21; converted early for the
// wizard's ModalConfigSections).
export default {
  name: "WxBundleToggle",
  props: { on: Boolean, onChange: Function },
};
</script>
