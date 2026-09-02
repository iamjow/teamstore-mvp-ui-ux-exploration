<template>
  <div v-if="!dismissed && done" class="sfx-guest-account-offer-1">
    <span class="sfx-guest-account-offer-2"><IconCheck :size="18" :stroke="2.6" /></span>
    <span class="sfx-guest-account-offer-3">Account created — your address and payment details are saved for the next gear run.</span>
  </div>
  <div v-else-if="!dismissed" class="sfx-guest-account-offer-4">
    <div class="sf-display sfx-cart-line-6">Save your info for next time?</div>
    <p class="sfx-guest-account-offer-5">Totally optional — create an account to keep your address and payment on file for faster checkout on the next gear run.</p>
    <div class="sfx-cart-modal-14">
      <SFField label="Email"><SFInput :value="email || ''" @input="() => {}" /></SFField>
      <SFField label="Password"><SFInput type="password" :value="pass" @input="pass = $event.target.value" placeholder="8+ characters" /></SFField>
    </div>
    <div class="sfx-collection-2">
      <SFButton variant="primary" :disabled="pass.length < 8" :on-click="() => { if (pass.length >= 8) done = true; }" :style="{ flex: 1 }">Create Account</SFButton>
      <SFButton variant="light" :on-click="() => (dismissed = true)" :style="{ flex: 1 }">No Thanks</SFButton>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFGuestAccountOffer (storefront asset 13) — post-purchase
// account offer, optional and encouraged, never required (Epic E).
import { IconCheck } from "./sf-icons.js";
import SFField from "./SFField.vue";
import SFInput from "./SFInput.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFGuestAccountOffer",
  components: { IconCheck, SFField, SFInput, SFButton },
  props: { email: {} },
  data() {
    return { pass: "", done: false, dismissed: false };
  },
};
</script>
