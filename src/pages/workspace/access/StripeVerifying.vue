<template>
  <div class="wx-access-pending-1">
    <div class="wx-stripe-verifying-1">
      <div class="wx-access-pending-3">
        <template v-if="!done">
          <div class="wx-access-pending-4" />
          <div :style="{ borderRadius: '50%', border: '2px solid transparent', borderTopColor: STRIPE, borderRightColor: STRIPE }" class="wx-stripe-verifying-2" />
        </template>
        <span v-if="done" class="wx-stripe-verifying-3">
          <IconCheck :size="38" :style="{ strokeWidth: 3 }" />
        </span>
        <div v-if="!done" :style="{ color: STRIPE }" class="wx-access-pending-6">
          <IconLock :size="26" />
        </div>
      </div>

      <div class="wx-access-pending-7">{{ done ? "Verified" : "Verifying with Stripe" }}</div>

      <h1 class="wx-stripe-verifying-4">{{ done ? "You're All Set" : "Verifying Your Business" }}</h1>

      <p class="wx-stripe-verifying-5">
        {{ done
          ? "Your business is verified. Opening your Team Stores dashboard…"
          : "We’re confirming your business entity and banking details through Stripe. This only takes a moment — no manual review, no waiting." }}
      </p>
    </div>
    <component :is="'style'">@keyframes accSpin { to { transform: rotate(360deg) } } @keyframes accPop { from { transform: scale(.3); opacity: 0 } to { transform: scale(1); opacity: 1 } }</component>
  </div>
</template>

<script>
// Vue conversion of StripeVerifying (workspace asset 8) — automated approval
// (no-access flow). Business details are verified instantly via Stripe; this
// brief step animates the check (1500ms), then hands straight off to the
// dashboard via onDone() at 2400ms. No 24–48 hr wait.
import { IconCheck, IconLock } from "../../../components/workspace/icons.js";

export default {
  name: "WxStripeVerifying",
  components: { IconCheck, IconLock },
  props: { onDone: Function },
  data() {
    return { done: false, STRIPE: "#635bff" };
  },
  mounted() {
    this._t1 = setTimeout(() => { this.done = true; }, 1500);
    this._t2 = setTimeout(() => { this.onDone && this.onDone(); }, 2400);
  },
  beforeUnmount() {
    clearTimeout(this._t1);
    clearTimeout(this._t2);
  },
};
</script>
