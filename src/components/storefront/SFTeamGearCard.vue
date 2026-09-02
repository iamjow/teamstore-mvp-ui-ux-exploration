<template>
  <div class="sf-card-hover sfx-team-gear-card-1">
    <div class="sfx-bottom-nav-3">
      <SFProductImg :src="p.img" :tone="p.tone" :label="p.name" :radius="0" :ratio="wide ? '4 / 3' : '1 / 1'" pad="9%" />
      <div class="sfx-team-gear-card-2">
        <SFBadge :kind="p.teamSetting === 'supplied' ? 'supplied' : 'required'" />
      </div>
      <span v-if="p.due && p.teamSetting === 'required'" class="sf-mono sfx-team-gear-card-3">
        <IconClock :size="12" /> DUE {{ p.due.toUpperCase() }}
      </span>
    </div>
    <div class="sfx-team-gear-card-4">
      <div class="sf-display sfx-team-gear-card-5">{{ p.name }}</div>
      <div class="sfx-team-gear-card-6">{{ p.sub }}</div>
      <div class="sfx-team-gear-card-7"><SFPrice :value="pr.value" :msrp="pr.msrp" :covered="pr.covered" :size="17" /></div>
      <div v-if="p.type === 'bundle'" class="sfx-team-gear-card-8">
        <div v-for="it in p.items" :key="it.id" class="sfx-team-gear-card-9">
          <SFProductImg :src="it.img" :tone="it.tone" :label="it.name" :radius="7" ratio="1 / 1" pad="6%" :style="{ width: '36px', height: '36px', flexShrink: 0 }" />
          <span class="sfx-team-gear-card-10">{{ it.name }}</span>
        </div>
      </div>
      <div class="sfx-team-gear-card-11" />
      <SFButton :on-click="open" full size="md" :style="{ marginTop: '16px' }">
        {{ p.type === "bundle" || p.personalize ? "Configure & Add" : "Select Size & Add" }}
      </SFButton>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFTeamGearCard (storefront asset 7) — priority team-gear
// card (Required / Supplied).
import { cardPrice } from "./sf-cards-shared.js";
import { IconClock } from "./sf-icons.js";
import SFProductImg from "./SFProductImg.vue";
import SFBadge from "./SFBadge.vue";
import SFPrice from "./SFPrice.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFTeamGearCard",
  components: { IconClock, SFProductImg, SFBadge, SFPrice, SFButton },
  inject: { S: "sfStore" },
  props: { p: {}, wide: { type: Boolean, default: false } },
  computed: {
    pr() { return cardPrice(this.p, this.S.viewer); },
  },
  methods: {
    open() { this.S.go(this.p.type === "bundle" ? "bundle" : "pdp", { id: this.p.id }); },
  },
};
</script>
