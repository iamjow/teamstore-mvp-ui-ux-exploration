<template>
  <button class="sf-card-hover sf-tap sfx-category-card-1" @click="S.go('collection', { category: cat.id })">
    <span class="sfx-category-card-2"><component :is="catIconComp" :size="23" :stroke="1.7" /></span>
    <span class="sfx-team-gear-card-11">
      <span class="sf-display sfx-category-card-3">{{ cat.label }}</span>
      <span class="sfx-category-card-4">{{ cat.desc }}</span>
    </span>
    <IconChevronRight :size="20" :style="{ color: SF.muted2 }" />
  </button>
</template>

<script>
// Vue conversion of SFCategoryCard (storefront asset 7) — the catIcon helper
// becomes a computed component lookup.
import { SF } from "./sf-shared.js";
import { IconShirt, IconBag, IconBriefcase, IconStore, IconChevronRight } from "./sf-icons.js";

export default {
  name: "SFCategoryCard",
  components: { IconChevronRight },
  inject: { S: "sfStore" },
  props: { cat: {} },
  data() {
    return { SF };
  },
  computed: {
    catIconComp() {
      const m = { shirt: IconShirt, bag: IconBag, briefcase: IconBriefcase, store: IconStore };
      return m[this.cat.icon] || IconBag;
    },
  },
};
</script>
