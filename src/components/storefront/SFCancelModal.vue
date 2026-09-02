<template>
  <SFModalShell v-if="done" :on-close="onClose">
    <div class="sfx-cancel-modal-1">
      <div class="sfx-invite-3"><span class="sfx-cancel-modal-2"><IconCheck :size="30" :stroke="2.6" /></span></div>
      <div class="sf-display sfx-cart-3">Cancellation Requested</div>
      <p class="sfx-cancel-modal-3">Your request was sent to your team administrator. We'll email you once it's reviewed.</p>
      <div class="sfx-cancel-modal-4">
        <div v-for="(i, n) in order.items.filter((_, x) => picked[x])" :key="n" class="sfx-menu-drawer-5">
          <SFProductImg :src="i.img" :tone="i.tone" :label="i.name" ratio="1 / 1" :radius="8" pad="8%" :style="{ width: '44px', height: '44px', flexShrink: 0 }" />
          <div class="sfx-team-gear-card-11"><div class="sf-display sfx-filter-drawer-11">{{ i.name }}</div><div class="sf-mono sfx-confirm-10">SIZE {{ i.size }} · QTY {{ i.qty }}</div></div>
        </div>
      </div>
      <SFButton variant="primary" full :on-click="onClose">Close</SFButton>
    </div>
  </SFModalShell>
  <SFModalShell v-else :on-close="onClose" title="Request Order Cancellation">
    <p class="sfx-cancel-modal-5">A cancellation request will be sent to your administrator.</p>
    <p class="sfx-cancel-modal-6">Customized products can't be canceled once they've gone into production.</p>
    <div class="sfx-success-7">
      <SFSelect :value="reason" :on-change="(v) => (reason = v)" placeholder="Reason for cancellation" :options="CANCEL_REASONS" />
    </div>
    <textarea :value="note" @input="note = $event.target.value" placeholder="Add a note (optional)" rows="2" class="sf-input sfx-cancel-modal-7" />
    <div class="sf-mono sf-up sfx-cancel-modal-8">
      <span>Item</span><span>Qty</span>
    </div>
    <div class="sfx-cancel-modal-9">
      <button v-for="(i, n) in order.items" :key="n" class="sf-tap sfx-cancel-modal-10" @click="picked = { ...picked, [n]: !picked[n] }">
        <span :style="{ borderRadius: '5px', border: `1.6px solid ${picked[n] ? SF.ink : SF.muted2}`, background: picked[n] ? SF.ink : '#fff' }" class="sfx-filter-drawer-14"><IconCheck v-if="picked[n]" :size="12" :stroke="3" :style="{ color: '#fff' }" /></span>
        <SFProductImg :src="i.img" :tone="i.tone" :label="i.name" ratio="1 / 1" :radius="7" pad="8%" :style="{ width: '40px', height: '40px', flexShrink: 0 }" />
        <span class="sfx-team-gear-card-11"><span class="sf-display sfx-cancel-modal-11">{{ i.name }}</span><span class="sf-mono sfx-cancel-modal-12">SIZE {{ i.size }}</span></span>
        <span class="sf-display sfx-filter-drawer-11">{{ i.qty }}</span>
      </button>
    </div>
    <SFButton variant="danger" full size="lg" :disabled="!reason" :on-click="() => { S.requestCancel(order.id); done = true; }">Request Cancellation</SFButton>
  </SFModalShell>
</template>

<script>
// Vue conversion of SFCancelModal (storefront asset 14) — cancellation
// request. The original's `const reasonOpen = useS9(false);` (a useState call
// assigned without destructuring — dead) is carried as inert data.
import { SF } from "./sf-shared.js";
import { CANCEL_REASONS } from "./sf-data.js";
import { IconCheck } from "./sf-icons.js";
import SFModalShell from "./SFModalShell.vue";
import SFProductImg from "./SFProductImg.vue";
import SFSelect from "./SFSelect.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFCancelModal",
  components: { IconCheck, SFModalShell, SFProductImg, SFSelect, SFButton },
  inject: { S: "sfStore" },
  props: { order: {}, onClose: Function },
  data() {
    return {
      SF, CANCEL_REASONS,
      reason: "",
      note: "",
      picked: Object.fromEntries(this.order.items.map((_, n) => [n, true])),
      done: false,
      reasonOpen: false, // dead in the original too
    };
  },
};
</script>
