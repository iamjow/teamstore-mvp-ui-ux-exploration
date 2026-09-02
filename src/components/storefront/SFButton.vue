<template>
  <button class="sf-tap" @click="handleClick" :disabled="disabled" :style="btnStyle"><slot /></button>
</template>

<script>
// Vue conversion of SFButton (storefront asset 3) — matches the Team Store
// Management design system Button: radius 4, Inter, weight 700, sentence
// case, 1px borders. The caller's style prop arrives via attr fallthrough
// (merged after btnStyle, same as the React trailing spread).
import { SF } from "./sf-shared.js";

export default {
  name: "SFButton",
  props: { onClick: Function, variant: { default: "primary" }, size: { default: "md" }, disabled: { type: Boolean, default: false }, full: { type: Boolean, default: false } },
  computed: {
    btnStyle() {
      const sizes = { sm: { p: "8px 14px", f: 12 }, md: { p: "11px 22px", f: 13 }, lg: { p: "14px 28px", f: 13 } };
      const s = sizes[this.size] || sizes.md;
      const disabled = this.disabled;
      const variants = {
        primary: { background: disabled ? "#d4d4d8" : SF.ink, color: "#fff", border: `1px solid ${disabled ? "#d4d4d8" : SF.ink}` },
        light: { background: "#fff", color: SF.ink, border: `1px solid ${SF.ink}` },
        soft: { background: SF.soft, color: SF.ink, border: "1px solid transparent" },
        navy: { background: SF.navy, color: "#fff", border: "1px solid transparent" },
        danger: { background: "#fff", color: SF.accentInk, border: `1px solid ${SF.accentInk}` },
        ghost: { background: "transparent", color: disabled ? SF.muted2 : SF.ink, border: "1px solid transparent" },
      };
      return {
        ...variants[this.variant], padding: s.p, width: this.full ? "100%" : undefined,
        borderRadius: "4px", fontFamily: SF.body, fontWeight: 700, fontSize: s.f + "px",
        letterSpacing: ".01em", display: "inline-flex",
        alignItems: "center", justifyContent: "center", gap: "8px", whiteSpace: "nowrap",
        cursor: disabled ? "not-allowed" : "pointer", transition: "all .15s ease",
      };
    },
  },
  methods: {
    handleClick(e) { if (!this.disabled && this.onClick) this.onClick(e); },
  },
};
</script>
