<template>
  <div v-if="open" @click="onClose" class="wx-select-team-color-modal-1">
    <div @click.stop class="wx-select-team-color-modal-2">
      <!-- Header -->
      <div class="wx-select-team-color-modal-3">
        <div class="wx-select-team-color-modal-4">
          <h2 class="wx-select-team-color-modal-5">SELECT TEAM COLOR</h2>
          <button @click="onClose" title="Close" class="wx-select-team-color-modal-6"
            @mouseenter="(e) => { e.currentTarget.style.background = '#f1f1f3'; }"
            @mouseleave="(e) => { e.currentTarget.style.background = 'transparent'; }">
            <IconX :size="22" />
          </button>
        </div>
        <div class="wx-select-team-color-modal-7" />
        <p class="wx-select-team-color-modal-8">
          *If a color isn't available, black or white will be used instead.
        </p>
      </div>

      <!-- Swatch grid -->
      <div class="wx-select-team-color-modal-9">
        <div class="wx-select-team-color-modal-10">
          <button v-for="c in PROLOOK_COLORS" :key="c.code" @click="toggle(c.hex)" :title="c.name"
            :style="{ borderRadius: '6px', background: c.hex, border: c.hex.toLowerCase() === '#ffffff' ? '1px solid #d4d4d8' : '1px solid rgba(0,0,0,.06)', color: readableInk(c.hex), outline: isOn(c.hex) ? '2.5px solid #0e0e10' : 'none', outlineOffset: '2px' }" class="wx-select-team-color-modal-11">
            <IconCheck v-if="isOn(c.hex)" :size="18" :style="{ strokeWidth: 3 }" />
            <template v-else>{{ c.code }}</template>
          </button>
        </div>
      </div>

      <!-- Save -->
      <div class="wx-select-team-color-modal-12">
        <button @click="onSave(picked)" class="wx-select-team-color-modal-13"
          @mouseenter="(e) => { e.currentTarget.style.background = '#c41d14'; }"
          @mouseleave="(e) => { e.currentTarget.style.background = '#e1251b'; }">
          Save Colors
        </button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SelectTeamColorModal (workspace asset 14). Picks reset
// from `initial` on (re)open; Escape closes and body scroll locks while open.
import { PROLOOK_COLORS, readableInk } from "./form-shared.js";
import { IconX, IconCheck } from "../icons.js";

export default {
  name: "WxSelectTeamColorModal",
  components: { IconX, IconCheck },
  props: { open: Boolean, initial: {}, onClose: Function, onSave: Function },
  data() {
    return { picked: this.initial || [], PROLOOK_COLORS };
  },
  watch: {
    open: {
      immediate: true,
      handler(v) {
        if (v) {
          this.picked = this.initial || [];
          this._esc = (e) => { if (e.key === "Escape") this.onClose(); };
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
    if (this._esc) {
      window.removeEventListener("keydown", this._esc);
      document.body.style.overflow = "";
    }
  },
  methods: {
    readableInk,
    isOn(hex) {
      return this.picked.some((c) => c.toLowerCase() === hex.toLowerCase());
    },
    toggle(hex) {
      this.picked = this.picked.some((c) => c.toLowerCase() === hex.toLowerCase())
        ? this.picked.filter((c) => c.toLowerCase() !== hex.toLowerCase())
        : [...this.picked, hex];
    },
  },
};
</script>
