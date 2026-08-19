<template>
  <div class="wx-team-stores-portal-1">
    <TspHero :variant="heroVariant" :headline-key="headlineKey" :on-explore="scrollToGateway" />
    <TspGateway ref="gw" :cta-label="ctaLabel" :cta-color="ctaColor" :on-enter="onEnter" />
    <TspFeatures />
  </div>
</template>

<script>
// Vue conversion of the composed Team Stores Portal (workspace asset 5) —
// the branded intermediate landing that sits between the public storefront
// ("TEAM STORES" header click) and the dense Overview dashboard.
import TspHero from "./TspHero.vue";
import TspGateway from "./TspGateway.vue";
import TspFeatures from "./TspFeatures.vue";

export default {
  name: "WxTeamStoresPortal",
  components: { TspHero, TspGateway, TspFeatures },
  props: {
    onEnter: Function,
    headlineKey: { default: "fulfillment" },
    heroVariant: { default: "cinematic" },
    ctaLabel: { default: "Enter Store Manager" },
    ctaColor: { default: "black" },
  },
  methods: {
    scrollToGateway() {
      const el = this.$refs.gw && this.$refs.gw.$el;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: "smooth" });
    },
  },
};
</script>
