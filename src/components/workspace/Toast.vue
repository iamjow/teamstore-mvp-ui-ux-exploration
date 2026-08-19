<template>
  <div v-if="message" class="wx-toast-1">
    <IconCheck :size="16" :style="{ color: '#3acc7a' }" />
    {{ message }}
    <component :is="'style'">{{ toastCss }}</component>
  </div>
</template>

<script>
// Vue conversion of the Toast primitive (workspace asset 2). Auto-dismisses
// via onDone() after 2400ms; the timer re-arms when the message changes, and
// the toastIn keyframes (used by .wx-toast-1) are injected only while mounted,
// exactly like the original inline <style>.
import { IconCheck } from "./icons.js";

export default {
  name: "WxToast",
  components: { IconCheck },
  props: { message: {}, onDone: Function },
  data() {
    return { toastCss: "@keyframes toastIn{from{opacity:0;transform:translate(-50%, 8px)}to{opacity:1;transform:translate(-50%, 0)}}" };
  },
  watch: {
    message: {
      immediate: true,
      handler(m) {
        clearTimeout(this._timer);
        if (!m) return;
        this._timer = setTimeout(() => this.onDone && this.onDone(), 2400);
      },
    },
  },
  beforeUnmount() {
    clearTimeout(this._timer);
  },
};
</script>
