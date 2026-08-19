<template>
  <section :style="{ borderTop: `1px solid ${TSP_LINE}` }" class="wx-tsp-gateway-1">
    <div class="wx-tsp-gateway-2">
      <!-- Left text stack -->
      <div class="wx-tsp-gateway-3">
        <TspEyebrow label="The Transition" />
        <div class="wx-tsp-gateway-4" />
        <h2 :style="{ color: TSP_INK }" class="wx-tsp-gateway-5">Get geared up<br>for the season.</h2>
        <div class="wx-tsp-gateway-4" />
        <p :style="{ color: TSP_MUTED }" class="wx-tsp-gateway-6">
          Our online team stores simplify the way you distribute elite, 100% custom gear to your
          players, coaches, and fans. Manage roster tracking and configure team-required packages
          seamlessly — from one dashboard.
        </p>
      </div>

      <!-- Right gateway CTA -->
      <div class="wx-tsp-gateway-7">
        <button @click="onEnter"
          @mouseenter="hover = true" @mouseleave="hover = false"
          :style="{ background: hover ? solidHover : solid, boxShadow: hover ? '0 14px 34px rgba(14,14,16,.22)' : '0 6px 18px rgba(14,14,16,.12)', transform: hover ? 'translateY(-2px)' : 'none' }" class="wx-tsp-gateway-8">
          {{ ctaLabel }}
          <span :style="{ transform: hover ? 'translateX(5px)' : 'none' }" class="wx-tsp-gateway-9">
            <IconArrowRight :size="24" :stroke="2.4" />
          </span>
        </button>
        <span :style="{ color: TSP_MUTED }" class="wx-tsp-gateway-10">
          <IconLock :size="13" /> Opens your store performance dashboard
        </span>
      </div>
    </div>
  </section>
</template>

<script>
// Vue conversion of TspGateway (workspace asset 5). The original took a
// `gwRef` React ref to expose its <section>; in Vue the parent reads this
// component's $el via a template ref instead (root element is the section).
import { TSP_INK, TSP_RED, TSP_MUTED, TSP_LINE } from "./tsp.js";
import { IconArrowRight, IconLock } from "../../../components/workspace/icons.js";
import TspEyebrow from "./TspEyebrow.vue";

export default {
  name: "TspGateway",
  components: { TspEyebrow, IconArrowRight, IconLock },
  props: { ctaLabel: {}, ctaColor: {}, onEnter: Function },
  data() {
    return { hover: false, TSP_INK, TSP_MUTED, TSP_LINE };
  },
  computed: {
    solid() {
      return this.ctaColor === "red" ? TSP_RED : TSP_INK;
    },
    solidHover() {
      return this.ctaColor === "red" ? "#b81d14" : "#000";
    },
  },
};
</script>
