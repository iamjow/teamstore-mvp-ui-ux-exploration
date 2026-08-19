<template>
  <section :style="{ borderTop: `1px solid ${TSP_LINE}` }" class="wx-tsp-features-1">
    <div class="wx-tsp-features-2">
      <div class="wx-tsp-features-3">
        <div>
          <TspEyebrow label="What you get" />
          <h2 :style="{ color: TSP_INK }" class="wx-tsp-features-4">
            Built for the way teams gear up
          </h2>
        </div>
      </div>
      <div class="wx-tsp-features-5">
        <TspFeatureCard v-for="c in cards" :key="c.title" :title="c.title" :body="c.body">
          <template #icon><component :is="c.icon" :size="26" :stroke="1.7" /></template>
        </TspFeatureCard>
      </div>
    </div>
  </section>
</template>

<script>
// Vue conversion of TspFeatures (workspace asset 5) — three-pillar grid.
import { TSP_INK, TSP_LINE } from "./tsp.js";
import { IconStore, IconDollar, IconBag } from "../../../components/workspace/icons.js";
import TspEyebrow from "./TspEyebrow.vue";
import TspFeatureCard from "./TspFeatureCard.vue";

export default {
  name: "TspFeatures",
  components: { TspEyebrow, TspFeatureCard },
  data() {
    return {
      TSP_INK, TSP_LINE,
      cards: [
        {
          icon: IconStore,
          title: "An experience to fit your needs",
          body: "Custom team stores engineered entirely around your roster's sizing run, division levels, and operational schedule.",
        },
        {
          icon: IconDollar,
          title: "Flexible pricing templates",
          body: "Complete financial transparency. Instantly adjust dealer profit margins, coach incentives, and end-user retail values per item.",
        },
        {
          icon: IconBag,
          title: "Required player packs",
          body: "Group essential uniforms into mandatory bundles to ensure your athletes are completely equipped and ready by deadline day.",
        },
      ],
    };
  },
};
</script>
