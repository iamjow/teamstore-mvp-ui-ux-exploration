<template>
  <div>
    <SFStepper :step="step" :steps="steps" />
    <h2 class="sf-display sfx-checkout-33" :style="{ fontSize: desktop ? '22px' : '18px', fontWeight: 800 }">{{ stepTitle }}</h2>

    <!-- ── Team Access step: team code + identity capture + consent opt-in ── -->
    <div v-if="stepName === 'Team Access'" class="sfx-checkout-13">
      <div class="sfx-checkout-18">
        <span class="sfx-checkout-19"><IconLock :size="18" /></span>
        <span class="sfx-checkout-20">
          Your cart has <strong>team gear</strong>. Enter your team code so this order routes to the right team{{ hasSupplied ? " — team-supplied items are paid by the club" : "" }}. No account needed.
        </span>
      </div>
      <SFField label="Team Code">
        <SFInput :value="gate.code" @input="setGate('code', $event.target.value.toUpperCase())" placeholder="e.g. RT47A" maxlength="5" :style="{ fontFamily: SF.mono, letterSpacing: '.12em', fontWeight: 700, textTransform: 'uppercase' }" />
      </SFField>
      <div v-if="codeOk" class="sfx-checkout-21"><IconCheck :size="14" :stroke="3" /> Code accepted — order routed to {{ TEAM.name }}, catalog scoped to your team.</div>
      <div v-else-if="gateTried" class="sfx-checkout-22">Enter the 5-character code from your coach or team rep (e.g. RT47A).</div>
      <div>
        <div class="sf-display sf-up sfx-checkout-23">Who is this order for?</div>
        <div class="sfx-cart-modal-14">
          <SFField label="Player Name"><SFInput :value="gate.player" @input="setGate('player', $event.target.value)" placeholder="First and last name" /></SFField>
          <div v-if="gateTried && gate.player.trim().length <= 1" class="sfx-checkout-24">Player name is required for team gear.</div>
          <div class="sfx-checkout-25">
            <SFField label="Email"><SFInput type="email" :value="gate.email" @input="setGate('email', $event.target.value)" placeholder="you@example.com" /></SFField>
            <SFField label="Phone · optional"><SFInput inputmode="tel" :value="gate.phone" @input="setGate('phone', $event.target.value)" placeholder="(000) 000-0000" /></SFField>
          </div>
          <div v-if="gateTried && !emailOk" class="sfx-checkout-24">Enter a valid email for order updates.</div>
        </div>
      </div>
      <label :style="{ border: `1.6px solid ${gate.optIn ? SF.ink : SF.line}`, borderRadius: '13px' }" class="sfx-checkout-26">
        <input type="checkbox" :checked="gate.optIn" @change="setGate('optIn', $event.target.checked)" class="sfx-checkout-27" />
        <span>
          <span class="sf-display sfx-checkout-28">Join the team roster so checkout is faster next time?</span>
          <span class="sfx-checkout-29">We'll share this order's player details and contact info with your team organizer for roster and fulfillment purposes. Optional — your order goes through either way.</span>
        </span>
      </label>
      <div v-if="hasSupplied && S.approvalRequired" class="sfx-checkout-30">
        <span class="sfx-checkout-31"><IconClock :size="16" /></span>
        <span class="sfx-checkout-32">This store reviews team-supplied orders — yours will be sent to the team rep for approval before it's confirmed.</span>
      </div>
    </div>

    <!-- ── Shipping ── -->
    <div v-else-if="stepName === 'Shipping'">
      <div class="sfx-checkout-3">
        <IconUser :size="15" /> Checking out as a guest — no account required.
      </div>
      <div class="sfx-cart-5">
        <SFField label="Contact Email"><SFInput type="email" placeholder="you@example.com" :value="S.guestEmail" @input="S.setGuestEmail($event.target.value)" /></SFField>
        <div class="sfx-checkout-4">We'll email a secure order link here — track, update, or cancel without an account.</div>
      </div>
      <div class="sfx-cart-modal-14">
        <SFRadioCard v-for="a in ADDRESSES" :key="a.id" :on="S.selAddress === a.id" :on-click="() => S.setSelAddress(a.id)">
          <div class="sfx-filter-drawer-10">
            <span class="sf-display sfx-cart-line-3">{{ a.name }}</span>
            <span v-if="a.default" class="sf-mono sfx-checkout-5">DEFAULT</span>
          </div>
          <div class="sfx-checkout-6">{{ a.line1 }}{{ a.line2 ? `, ${a.line2}` : "" }}<br />{{ a.city }}, {{ a.state }} {{ a.zip }}</div>
        </SFRadioCard>
      </div>
      <div v-if="addNew" class="sfx-checkout-7">
        <div class="sf-label sfx-label-row-2">New Address</div>
        <div class="sfx-add-player-3">
          <SFInput placeholder="First name" /><SFInput placeholder="Last name" />
        </div>
        <SFInput placeholder="Street address" />
        <div class="sfx-add-player-3">
          <SFInput placeholder="City" /><SFInput placeholder="State" />
        </div>
        <SFInput placeholder="ZIP code" />
        <div class="sfx-search-bar-1">
          <SFButton variant="primary" size="sm" :on-click="() => setAddNew(false)">Save Address</SFButton>
          <SFButton variant="ghost" size="sm" :on-click="() => setAddNew(false)">Cancel</SFButton>
        </div>
      </div>
      <button v-else class="sf-link sf-tap sfx-checkout-8" @click="setAddNew(true)"><IconPlus :size="15" /> Add New Address</button>
    </div>

    <!-- ── Payment ── -->
    <div v-else-if="stepName === 'Payment'">
      <div class="sfx-cart-modal-14">
        <SFRadioCard v-for="c in CARDS" :key="c.id" :on="S.selCard === c.id" :on-click="() => S.setSelCard(c.id)">
          <div class="sfx-menu-drawer-5">
            <span class="sfx-checkout-9"><span class="sfx-checkout-10" /></span>
            <div>
              <div class="sf-display sfx-checkout-11">•••• {{ c.last4 }}</div>
              <div class="sf-mono sfx-checkout-12">{{ c.name }} · Exp {{ c.exp }}</div>
            </div>
          </div>
        </SFRadioCard>
      </div>
      <div v-if="addCard" class="sfx-checkout-7">
        <div class="sf-label sfx-label-row-2">New Card</div>
        <SFInput placeholder="Cardholder name" />
        <SFInput placeholder="Card number" />
        <div class="sfx-search-bar-1">
          <SFInput placeholder="MM / YY" />
          <SFInput placeholder="CVV" />
        </div>
        <SFInput placeholder="Billing ZIP" />
        <div class="sfx-search-bar-1">
          <SFButton variant="primary" size="sm" :on-click="() => setAddCard(false)">Save Card</SFButton>
          <SFButton variant="ghost" size="sm" :on-click="() => setAddCard(false)">Cancel</SFButton>
        </div>
      </div>
      <button v-else class="sf-link sf-tap sfx-checkout-8" @click="setAddCard(true)"><IconPlus :size="15" /> Add Payment Method</button>
      <SFSecure />
    </div>

    <!-- ── Review ── -->
    <div v-else class="sfx-checkout-13">
      <div class="sfx-checkout-14">
        <div v-for="(i, n) in S.cart" :key="i.uid" :style="{ borderTop: n ? `1px solid ${SF.line2}` : '0' }" class="sfx-checkout-15">
          <SFProductImg :src="i.img" :tone="i.tone" :label="i.name" ratio="1 / 1" :radius="9" pad="8%" :style="{ width: '52px', height: '52px', flexShrink: 0 }" />
          <div class="sfx-cart-modal-9">
            <div class="sf-display sfx-cart-modal-10">{{ i.name }}</div>
            <div class="sf-mono sfx-checkout-16">SIZE {{ i.size }} · QTY {{ i.qty }}{{ i.personalization && i.personalization.name ? ` · ${i.personalization.name}` : "" }}</div>
          </div>
          <span class="sf-display sfx-cart-modal-13" :style="{ color: i.covered ? SF.covered : SF.ink }">{{ i.covered ? "$0.00" : "$" + (i.price * i.qty).toFixed(2) }}</span>
        </div>
      </div>
      <SFReviewBlock v-if="hasTeam && S.teamAccess" title="Team Access" :on-edit="() => S.setCheckoutStep(stepOf('Team Access'))">
        Team code <strong class="sfx-checkout-17">{{ S.teamAccess.code }}</strong> · for {{ S.teamAccess.player }}{{ S.teamAccess.optIn ? " · joining the team roster" : "" }}
      </SFReviewBlock>
      <SFReviewBlock title="Ship to" :on-edit="() => S.setCheckoutStep(stepOf('Shipping'))">
        <strong class="sfx-checkout-17">{{ addr.name }}</strong><br />{{ addr.line1 }}{{ addr.line2 ? `, ${addr.line2}` : "" }}, {{ addr.city }}, {{ addr.state }} {{ addr.zip }}
      </SFReviewBlock>
      <SFReviewBlock title="Payment" :on-edit="() => S.setCheckoutStep(stepOf('Payment'))">
        Mastercard •••• {{ card.last4 }} · {{ card.name }}
      </SFReviewBlock>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFCheckout's left column (storefront asset 13) — the
