<template>
  <img v-if="logo.url" :src="logo.url" alt="" class="wx-logo-art-1">
  <div v-else :style="{ width: size + 'px', height: size + 'px', background: logo.color, fontSize: size * 0.36 + 'px', fontWeight: 800 }" class="wx-logo-art-2">{{ logo.mono }}</div>
</template>

<script>
// Vue conversion of LogoArt (workspace asset 14) — real artwork if uploaded,
// otherwise a monogram disc.
export default {
  name: "WxLogoArt",
  props: { logo: Object, size: { type: Number, default: 92 } },
};
</script>
