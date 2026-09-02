<template>
  <button @click="onClick" class="wx-design-action-button-base"
    @mouseenter="onEnter"
    @mouseleave="onLeave">
    <slot name="icon" />
    <slot />
  </button>
</template>

<script>
// Vue conversion of DesignActionButton (workspace asset 25). The React
// `icon`/`children` element props become the "icon" and default slots. The
// original's unused `base` style const is not carried (the
// wx-design-action-button-base class carries it).
export default {
  name: "WxDesignActionButton",
  props: { primary: { type: Boolean, default: false }, onClick: {} },
  methods: {
    onEnter(e) {
      if (this.primary) {
        e.currentTarget.style.background = "#0e0e10";
        e.currentTarget.style.color = "#fff";
        e.currentTarget.style.borderColor = "#0e0e10";
      } else {
        e.currentTarget.style.background = "#f1f1f3";
      }
    },
    onLeave(e) {
      e.currentTarget.style.background = "#fafafb";
      e.currentTarget.style.color = "#0e0e10";
      e.currentTarget.style.borderColor = "#ececf0";
    },
  },
};
</script>
