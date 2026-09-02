<template>
  <div v-if="src" :style="{ aspectRatio: ratio, borderRadius: px(radius), background: `radial-gradient(120% 100% at 50% 12%, ${t.a}, ${t.b})` }" class="sfx-product-img-1">
    <img :src="src" :alt="label || ''" :style="{ objectFit: fit, padding: fit === 'contain' ? pad : '0' }" class="sfx-product-img-2" />
  </div>
  <div v-else :style="{ aspectRatio: ratio, borderRadius: px(radius), background: `repeating-linear-gradient(135deg, ${t.a}, ${t.a} 11px, ${t.b} 11px, ${t.b} 22px)` }" class="sfx-product-img-3">
    <span class="sf-mono sfx-product-img-4" :style="{ color: t.ink }">
      {{ label || "Product Shot" }}
    </span>
  </div>
</template>

<script>
// Vue conversion of SFProductImg (storefront asset 3) — real PNG or styled
// placeholder (diagonal hatch + mono caption). The caller's style prop
// arrives via attr fallthrough onto whichever root branch renders.
const tones = {
  grey: { a: "#eef0f3", b: "#e2e5ea", ink: "#9aa0ad" },
  navy: { a: "#e9edf6", b: "#dde3f1", ink: "#7e8bab" },
  warm: { a: "#f4efe9", b: "#ece4d9", ink: "#b0a392" },
};

export default {
  name: "SFProductImg",
  props: { src: {}, label: {}, tone: { default: "grey" }, ratio: { default: "1 / 1" }, radius: { default: 12 }, fit: { default: "contain" }, pad: { default: "10%" } },
  computed: {
    t() { return tones[this.tone] || tones.grey; },
  },
  methods: {
    // React renders numeric 0 without a unit
    px(n) { return n === 0 ? "0" : n + "px"; },
  },
};
</script>
