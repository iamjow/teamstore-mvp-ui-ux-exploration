<template>
  <span class="sf-mono sfx-badge-1" :style="{ background: m.bg, color: m.c }">
    <SFDot v-if="kind === 'required'" :color="m.c" />
    <slot>{{ m.label }}</slot>
  </span>
</template>

<script>
// Vue conversion of SFBadge (storefront asset 3) — team-status badge. The
// caller's style prop arrives via attr fallthrough (merged after the
// component's own, same as the React trailing spread).
import { SF } from "./sf-shared.js";
import SFDot from "./SFDot.vue";

const map = {
  required: { c: SF.required, bg: SF.requiredBg, label: "Team Required" },
  supplied: { c: SF.supplied, bg: SF.suppliedBg, label: "Team Supplied" },
  fan: { c: SF.fan, bg: SF.fanBg, label: "Fan Gear" },
  covered: { c: SF.covered, bg: SF.coveredBg, label: "Covered by Team" },
  recommended: { c: SF.navy, bg: SF.navySoft, label: "Recommended" },
};

export default {
  name: "SFBadge",
  components: { SFDot },
  props: { kind: {} },
  computed: {
    m() { return map[this.kind] || map.fan; },
  },
};
</script>
