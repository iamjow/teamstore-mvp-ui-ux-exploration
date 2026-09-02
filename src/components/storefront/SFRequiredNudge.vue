<template>
  <button class="sf-tap sfx-required-nudge-1" @click="S.go('bundle', { id: 'home-kit' })">
    <span class="sfx-required-nudge-2"><IconAlert :size="21" :style="{ color: '#ffc46b' }" /></span>
    <span class="sfx-team-gear-card-11">
      <span class="sf-display sfx-required-nudge-3">2 required items to order</span>
      <span class="sfx-required-nudge-4">
        {{ S.viewer === "parent" ? `For #${player.number} ${player.first} ${player.last}` : "Finish your season setup" }}
      </span>
    </span>
    <IconChevronRight :size="20" :style="{ color: 'rgba(255,255,255,.7)' }" />
  </button>
</template>

<script>
// Vue conversion of SFRequiredNudge (storefront asset 9) — required-gear
// progress nudge (parent / player).
import { PLAYERS } from "./sf-data.js";
import { IconAlert, IconChevronRight } from "./sf-icons.js";

export default {
  name: "SFRequiredNudge",
  components: { IconAlert, IconChevronRight },
  inject: { S: "sfStore" },
  data() {
    return { player: PLAYERS[0] };
  },
};
</script>
