<template>
  <div class="sfx-team-gear-card-7">
    <SFAccordion label="Description" default-open>{{ p.desc }}</SFAccordion>
    <SFAccordion label="Material">100% performance polyester. Moisture-wicking, four-way stretch knit built for game-day movement.</SFAccordion>
    <SFAccordion label="Fit">Standard athletic fit. Sized true — between sizes, we recommend sizing up. Youth XS–XL · Adult S–2XL.</SFAccordion>
    <SFAccordion label="Decoration">Full-color dye sublimation. Names, numbers, logos and patterns are permanently fused into the fabric — they won't crack or peel.</SFAccordion>
    <SFAccordion label="Size Chart">
      <div class="sfx-product-info-1">
        <span v-for="t in ['Youth: 6 – 16', 'Adult: 34 – 48 chest']" :key="t" class="sf-mono sfx-product-info-2">{{ t }}</span>
      </div>
    </SFAccordion>
  </div>
</template>

<script>
// Vue conversion of SFProductInfo (storefront asset 11).
import SFAccordion from "./SFAccordion.vue";

export default {
  name: "SFProductInfo",
  components: { SFAccordion },
  props: { p: {} },
};
</script>
