<template>
  <div v-if="S.windowState === 'closed'" class="sfx-window-banner-1">
    <IconLock :size="18" :style="{ color: SF.cancel, flexShrink: 0 }" />
    <div class="sfx-team-gear-card-11">
      <div class="sfx-window-banner-2">Ordering is closed</div>
      <div class="sfx-window-banner-3">This store closed on {{ TEAM.deadline }}. Browse only.</div>
    </div>
  </div>
  <div v-else :style="{ background: closing ? SF.requiredBg : SF.coveredBg, border: `1px solid ${closing ? SF.required : SF.covered}22`, borderRadius: '12px' }" class="sfx-window-banner-4">
    <IconClock :size="18" :style="{ color: closing ? SF.required : SF.covered, flexShrink: 0 }" />
    <div class="sfx-team-gear-card-11">
      <div :style="{ color: closing ? SF.required : SF.covered }" class="sfx-filter-drawer-11">{{ closing ? "Ordering closes soon" : "Store is open for orders" }}</div>
      <div class="sfx-window-banner-3">{{ closing ? "Only 3 days left — order by " + TEAM.deadline : "Order your team gear by " + TEAM.deadline }}</div>
    </div>
    <span v-if="closing" class="sf-mono sfx-window-banner-5">3 DAYS</span>
  </div>
</template>

<script>
// Vue conversion of SFWindowBanner (storefront asset 9) — ordering-window
// banner.
import { SF } from "./sf-shared.js";
import { TEAM } from "./sf-data.js";
import { IconLock, IconClock } from "./sf-icons.js";

export default {
  name: "SFWindowBanner",
  components: { IconLock, IconClock },
  inject: { S: "sfStore" },
  data() {
    return { SF, TEAM };
  },
  computed: {
    closing() { return this.S.windowState === "closing"; },
  },
};
</script>
