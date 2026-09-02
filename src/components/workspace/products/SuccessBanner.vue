<template>
  <div v-if="message" class="wx-success-banner-1">
    <div class="wx-success-banner-2">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
        <path d="M17 5h3v3a3 3 0 0 1-3 3" />
        <path d="M7 5H4v3a3 3 0 0 0 3 3" />
      </svg>
    </div>
    <div class="wx-manage-store-workspace-4">
      <div class="wx-success-banner-3">{{ message }}</div>
      <div v-if="body" class="wx-success-banner-4">{{ body }}</div>
    </div>
    <button @click="onDone && onDone()" class="wx-success-banner-5">
      <IconX :size="18" />
    </button>
    <component :is="'style'">{{ cheersCss }}</component>
  </div>
</template>

<script>
// Vue conversion of SuccessBanner (workspace asset 20) — trophy-style success
// banner that slides in from the bottom right when a product is published.
// Auto-dismiss timer mirrors the React effect on [message, duration].
import { IconX } from "../icons.js";

export default {
  name: "WxSuccessBanner",
  components: { IconX },
  props: { message: {}, body: {}, onDone: {}, duration: { default: 3600 } },
  data() {
    return { cheersCss: "@keyframes cheersIn{from{opacity:0;transform:translate(20px, 8px)}to{opacity:1;transform:translate(0,0)}}" };
  },
  watch: {
    message() { this.resetTimer(); },
    duration() { this.resetTimer(); },
  },
  mounted() {
    this.resetTimer();
  },
  beforeUnmount() {
    clearTimeout(this._t);
  },
  methods: {
    resetTimer() {
      clearTimeout(this._t);
      if (!this.message) return;
      this._t = setTimeout(() => this.onDone && this.onDone(), this.duration);
    },
  },
};
</script>
