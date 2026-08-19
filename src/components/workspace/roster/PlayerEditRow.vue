<template>
  <div @keydown="onKey" :style="{ gridTemplateColumns: colsValue, borderBottom: showError || validating ? 'none' : '1px solid #f3f3f4' }" class="wx-player-edit-row-1" data-tour="roster-player-fields">
    <div></div>
    <div class="wx-player-edit-row-2">
      <RosterInput :value="first" :on-change="(v) => (first = v)" placeholder="First Name" auto-focus />
      <RosterInput :value="last" :on-change="(v) => (last = v)" placeholder="Last Name" />
    </div>
    <RosterInput :value="number" :on-change="(v) => (number = v.replace(/\D/g, '').slice(0, 2))" placeholder="#" input-mode="numeric" :max-length="2" :invalid="!!numConflict" />
    <RosterInput :value="nameOnJersey" :on-change="(v) => (nameOnJersey = v)" placeholder="Name on Jersey" />
    <RosterInput :value="email" :on-change="(v) => (email = v)" placeholder="Email" type="email" input-mode="email" :invalid="!!email && !isValidEmail(email)" />
    <RosterInput :value="phone" :on-change="(v) => (phone = formatPhone(v))" placeholder="Phone Number" type="tel" input-mode="tel" :max-length="14" :invalid="!!phone && !isValidPhone(phone)" />
    <RosterInput v-if="homeDelivery" :value="address" :on-change="(v) => { address = v; if (addrErr) addrErr = ''; }" placeholder="Player Shipping Address (optional)" :invalid="!!addrErr" />
    <div></div>
    <div class="wx-player-edit-row-3">
      <button @click="commit" :disabled="!canSave || validating" title="Save"
        :style="{ background: canSave && !validating ? '#1f9d55' : '#cfead9', cursor: canSave && !validating ? 'pointer' : 'not-allowed' }" class="wx-player-edit-row-4">
        <IconCheck :size="16" :style="{ strokeWidth: 2.6 }" />
      </button>
      <button @click="onCancel" title="Cancel"
        class="wx-player-edit-row-5">
        <IconX :size="14" :style="{ strokeWidth: 2.4 }" />
      </button>
    </div>
  </div>
  <div v-if="numConflict" class="wx-player-edit-row-6">
    <IconAlert :size="14" :style="{ strokeWidth: 2.2, flexShrink: 0 }" />
    Number {{ number }} is already assigned to {{ numConflict.first }} {{ numConflict.last }}
  </div>
  <div v-if="!numConflict && validating" class="wx-player-edit-row-7">
    <IconPin :size="14" :style="{ strokeWidth: 2.2, flexShrink: 0 }" />
    Verifying address with map service…
  </div>
  <div v-if="!numConflict && !validating && addrErr" class="wx-player-edit-row-6">
    <IconAlert :size="14" :style="{ strokeWidth: 2.2, flexShrink: 0 }" />
    {{ addrErr }}
  </div>
</template>

<script>
// Vue conversion of PlayerEditRow (workspace asset 19) — inline add/edit row.
// Shipping address is OPTIONAL (mirrors Name on Jersey) — never blocks save.
import { IconCheck, IconX, IconAlert, IconPin } from "../icons.js";
import RosterInput from "./RosterInput.vue";
import { rosterNumberConflict, isValidEmail, isValidPhone, formatPhone } from "./roster-org.js";
import { validateAddressService } from "./manager-fields.js";
import { ROSTER_COLS } from "./team-gear.js";

export default {
  name: "WxPlayerEditRow",
  components: { IconCheck, IconX, IconAlert, IconPin, RosterInput },
  props: { initial: {}, existing: {}, cols: {}, homeDelivery: {}, onCancel: Function, onSave: Function },
  data() {
    return {
      first: this.initial?.first || "",
      last: this.initial?.last || "",
      number: this.initial?.number || "",
      nameOnJersey: this.initial?.nameOnJersey || "",
      email: this.initial?.email || "",
      phone: this.initial?.phone || "",
      address: this.initial?.shippingAddress || "",
      validating: false,
      addrErr: "",
    };
  },
  computed: {
    colsValue() { return this.cols === undefined ? ROSTER_COLS : this.cols; },
    numConflict() { return rosterNumberConflict(this.number, this.existing, this.initial?.id); },
    canSave() {
      return this.first.trim() && this.last.trim() &&
        isValidEmail(this.email) && (
        !this.phone || isValidPhone(this.phone)) &&
        !this.numConflict;
    },
    showError() { return this.numConflict || this.addrErr; },
  },
  methods: {
    isValidEmail, isValidPhone, formatPhone,
    async commit() {
      if (!this.canSave || this.validating) return;
      let finalAddr = this.address.trim();
      // Direct-to-Home stores validate any entered address against a map service.
      if (this.homeDelivery && finalAddr) {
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
        ...(this.initial || {}),
        first: this.first.trim(), last: this.last.trim(),
        number: this.number.trim(), nameOnJersey: this.nameOnJersey.trim(),
        email: this.email.trim(), phone: this.phone.trim(),
        shippingAddress: finalAddr,
      });
    },
    onKey(e) {
      if (e.key === "Enter") this.commit();
      if (e.key === "Escape") this.onCancel();
    },
  },
};
</script>
