<template>
  <span v-if="mountedState" :style="{ opacity: on ? 1 : 0, transform: on ? 'scale(1)' : 'scale(0.3)' }" class="wx-tab-dot-1" />
</template>

<script>
// Vue conversion of TabDot (workspace asset 19) — a red dot that fades +
// scales out when it clears (and in if it ever returns).
export default {
  name: "WxTabDot",
  props: { show: Boolean },
  data() {
    return { mountedState: this.show, on: this.show };
  },
  watch: {
    show(v) {
      if (this._raf) cancelAnimationFrame(this._raf);
      clearTimeout(this._t);
      if (v) {
        this.mountedState = true;
        this._raf = requestAnimationFrame(() => { this.on = true; });
        return;
      }
      this.on = false;
      this._t = setTimeout(() => { this.mountedState = false; }, 380);
    },
  },
  beforeUnmount() {
    if (this._raf) cancelAnimationFrame(this._raf);
    clearTimeout(this._t);
  },
};
</script>
