<template>
  <div class="sfx-search-bar-1">
    <button class="sf-tap sfx-search-bar-2" @click="S.go('collection', { category: null })">
      <IconSearch :size="19" :stroke="1.8" :style="{ color: SF.muted }" /> {{ placeholder }}
    </button>
    <button v-if="withFilter" class="sf-tap sfx-search-bar-3" @click="S.setFilterOpen(true)" aria-label="Filters">
      <IconSliders :size="21" :stroke="1.8" />
    </button>
  </div>
</template>

<script>
// Vue conversion of SFSearchBar (storefront asset 6).
import { SF } from "./sf-shared.js";
import { IconSearch, IconSliders } from "./sf-icons.js";

export default {
  name: "SFSearchBar",
  components: { IconSearch, IconSliders },
  inject: { S: "sfStore" },
  props: { withFilter: { type: Boolean, default: true }, placeholder: { default: "Search the Team Store" } },
  data() {
    return { SF };
  },
};
</script>
