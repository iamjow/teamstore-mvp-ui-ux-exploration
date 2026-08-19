<template>
  <button
    type="button"
    @click="onPick(item)"
    class="wx-sport-card-1"
    @mouseenter="(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.filter = 'drop-shadow(0 6px 14px rgba(20,20,30,.12))'; }"
    @mouseleave="(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.filter = 'none'; }"
    @focus="(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; }"
    @blur="(e) => { e.currentTarget.style.transform = 'translateY(0)'; }"
    :aria-label="item.label"
  >
    <img
      :src="CARD_DIR + item.img"
      :alt="item.label"
      draggable="false"
      class="wx-sport-card-2"
    >
  </button>
</template>

<script>
// Vue conversion of SportCard (workspace asset 23).
import { CARD_DIR } from "./catalogs.js";

export default {
  name: "WxSportCard",
  props: { item: Object, onPick: Function },
  data() {
    return { CARD_DIR };
  },
};
</script>
