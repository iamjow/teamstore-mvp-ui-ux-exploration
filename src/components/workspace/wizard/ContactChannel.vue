<template>
  <div class="wx-manage-store-workspace-4">
    <div class="wx-contact-channel-1">
      <component :is="kind === 'email' ? 'IconMail' : 'IconPhone'" :size="16" :style="{ color: accent }" />
      <span class="wx-contact-channel-2">
        {{ kind === "email" ? "Email" : "Phone" }}
      </span>
    </div>
    <div class="wx-access-apply-form-10">
      <button type="button" @click="onMode('service')" class="wx-row-1">
        <div class="wx-row-2">
          <RadioDot :on="mode === 'service'" :accent="accent" />
          <div class="wx-manage-store-workspace-4">
            <div class="wx-row-3">{{ labels.service }}</div>
            <div :style="{ fontSize: '13px', fontFamily: kind === 'email' ? 'inherit' : 'JetBrains Mono, monospace' }" class="wx-contact-channel-3">{{ serviceVal }}</div>
          </div>
        </div>
      </button>
      <button type="button" @click="onMode('salesperson')" class="wx-row-1">
        <div class="wx-row-2">
          <RadioDot :on="mode === 'salesperson'" :accent="accent" />
          <div class="wx-manage-store-workspace-4">
            <div class="wx-row-3">{{ labels.sp }}</div>
            <div v-if="mode === 'salesperson'" @click.stop class="wx-contact-channel-4">
              <SelectField label="Select a Salesperson" :value="sp"
                :on-change="onSp"
                :options="SALESPEOPLE.map((s) => ({ value: s.value, label: `${s.label} · ${s[spField]}` }))" />
            </div>
          </div>
        </div>
      </button>
      <button type="button" @click="onMode('custom')" class="wx-row-1">
        <div class="wx-row-2">
          <RadioDot :on="mode === 'custom'" :accent="accent" />
          <div class="wx-manage-store-workspace-4">
            <div class="wx-row-3">{{ labels.custom }}</div>
            <input v-if="mode === 'custom'" @click.stop :value="custom || ''" :placeholder="kind === 'email' ? 'example@email.com' : '000-000-0000'"
              :type="kind === 'email' ? 'email' : 'tel'"
              @input="onCustom($event.target.value)" class="wx-contact-channel-input-style">
          </div>
        </div>
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of ContactChannel (workspace asset 15) — one contact channel
// (email or phone) with Service / Salesperson / Custom radio rows. The
// original's inline `Row` helper is expanded into the three blocks above; its
// unused `inputStyle` const is not carried.
import { SALESPEOPLE, SERVICE_CONTACT } from "./wizard-shared.js";
import { IconMail, IconPhone } from "../icons.js";
import RadioDot from "./RadioDot.vue";
import SelectField from "../SelectField.vue";

export default {
  name: "WxContactChannel",
  components: { IconMail, IconPhone, RadioDot, SelectField },
  props: { kind: {}, mode: {}, onMode: Function, sp: {}, onSp: Function, custom: {}, onCustom: Function, accent: {} },
  data() {
    return { SALESPEOPLE };
  },
  computed: {
    serviceVal() {
      return this.kind === "email" ? SERVICE_CONTACT.email : SERVICE_CONTACT.phone;
    },
    labels() {
      return this.kind === "email"
        ? { service: "Service Email", sp: "Salesperson Email", custom: "Custom Email" }
        : { service: "Service Phone", sp: "Salesperson Phone", custom: "Custom Phone" };
    },
    spField() {
      return this.kind === "email" ? "email" : "phone";
    },
  },
};
</script>
