<template>
  <div class="sfx-cart-line-1">
    <SFProductImg :src="i.img" :tone="i.tone" :label="i.name" ratio="1 / 1" :radius="11" pad="8%" :style="{ width: desktop ? '84px' : '70px', height: desktop ? '84px' : '70px', flexShrink: 0 }" />
    <div class="sfx-cart-modal-9">
      <div class="sfx-cart-line-2">
        <div class="sf-display sfx-cart-line-3">{{ i.name }}</div>
        <button class="sf-tap sfx-cart-line-4" @click="S.removeFromCart(i.uid)" aria-label="Remove"><IconTrash :size="17" /></button>
      </div>
      <div class="sf-mono sfx-cart-modal-12">
        SIZE {{ i.size }}{{ i.personalization && i.personalization.name ? ` · ${i.personalization.name}` : "" }}{{ i.personalization && i.personalization.number ? ` #${i.personalization.number}` : "" }}
      </div>
      <div class="sfx-team-gear-card-7"><SFBadge v-if="i.badge" :kind="i.badge" /></div>
      <div class="sfx-cart-line-5">
        <SFQty :value="i.qty" :on-change="(q) => S.setQty(i.uid, q)" :size="30" />
        <div class="sf-display sfx-cart-line-6" :style="{ color: i.covered ? SF.covered : SF.ink }">{{ i.covered ? "$0.00" : "$" + (i.price * i.qty).toFixed(2) }}</div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFCartLine (storefront asset 12).
import { SF } from "./sf-shared.js";
import { IconTrash } from "./sf-icons.js";
import SFProductImg from "./SFProductImg.vue";
import SFBadge from "./SFBadge.vue";
import SFQty from "./SFQty.vue";

export default {
  name: "SFCartLine",
  components: { IconTrash, SFProductImg, SFBadge, SFQty },
  inject: { S: "sfStore" },
  props: { i: {}, desktop: {} },
  data() {
    return { SF };
  },
};
</script>
