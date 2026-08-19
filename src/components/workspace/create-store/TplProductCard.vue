<template>
  <div
    @mouseenter="hover = true" @mouseleave="hover = false"
    class="wx-tpl-product-card-1">
    <!-- Image tile -->
    <div
      @click="selectable && onToggle && onToggle()"
      :style="{ cursor: selectable ? 'pointer' : 'default', outline: active ? `2.5px solid ${accent}` : '2.5px solid transparent', outlineOffset: '-2.5px', boxShadow: hover && selectable && !active ? '0 8px 22px rgba(20,20,30,.10)' : 'none' }" class="wx-tpl-product-card-2">
      <img :src="`assets/products/${p.photo}.png`" :alt="p.title" class="wx-tpl-product-card-3">
      <!-- team-color trim + role tag (photos ship pre-branded) -->
      <span v-if="p.role" class="wx-tpl-product-card-4">{{ p.role }}</span>
      <!-- selection badge -->
      <span v-if="active" :style="{ background: accent }" class="wx-tpl-product-card-5">
        <IconCheck :size="15" :style="{ strokeWidth: 3.4 }" />
      </span>
      <!-- hover add affordance -->
      <span v-if="selectable && !included && hover" class="wx-tpl-product-card-6">
        <IconPlus :size="13" :style="{ strokeWidth: 2.8 }" /> ADD TO STORE
      </span>
    </div>
    <!-- Info block -->
    <div class="wx-tpl-product-card-7">
      <div class="wx-tpl-product-card-8">
        <div class="wx-tpl-product-card-9">{{ p.title }}</div>
        <span class="wx-tpl-product-card-10">{{ p.tag }}</span>
      </div>
      <div class="wx-tpl-product-card-11">
        <span class="wx-tpl-product-card-12" />
        {{ p.fulfill }}
      </div>
      <div class="wx-tpl-product-card-13">{{ p.ships }}</div>
      <div class="wx-tpl-product-card-14">
        <strong class="wx-tpl-product-card-15">MSRP ${{ p.msrp }}</strong> <span class="wx-create-group-modal-7">- Team Pricing Available</span>
      </div>
      <!-- include control -->
      <div v-if="locked" :style="{ color: accent }" class="wx-tpl-product-card-16">
        <IconCheck :size="14" :style="{ strokeWidth: 3.2 }" /> BASELINE · INCLUDED
      </div>
      <button v-else type="button" @click="onToggle" :style="{ borderRadius: '8px', border: included ? `1.5px solid ${accent}` : '1.5px solid #d4d4d8', background: included ? `${accent}0d` : '#fff', color: included ? accent : '#0e0e10' }" class="wx-tpl-product-card-17"
        @mouseenter="(e) => { if (!included) e.currentTarget.style.borderColor = '#0e0e10'; }"
        @mouseleave="(e) => { if (!included) e.currentTarget.style.borderColor = '#d4d4d8'; }">
        <template v-if="included"><IconCheck :size="14" :style="{ strokeWidth: 3.2 }" /> IN STORE</template>
        <template v-else><IconPlus :size="14" :style="{ strokeWidth: 2.6 }" /> ADD TO STORE</template>
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of TplProductCard (workspace asset 14) — one product card in
// the template catalog grid. The brand/compact props are carried over from
// the original signature (its render didn't use them either).
import { TPL_PRODUCTS } from "./template-shared.js";
import { IconCheck, IconPlus } from "../icons.js";

export default {
  name: "WxTplProductCard",
  components: { IconCheck, IconPlus },
  props: { id: {}, included: Boolean, locked: Boolean, onToggle: Function, brand: {}, accent: {}, compact: Boolean },
  data() {
    return { hover: false };
  },
  computed: {
    p() {
      return TPL_PRODUCTS[this.id];
    },
    selectable() {
      return !this.locked;
    },
    active() {
      return this.included || this.locked;
    },
  },
};
</script>
