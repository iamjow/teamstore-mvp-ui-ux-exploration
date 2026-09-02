<template>
  <div data-tour="add-product" class="wx-add-product-choices-1">
    <button v-for="c in CHOICES" :key="c.id" @click="onChoice(c.label)" class="wx-add-product-choices-2"
      @mouseenter="
        $event.currentTarget.style.borderColor = '#0e0e10';
        $event.currentTarget.style.background = '#fafafb';
        $event.currentTarget.style.transform = 'translateY(-2px)';
        $event.currentTarget.style.boxShadow = '0 6px 16px rgba(20,20,30,.08)';
      "
      @mouseleave="
        $event.currentTarget.style.borderColor = '#ececf0';
        $event.currentTarget.style.background = '#fff';
        $event.currentTarget.style.transform = 'translateY(0)';
        $event.currentTarget.style.boxShadow = 'none';
      ">
      <div class="wx-add-product-choices-3">
        <svg v-if="c.id === 'customize'" width="44" height="44" viewBox="0 0 40 40" fill="none">
          <circle cx="14" cy="13" r="6" fill="#3acc7a" />
          <circle cx="26" cy="13" r="6" fill="#e1251b" />
          <circle cx="20" cy="23" r="6" fill="#2563eb" />
          <rect x="22" y="22" width="14" height="3" rx="1.5" transform="rotate(35 22 22)" fill="#0e0e10" />
        </svg>
        <IconCart v-else-if="c.id === 'cart'" :size="40" />
        <svg v-else width="44" height="44" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="wx-step1-basics-46">
          <path d="M12 10l4-3h8l4 3 3 3-3 4h-2v13a1 1 0 0 1-1 1H15a1 1 0 0 1-1-1V17h-2l-3-4 3-3z" />
        </svg>
      </div>
      <div class="wx-add-product-choices-4">{{ c.label }}</div>
    </button>
  </div>
</template>

<script>
// Vue conversion of AddProductChoices (workspace asset 19) — three big choice
// cards, reusable inline and inside the modal. The React `icon` elements are
// rendered by id per choice.
import { IconCart } from "../icons.js";

const CHOICES = [
  { id: "customize", label: "Customize New Product" },
  { id: "cart", label: "Add From Cart" },
  { id: "saved", label: "Add Saved Design" },
];

export default {
  name: "WxAddProductChoices",
  components: { IconCart },
  props: { onChoice: Function },
  data() {
    return { CHOICES };
  },
};
</script>
