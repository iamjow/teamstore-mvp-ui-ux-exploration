<template>
  <button :type="type" :disabled="disabled" :style="btnStyle"
    @mousedown="!disabled && (pressed = true)"
    @mouseup="pressed = false"
    @mouseleave="pressed = false">
    <slot />
  </button>
</template>

<script>
// Vue conversion of the shared Button primitive (workspace asset 2).
// Caller-supplied style / onClick / extra attrs arrive via Vue attr
// fallthrough onto the root <button>, matching the React `{...rest}` +
// trailing `...style` merge.
export default {
  name: "WxButton",
  props: {
    variant: { type: String, default: "primary" },
    size: { type: String, default: "md" },
    disabled: { type: Boolean, default: false },
    type: { type: String, default: "button" },
  },
  data() {
    return { pressed: false };
  },
  computed: {
    btnStyle() {
      const { variant, size, disabled, pressed } = this;
      const base = {
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        gap: "8px", fontWeight: 700, letterSpacing: ".01em",
        border: "1px solid transparent", borderRadius: "4px",
        padding: size === "sm" ? "8px 14px" : size === "lg" ? "14px 28px" : "11px 22px",
        fontSize: size === "sm" ? "12px" : "13px",
        transition: "background .12s ease, border-color .12s ease, color .12s ease, box-shadow .12s ease, transform .1s ease",
        cursor: disabled ? "not-allowed" : "pointer",
        whiteSpace: "nowrap",
        transform: (pressed && !disabled) ? "scale(.972)" : "scale(1)",
      };
      const styles = {
        primary: { background: disabled ? "#d4d4d8" : "#0e0e10", color: "#fff", borderColor: disabled ? "#d4d4d8" : "#0e0e10" },
        secondary: { background: "#fff", color: "#0e0e10", borderColor: "#0e0e10" },
        ghost: { background: "transparent", color: disabled ? "#9a9aa1" : "#0e0e10", borderColor: "transparent" },
        danger: { background: "#fff", color: "#b81d14", borderColor: "#b81d14" },
      }[variant];
      return { ...base, ...styles };
    },
  },
};
</script>
