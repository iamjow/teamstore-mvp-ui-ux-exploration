<template>
  <div @mouseenter="hover = true" @mouseleave="hover = false"
    class="wx-roster-bank-row-1">
    <span :style="{ background: color }" class="wx-roster-bank-row-2">{{ mono }}</span>
    <span class="wx-manage-store-workspace-4">
      <span :style="{ color: OV_INK }" class="wx-roster-bank-row-3">{{ name }}</span>
      <span :style="{ color: OV_MUTED }" class="wx-roster-bank-row-4">{{ team }} · {{ captures }} capture{{ captures === 1 ? "" : "s" }}</span>
    </span>
    <span class="wx-roster-bank-row-5"><IconBankInbox :size="12" /> {{ proposed }} proposed</span>
    <button type="button" @click="onReview" :style="{ background: hover ? '#fff' : 'transparent', border: `1px solid ${hover ? '#d4d4d8' : 'transparent'}`, borderRadius: '6px' }" class="wx-roster-bank-row-6">Review</button>
  </div>
</template>

<script>
// Vue conversion of RosterBankRow (workspace asset 13) — one row per store
// with proposed players waiting in its bank zone. The `id` prop is absorbed
// (the caller spreads the whole row object).
import { OV_INK, OV_MUTED } from "./ov.js";
import { IconBankInbox } from "../icons.js";

export default {
  name: "WxRosterBankRow",
  components: { IconBankInbox },
  props: { id: {}, name: {}, color: {}, mono: {}, team: {}, proposed: {}, captures: {}, onReview: Function },
  data() {
    return { hover: false, OV_INK, OV_MUTED };
  },
};
</script>
