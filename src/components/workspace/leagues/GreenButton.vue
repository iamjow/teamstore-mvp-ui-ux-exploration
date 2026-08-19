<template>
  <button @click="handleClick" :disabled="disabled" :style="{ background: disabled ? '#a8d8bd' : LEAGUE_GREEN, cursor: disabled ? 'not-allowed' : 'pointer', boxShadow: disabled ? 'none' : '0 1px 2px rgba(31,157,85,.4)' }" class="wx-green-button-1"
    @mouseenter="(e) => { if (!disabled) e.currentTarget.style.background = '#1b8a4a'; }"
    @mouseleave="(e) => { if (!disabled) e.currentTarget.style.background = LEAGUE_GREEN; }">
    <slot />
  </button>
</template>

<script>
// Vue conversion of GreenButton (workspace asset 9) — green primary action
// button (league accent).
import { LEAGUE_GREEN } from "./constants.js";

export default {
  name: "WxGreenButton",
  props: { onClick: Function, disabled: Boolean },
  data() {
    return { LEAGUE_GREEN };
  },
  methods: {
    handleClick() {
      if (!this.disabled && this.onClick) this.onClick();
    },
  },
};
</script>
