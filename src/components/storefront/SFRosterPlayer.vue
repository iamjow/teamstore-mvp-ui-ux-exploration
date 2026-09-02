<template>
  <div class="sfx-roster-player-1">
    <span class="sf-display sfx-roster-player-2">{{ p.number }}</span>
    <span class="sfx-cart-modal-9">
      <span class="sf-display sfx-category-card-3">{{ p.first }} {{ p.last }}</span>
      <span class="sf-mono sfx-roster-player-3">Jersey · {{ p.nameOnJersey }}</span>
    </span>
    <button v-if="p.added" type="button" class="sf-tap sfx-roster-player-4" @click="onRemove" aria-label="Remove player"><IconX :size="17" /></button>
    <span v-else class="sf-mono sfx-roster-player-5"><IconCheck :size="11" :stroke="3" /> Roster</span>
  </div>
</template>

<script>
// Vue conversion of SFRosterPlayer (storefront asset 8) — roster-matched
// player card (read-only display).
import { IconX, IconCheck } from "./sf-icons.js";

export default {
  name: "SFRosterPlayer",
  components: { IconX, IconCheck },
  props: { p: {}, onRemove: Function },
};
</script>
