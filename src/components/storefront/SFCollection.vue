<template>
  <div class="sf-fade" :style="{ padding: desktop ? '0 0 64px' : '0 0 24px' }">
    <div :style="{ padding: desktop ? '30px 40px 0' : '16px 20px 0', maxWidth: desktop ? '1180px' : 'none' }" class="sfx-pad-1">
      <h1 class="sf-display sfx-home-2" :style="{ fontSize: desktop ? '28px' : '23px', fontWeight: 900 }">{{ title }}</h1>
      <div class="sfx-collection-1">{{ list.length }} {{ list.length === 1 ? "product" : "products" }}</div>

      <!-- search + filter -->
      <div class="sfx-collection-2">
        <div class="sfx-collection-3">
          <IconSearch :size="19" :stroke="1.8" :style="{ color: SF.muted }" />
          <input :value="q" @input="q = $event.target.value" placeholder="Search products" class="sfx-home-6" />
          <button v-if="q" class="sf-tap sfx-home-7" @click="q = ''"><IconX :size="17" /></button>
        </div>
        <button class="sf-tap sfx-search-bar-3" @click="S.setFilterOpen(true)" aria-label="Filters"><IconSliders :size="21" :stroke="1.8" /></button>
        <div v-if="desktop" class="sfx-bottom-nav-3">
          <button class="sf-tap sfx-collection-4" @click="sortOpen = !sortOpen">
            <IconSort :size="17" /> {{ sort }} <IconChevron :size="15" :style="{ color: SF.muted }" />
          </button>
          <div v-if="sortOpen" class="sfx-collection-5">
            <button v-for="o in SORT_OPTS" :key="o" class="sf-tap sfx-collection-6" @click="sort = o; sortOpen = false;" :style="{ background: o === sort ? SF.soft : '#fff' }">{{ o }}</button>
          </div>
        </div>
      </div>

      <!-- active filter chips -->
      <div class="sfx-collection-7">
        <span class="sf-mono sfx-collection-8">Active</span>
        <span v-for="c in activeChips" :key="c" class="sf-mono sfx-collection-9">
          {{ c }} <IconX :size="12" :style="{ color: SF.muted }" />
        </span>
      </div>
    </div>

    <!-- grid -->
    <div :style="{ padding: desktop ? '22px 40px 0' : '18px 20px 0', maxWidth: desktop ? '1180px' : 'none' }" class="sfx-pad-1">
      <div v-if="list.length === 0" class="sfx-collection-10">
        <IconSearch :size="34" :style="{ color: SF.muted2, marginBottom: '12px' }" />
        <div class="sfx-home-10">No products found</div>
        <div class="sfx-home-11">Try a different search or clear your filters.</div>
      </div>
      <div v-else :style="{ gridTemplateColumns: desktop ? 'repeat(4, 1fr)' : '1fr 1fr', gap: desktop ? '18px' : '12px' }" class="sfx-home-12">
        <SFProductCard v-for="p in list" :key="p.id" :p="p" :compact="!desktop" />
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFCollection (storefront asset 10) — product listing /
// collection page with search, sort, filters.
import { SF } from "./sf-shared.js";
import { PRODUCTS } from "./sf-data.js";
import { cardPrice } from "./sf-cards-shared.js";
import { IconSearch, IconX, IconSliders, IconSort, IconChevron } from "./sf-icons.js";
import SFProductCard from "./SFProductCard.vue";

const SORT_OPTS = ["Featured", "Price: Low to High", "Price: High to Low", "Newest", "Name A–Z"];

export default {
  name: "SFCollection",
  components: { IconSearch, IconX, IconSliders, IconSort, IconChevron, SFProductCard },
  inject: { S: "sfStore" },
  data() {
    return { SF, SORT_OPTS, q: "", sort: "Featured", sortOpen: false };
  },
  computed: {
    cat() { return this.S.route.params.category; },
    desktop() { return this.S.mode === "desktop"; },
    list() {
      const { cat, q } = this;
      let list = PRODUCTS.filter((p) => {
        if (cat && p.category !== cat) return false;
        if (q && !(`${p.name} ${p.sub}`.toLowerCase().includes(q.toLowerCase()))) return false;
        return true;
      });
      const price = (p) => cardPrice(p, this.S.viewer).value;
      if (this.sort === "Price: Low to High") list = [...list].sort((a, b) => price(a) - price(b));
      if (this.sort === "Price: High to Low") list = [...list].sort((a, b) => price(b) - price(a));
      if (this.sort === "Name A–Z") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
      return list;
    },
    title() { return this.cat || "All Products"; },
    activeChips() { return [this.S.viewer !== "fan" ? "Men/Boys" : null, "Basketball", this.cat].filter(Boolean); },
  },
};
</script>
