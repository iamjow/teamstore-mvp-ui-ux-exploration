<template>
  <div v-if="visible" :style="{ animation: closing ? 'fadeOut .16s ease forwards' : 'fadeIn .18s ease-out' }" class="wx-modal-1" @click="onClose && onClose()">
    <div @click.stop :style="{ width: typeof width === 'number' ? width + 'px' : width, animation: closing ? 'popOut .16s cubic-bezier(.4,0,1,1) forwards' : 'popIn .2s cubic-bezier(.16,.9,.3,1)' }" class="wx-modal-2">
      <slot />
    </div>
    <component :is="'style'">{{ modalCss }}</component>
  </div>
</template>

<script>
// Vue conversion of the Modal scaffold (workspace asset 2). The open→closing→
// hidden state machine (160ms exit animation), the Escape-key listener, the
// body scroll lock, and the mounted-only <style> injection (keyframes + the
// prefers-reduced-motion override, active only while the modal is in the DOM)
// are carried over exactly.
const MODAL_CSS = `
        @keyframes fadeIn  { from{opacity:0}                                       to{opacity:1} }
        @keyframes fadeOut { from{opacity:1}                                       to{opacity:0} }
        @keyframes popIn   { from{opacity:0;transform:scale(.95) translateY(8px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes popOut  { from{opacity:1;transform:scale(1) translateY(0)}     to{opacity:0;transform:scale(.96) translateY(4px)} }
        @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:1ms!important;transition-duration:1ms!important}}
      `;

export default {
  name: "WxModal",
  props: {
    open: { type: Boolean, default: false },
    onClose: Function,
    width: { default: 480 },
  },
  data() {
    return { visible: this.open, closing: false, modalCss: MODAL_CSS };
  },
  watch: {
    open(v) {
      clearTimeout(this._closeTimer);
      if (v) {
        this.visible = true;
        this.closing = false;
      } else if (this.visible) {
        this.closing = true;
        this._closeTimer = setTimeout(() => { this.visible = false; this.closing = false; }, 160);
      }
    },
    visible: {
      immediate: true,
      handler(v) {
        if (v) {
          this._esc = (e) => { if (e.key === "Escape") this.onClose && this.onClose(); };
          window.addEventListener("keydown", this._esc);
          document.body.style.overflow = "hidden";
        } else if (this._esc) {
          window.removeEventListener("keydown", this._esc);
          document.body.style.overflow = "";
          this._esc = null;
        }
      },
    },
  },
  beforeUnmount() {
    clearTimeout(this._closeTimer);
    if (this._esc) {
      window.removeEventListener("keydown", this._esc);
      document.body.style.overflow = "";
    }
  },
};
</script>
