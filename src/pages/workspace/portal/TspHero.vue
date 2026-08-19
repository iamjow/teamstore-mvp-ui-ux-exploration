<template>
  <!-- Split editorial variant -->
  <section v-if="variant === 'split'" :style="{ background: TSP_INK }" class="wx-tsp-hero-1">
    <!-- Left dark editorial panel -->
    <div :style="{ borderRight: `5px solid ${TSP_RED}` }" class="wx-tsp-hero-2">
      <div :style="rise(0)"><TspEyebrow label="PROLOOK · Team Stores" light /></div>
      <div class="wx-tsp-hero-3" />
      <h1 class="wx-display-1">
        <span v-for="(ln, i) in lines" :key="i" :style="rise(1 + i)" class="wx-display-2">
          <span v-if="i === lines.length - 1">{{ trimDot(ln) }}<span :style="{ color: TSP_RED }">.</span></span>
          <template v-else>{{ ln }}</template>
        </span>
      </h1>
      <div class="wx-tsp-hero-4" />
      <p :style="rise(lines.length + 1)" class="wx-tsp-hero-5">{{ sub }}</p>
      <div class="wx-tsp-hero-6" />
      <div :style="rise(lines.length + 2)">
        <button @click="onExplore" :style="{ padding: '16px 28px' }" class="wx-explore-btn-1"
          @mouseenter="exploreEnter" @mouseleave="exploreLeave">
          See how it works <span class="wx-explore-btn-2">↓</span>
        </button>
      </div>
    </div>
    <!-- Right photo panel -->
    <div class="wx-tsp-hero-7">
      <img src="assets/hero-baseball.jpg" alt="PROLOOK team in custom uniforms" class="wx-tsp-hero-8">
      <div class="wx-tsp-hero-9" />
    </div>
  </section>

  <!-- Cinematic full-bleed lineup (default) -->
  <section v-else :style="{ background: TSP_INK }" class="wx-tsp-hero-10">
    <img src="assets/hero-baseball.jpg" alt="PROLOOK team in custom uniforms" class="wx-tsp-hero-11">
    <!-- Left-anchored scrim for legible block lettering -->
    <div class="wx-tsp-hero-12" />
    <div class="wx-tsp-hero-13" />
    <div class="wx-tsp-hero-14">
      <div :style="rise(0)"><TspEyebrow label="PROLOOK · Team Stores" light /></div>
      <div class="wx-tsp-hero-3" />
      <h1 class="wx-display-1">
        <span v-for="(ln, i) in lines" :key="i" :style="rise(1 + i)" class="wx-display-2">
          <span v-if="i === lines.length - 1">{{ trimDot(ln) }}<span :style="{ color: TSP_RED }">.</span></span>
          <template v-else>{{ ln }}</template>
        </span>
      </h1>
      <div class="wx-tsp-hero-3" />
      <p :style="rise(lines.length + 1)" class="wx-tsp-hero-15">{{ sub }}</p>
      <div class="wx-tsp-hero-6" />
      <div :style="rise(lines.length + 2)">
        <button @click="onExplore" class="wx-explore-btn-1"
          @mouseenter="exploreEnter" @mouseleave="exploreLeave">
          See how it works <span class="wx-explore-btn-2">↓</span>
        </button>
      </div>
    </div>
  </section>
</template>

<script>
// Vue conversion of TspHero (workspace asset 5). The original's inline
// `Display` and `exploreBtn` render helpers are expanded in place — both
// variants used base=1, and only the split variant passes button padding.
import { TSP_INK, TSP_RED, TSP_HEADLINES } from "./tsp.js";
import { useTspReveal } from "./useTspReveal.js";
import TspEyebrow from "./TspEyebrow.vue";

export default {
  name: "TspHero",
  components: { TspEyebrow },
  props: { variant: {}, headlineKey: {}, onExplore: Function },
  setup() {
    return { rise: useTspReveal() };
  },
  data() {
    return {
      TSP_INK, TSP_RED,
      sub: "The single command center for every team store you run — branding, products, pricing, rosters, and orders, all in one place.",
    };
  },
  computed: {
    lines() {
      return TSP_HEADLINES[this.headlineKey] || TSP_HEADLINES.fulfillment;
    },
  },
  methods: {
    trimDot(ln) {
      return ln.replace(/\.$/, "");
    },
    exploreEnter(e) {
      e.currentTarget.style.background = "#fff";
      e.currentTarget.style.color = TSP_INK;
      e.currentTarget.style.borderColor = "#fff";
    },
    exploreLeave(e) {
      e.currentTarget.style.background = "transparent";
      e.currentTarget.style.color = "#fff";
      e.currentTarget.style.borderColor = "rgba(255,255,255,.55)";
    },
  },
};
</script>
