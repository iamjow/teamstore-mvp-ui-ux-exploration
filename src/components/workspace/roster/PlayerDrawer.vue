<template>
  <!-- Scrim -->
  <div @click="onClose" :style="{ background: open ? 'rgba(20,20,30,.40)' : 'transparent', opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none' }" class="wx-player-drawer-1" />

  <!-- Panel -->
  <aside :style="{ transform: open ? 'translateX(0)' : 'translateX(100%)' }" class="wx-player-drawer-2">
    <!-- Header -->
    <div class="wx-player-drawer-3">
      <h2 class="wx-archive-store-modal-4">Edit Player</h2>
      <button @click="onClose" aria-label="Close" class="wx-player-drawer-4">
        <IconX :size="20" :style="{ strokeWidth: 2 }" />
      </button>
    </div>

    <!-- Body -->
    <div class="wx-player-drawer-5">
      <TextField label="First Name" :value="first" :on-change="(v) => (first = v)" />
      <TextField label="Last Name" :value="last" :on-change="(v) => (last = v)" />
      <TextField label="Name on Jersey" :value="nameOnJersey" :on-change="(v) => (nameOnJersey = v)" />
      <div>
        <TextField label="Jersey Number" :value="number" :on-change="(v) => (number = String(v).replace(/\D/g, '').slice(0, 2))" />
        <div v-if="numConflict" class="wx-player-drawer-6">
          <IconAlert :size="13" :style="{ strokeWidth: 2.2, flexShrink: 0 }" />
          Number {{ number }} is already assigned to {{ numConflict.first }} {{ numConflict.last }}
        </div>
      </div>

      <div>
        <div class="wx-player-drawer-7">Phone Number</div>
        <PhoneField :value="phone" :on-change="(v) => (phone = v)" />
      </div>

      <TextField label="Email" :value="email" :on-change="(v) => (email = v)" type="email" />

      <div v-if="homeDelivery">
        <div class="wx-player-drawer-7">
          Player Shipping Address <span class="wx-player-drawer-8">(optional)</span>
        </div>
        <TextField :value="address" :on-change="(v) => { address = v; if (addrErr) addrErr = ''; }" placeholder="Street, City, State ZIP" />
        <div v-if="validating" class="wx-player-drawer-9">
          <IconPin :size="13" :style="{ strokeWidth: 2.2, flexShrink: 0 }" /> Verifying address with map service…
        </div>
        <div v-if="!validating && addrErr" class="wx-player-drawer-6">
          <IconAlert :size="13" :style="{ strokeWidth: 2.2, flexShrink: 0 }" /> {{ addrErr }}
        </div>
        <div v-if="!validating && !addrErr && player?.addressFromCheckout && address === (player?.shippingAddress || '')" class="wx-player-drawer-10">
          <IconCart :size="13" :style="{ strokeWidth: 2.2, flexShrink: 0 }" /> Provided by the player at checkout
        </div>
      </div>

      <div>
        <div class="wx-player-drawer-7">Associated Emails</div>
        <div class="wx-player-drawer-11">
          <span v-if="associatedEmails.length === 0" class="wx-player-drawer-12">No associated emails</span>
          <span v-for="em in associatedEmails" :key="em" class="wx-player-drawer-13">
            {{ em }}
            <button @click="removeAssociated(em)" :aria-label="`Remove ${em}`" class="wx-player-drawer-14">
              <IconX :size="10" :style="{ strokeWidth: 3 }" />
            </button>
          </span>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="wx-player-drawer-15">
      <Button variant="secondary" @click="onShare(player)">Share Link</Button>
      <Button variant="primary" @click="commit" :disabled="!!numConflict || validating">{{ validating ? "Verifying…" : "Save Changes" }}</Button>
    </div>
  </aside>
</template>

<script>
// Vue conversion of PlayerDrawer (workspace asset 19) — Edit Player drawer.
// Form state re-seeds whenever `player` changes; Escape closes while open.
import Button from "../Button.vue";
import TextField from "../TextField.vue";
import PhoneField from "../PhoneField.vue";
import { IconX, IconAlert, IconPin, IconCart } from "../icons.js";
import { rosterNumberConflict } from "./roster-org.js";
import { validateAddressService } from "./manager-fields.js";

export default {
  name: "WxPlayerDrawer",
  components: { Button, TextField, PhoneField, IconX, IconAlert, IconPin, IconCart },
  props: { player: {}, existing: {}, homeDelivery: {}, onClose: Function, onSave: Function, onShare: Function },
  data() {
    return { first: "", last: "", nameOnJersey: "", number: "", phone: "", email: "", associatedEmails: [], address: "", validating: false, addrErr: "" };
  },
  computed: {
    open() { return !!this.player; },
    numConflict() { return rosterNumberConflict(this.number, this.existing, this.player?.id); },
  },
  watch: {
    player() { this.seed(); this.syncEscape(); },
  },
  mounted() {
    this.seed();
    this._esc = (e) => { if (e.key === "Escape") this.onClose(); };
    this.syncEscape();
  },
  beforeUnmount() {
    window.removeEventListener("keydown", this._esc);
  },
  methods: {
    seed() {
      const player = this.player;
      if (!player) return;
      this.first = player.first || "";
      this.last = player.last || "";
      this.nameOnJersey = player.nameOnJersey || "";
      this.number = player.number || "";
      this.phone = player.phone || "";
      this.email = player.email || "";
      this.associatedEmails = player.associatedEmails || [];
      this.address = player.shippingAddress || "";
      this.addrErr = "";
      this.validating = false;
    },
    syncEscape() {
      window.removeEventListener("keydown", this._esc);
      if (this.player) window.addEventListener("keydown", this._esc);
    },
    async commit() {
      if (rosterNumberConflict(this.number, this.existing, this.player?.id) || this.validating) return;
      let finalAddr = this.address.trim();
      // Direct-to-Home stores validate any entered address against a map service.
      if (this.homeDelivery && finalAddr && finalAddr !== (this.player?.shippingAddress || "").trim()) {
        this.validating = true;
        this.addrErr = "";
        const res = await validateAddressService(finalAddr);
        this.validating = false;
        if (!res.ok) {
          this.addrErr = "We couldn’t verify this address. Check it and try again — or leave it blank.";
          return;
        }
        finalAddr = res.normalized;
      }
      this.onSave({
        ...this.player,
        first: this.first.trim(), last: this.last.trim(),
        nameOnJersey: this.nameOnJersey.trim(), number: this.number.trim(),
        phone: this.phone.trim(), email: this.email.trim(),
        shippingAddress: finalAddr,
        // A rep-verified edit clears the “from checkout” origin flag.
        addressFromCheckout: finalAddr && finalAddr !== (this.player?.shippingAddress || "").trim() ? false : this.player?.addressFromCheckout,
        associatedEmails: this.associatedEmails,
      });
    },
    removeAssociated(em) {
      this.associatedEmails = this.associatedEmails.filter((x) => x !== em);
    },
  },
};
</script>
