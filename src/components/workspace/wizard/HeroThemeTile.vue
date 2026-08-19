<template>
  <button type="button" @click="onSelect" :style="{ border: `1.5px solid ${active ? accent : '#e5e5e9'}`, borderRadius: '10px', boxShadow: active ? `0 0 0 3px ${hexA(accent, 0.12)}` : 'none' }" class="wx-hero-theme-tile-1">
    <div :style="{ background: `linear-gradient(135deg, ${theme.c1}, ${theme.c2})` }" class="wx-hero-theme-tile-2">
      <!-- subtle diagonal stripe placeholder texture -->
      <div class="wx-hero-theme-tile-3" />
      <span v-if="active" :style="{ background: accent }" class="wx-hero-theme-tile-4"><IconCheck :size="13" :style="{ strokeWidth: 3.4 }" /></span>
    </div>
    <div class="wx-hero-theme-tile-5">
      {{ theme.name }}
    </div>
  </button>
</template>

<script>
// Vue conversion of HeroThemeTile (workspace asset 15).
import { hexA } from "./wizard-shared.js";
import { IconCheck } from "../icons.js";

export default {
  name: "WxHeroThemeTile",
  components: { IconCheck },
  props: { theme: Object, active: Boolean, onSelect: Function, accent: {} },
  methods: { hexA },
};
</script>