// React `leftCol` element var (stepper + title + the four step bodies) is
// rendered twice (desktop / mobile); it lives here so both branches share the
// same state, which the parent SFCheckout owns and passes down.
import { SF } from "./sf-shared.js";
import { TEAM, ADDRESSES, CARDS } from "./sf-data.js";
import { IconLock, IconCheck, IconClock, IconUser, IconPlus } from "./sf-icons.js";
import SFStepper from "./SFStepper.vue";
import SFField from "./SFField.vue";
import SFInput from "./SFInput.vue";
import SFRadioCard from "./SFRadioCard.vue";
import SFButton from "./SFButton.vue";
import SFSecure from "./SFSecure.vue";
import SFProductImg from "./SFProductImg.vue";
import SFReviewBlock from "./SFReviewBlock.vue";

export default {
  name: "SFCheckoutLeftCol",
  components: { IconLock, IconCheck, IconClock, IconUser, IconPlus, SFStepper, SFField, SFInput, SFRadioCard, SFButton, SFSecure, SFProductImg, SFReviewBlock },
  inject: { S: "sfStore" },
  props: { steps: {}, step: {}, stepName: {}, stepTitle: {}, stepOf: Function, gate: {}, setGate: Function, gateTried: {}, codeOk: {}, emailOk: {}, hasTeam: {}, hasSupplied: {}, addr: {}, card: {}, desktop: {}, addNew: {}, setAddNew: Function, addCard: {}, setAddCard: Function },
  data() {
    return { SF, TEAM, ADDRESSES, CARDS };
  },
};
</script>
