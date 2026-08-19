<template>
  <div @mouseenter="hover = true" @mouseleave="hover = false" :style="{ border: `1px solid ${hover ? TSP_INK : TSP_LINE}`, borderRadius: '6px', transform: hover ? 'translateY(-3px)' : 'none', boxShadow: hover ? '0 16px 38px rgba(20,20,30,.08)' : 'none' }" class="wx-tsp-feature-card-1">
    <!-- top row: icon + arrow indicator -->
    <div class="wx-tsp-feature-card-2">
      <span :style="{ border: `1px solid ${hover ? TSP_INK : TSP_LINE}`, borderRadius: '6px', color: TSP_INK }" class="wx-tsp-feature-card-3">
        <slot name="icon" />
      </span>
      <span :style="{ color: hover ? TSP_RED : '#c2c2c8' }" class="wx-tsp-feature-card-4">
        <IconExternal :size="20" :stroke="2" />
      </span>
    </div>
    <h3 :style="{ color: TSP_INK }" class="wx-tsp-feature-card-5">{{ title }}</h3>
    <p :style="{ color: TSP_MUTED }" class="wx-tsp-feature-card-6">{{ body }}</p>
  </div>
</template>

<script>
// Vue conversion of TspFeatureCard (workspace asset 5). The original took the
// icon as a React-element prop; here it arrives as the "icon" slot.
import { TSP_INK, TSP_RED, TSP_MUTED, TSP_LINE } from "./tsp.js";
import { IconExternal } from "../../../components/workspace/icons.js";

export default {
  name: "TspFeatureCard",
  components: { IconExternal },
  props: { title: {}, body: {} },
  data() {
    return { hover: false, TSP_INK, TSP_RED, TSP_MUTED, TSP_LINE };
  },
};
</script>
