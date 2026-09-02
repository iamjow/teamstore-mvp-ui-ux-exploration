<template>
  <div :style="{ padding: desktop ? '0 0 64px' : '0 0 28px' }">
    <!-- Welcome / hero -->
    <div :style="{ background: desktop ? `linear-gradient(120deg, ${SF.navy}, ${SF.navyInk})` : '#fff', color: desktop ? '#fff' : SF.ink, paddingTop: desktop ? '38px' : '18px', paddingBottom: desktop ? '34px' : '18px' }">
      <div :style="{ padding: desktop ? '0 40px' : '0 20px', maxWidth: desktop ? '1180px' : 'none' }" class="sfx-pad-1">
        <div :style="{ alignItems: desktop ? 'center' : 'flex-start', gap: desktop ? '18px' : '0', flexDirection: desktop ? 'row' : 'column' }" class="sfx-home-1">
          <SFCrest v-if="desktop" :size="58" color="rgba(255,255,255,.16)" />
          <div class="sfx-team-gear-card-11">
            <h1 class="sf-display sfx-home-2" :style="{ fontSize: desktop ? '30px' : '25px', fontWeight: 900 }">
              Welcome{{ isFan ? ", Grizzlies Fan" : `, ${player.first}` }}
            </h1>
            <div class="sf-mono sf-up sfx-home-3" :style="{ color: desktop ? 'rgba(255,255,255,.7)' : SF.muted }">{{ TEAM.name }} · {{ TEAM.season }}</div>
          </div>
        </div>
      </div>
    </div>

    <div :style="{ padding: desktop ? '0 40px' : '0 20px', maxWidth: desktop ? '1180px' : 'none', marginTop: desktop ? '26px' : '16px' }" class="sfx-pad-1">
      <div :style="{ gap: desktop ? '14px' : '12px' }" class="sfx-home-4">
        <SFWindowBanner />
        <!-- Product search — brought to the home page from the shop page -->
        <div class="sfx-home-5">
          <IconSearch :size="19" :stroke="1.8" :style="{ color: SF.muted }" />
          <input :value="q" @input="q = $event.target.value" placeholder="Search the Team Store" class="sfx-home-6" />
          <button v-if="q" class="sf-tap sfx-home-7" @click="q = ''" aria-label="Clear search"><IconX :size="17" /></button>
        </div>
        <SFRequiredNudge v-if="!isFan && S.emphasis === 'spotlight'" />
      </div>
    </div>

    <!-- TEAM GEAR — rostered players only (hidden for fans and while searching) -->
    <div v-if="!isFan && teamGear.length > 0 && !q" :style="{ padding: desktop ? '0 40px' : '0 20px', maxWidth: desktop ? '1180px' : 'none', marginTop: desktop ? '40px' : '28px' }" class="sfx-pad-1">
      <SFSectionTitle :count="teamGear.length">Team Gear</SFSectionTitle>
      <div v-if="desktop" class="sfx-home-8">
        <SFTeamGearCard v-for="p in teamGear" :key="p.id" :p="p" />
      </div>
      <SFRail v-else><SFTeamGearCard v-for="p in teamGear" :key="p.id" :p="p" /></SFRail>
    </div>

    <!-- ALL PRODUCTS — everyone, including fans (team gear available, not required) -->
    <div :style="{ padding: desktop ? '0 40px' : '0 20px', maxWidth: desktop ? '1180px' : 'none', marginTop: desktop ? '40px' : '28px' }" class="sfx-pad-1">
      <SFSectionTitle :count="allProducts.length">All Products</SFSectionTitle>
      <div v-if="allProducts.length === 0" class="sfx-home-9">
        <IconSearch :size="34" :style="{ color: SF.muted2, marginBottom: '12px' }" />
        <div class="sfx-home-10">No products found</div>
        <div class="sfx-home-11">Try a different search.</div>
      </div>
      <div v-else :style="{ gridTemplateColumns: desktop ? 'repeat(4, 1fr)' : '1fr 1fr', gap: desktop ? '18px' : '12px' }" class="sfx-home-12">
        <SFProductCard v-for="p in allProducts" :key="p.id" :p="p" :compact="!desktop" />
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFHome (storefront asset 9) — team gear dominates for
// players & parents; fans get a fan-gear-led layout. The inline Wrap/Pad
// helpers are expanded per call site.
import { SF } from "./sf-shared.js";
import { TEAM, PLAYERS, PRODUCTS, teamGearFor } from "./sf-data.js";
import { IconSearch, IconX } from "./sf-icons.js";
import SFCrest from "./SFCrest.vue";
import SFWindowBanner from "./SFWindowBanner.vue";
import SFRequiredNudge from "./SFRequiredNudge.vue";
import SFSectionTitle from "./SFSectionTitle.vue";
import SFTeamGearCard from "./SFTeamGearCard.vue";
import SFProductCard from "./SFProductCard.vue";
import SFRail from "./sf-rail.js";

export default {
  name: "SFHome",
  components: { IconSearch, IconX, SFCrest, SFWindowBanner, SFRequiredNudge, SFSectionTitle, SFTeamGearCard, SFProductCard, SFRail },
  inject: { S: "sfStore" },
  data() {
    return { SF, TEAM, q: "", player: PLAYERS[0] };
  },
  computed: {
    isFan() { return this.S.viewer === "fan"; },
    teamGear() { return teamGearFor(this.S.viewer); },
    desktop() { return this.S.mode === "desktop"; },
    allProducts() {
      const q = this.q;
      return PRODUCTS.filter((p) => !q || `${p.name} ${p.sub} ${p.category}`.toLowerCase().includes(q.toLowerCase()));
    },
  },
};
</script>
