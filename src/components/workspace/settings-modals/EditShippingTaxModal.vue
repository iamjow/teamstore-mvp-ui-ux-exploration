<template>
  <EditModalShell :open="open" :on-close="onClose" :title="store.storeType === 'league' ? 'EDIT LEAGUE MANAGER INFORMATION' : 'EDIT TEAM MANAGER INFORMATION'" :width="806" :on-save="save">
    <div class="wx-edit-store-details-modal-1">
      <TextField label="First Name" :value="f.shipFirstName" :on-change="(v) => set('shipFirstName', v)" />
      <TextField label="Last Name" :value="f.shipLastName" :on-change="(v) => set('shipLastName', v)" />
    </div>
    <div class="wx-edit-store-details-modal-1">
      <TextField label="Street Address" :value="f.shipStreet" :on-change="(v) => set('shipStreet', v)" />
      <TextField label="Apt, Suite, etc" :value="f.shipApt" :on-change="(v) => set('shipApt', v)" :style="{ flex: '.6' }" />
    </div>
    <div class="wx-edit-store-details-modal-1">
      <SelectField label="Country" :value="f.shipCountry" :options="EG_COUNTRIES" :on-change="(v) => set('shipCountry', v)" />
      <SelectField label="State" :value="f.shipState" :options="EG_STATES" :on-change="(v) => set('shipState', v)" />
    </div>
    <div class="wx-edit-store-details-modal-1">
      <TextField label="City" :value="f.shipCity" :on-change="(v) => set('shipCity', v)" />
      <TextField label="Zip Code" :value="f.shipZip" :on-change="(v) => set('shipZip', v)" />
    </div>
    <div class="wx-edit-shipping-tax-modal-1">
      <SelectField label="Contact Preference" :value="f.contactPref" :options="EG_CONTACT" :on-change="(v) => set('contactPref', v)" />
      <div class="wx-step1-basics-15" />
    </div>
    <div class="wx-edit-shipping-tax-modal-2">
      <TextField label="Email" :value="f.email" :on-change="(v) => set('email', v)" type="email" />
      <div class="wx-step1-basics-15">
        <FieldLabelEG>Phone Number</FieldLabelEG>
        <PhoneField :value="f.phone" :on-change="(v) => set('phone', v)" />
      </div>
    </div>
  </EditModalShell>
</template>

<script>
// Vue conversion of EditShippingTaxModal (workspace asset 18) — the manager
// information modal. Splits shipName into first/last on seed and re-joins on
// save, exactly like the original.
import { EG_STATES } from "../wizard/wizard-shared.js";
import { EG_CONTACT, EG_COUNTRIES } from "./eg-constants.js";
import EditModalShell from "./EditModalShell.vue";
import FieldLabelEG from "./FieldLabelEG.vue";
import TextField from "../TextField.vue";
import SelectField from "../SelectField.vue";
import PhoneField from "../PhoneField.vue";

export default {
  name: "WxEditShippingTaxModal",
  components: { EditModalShell, FieldLabelEG, TextField, SelectField, PhoneField },
  props: { open: Boolean, store: {}, onClose: Function, onSave: Function },
  data() {
    return { f: {}, EG_STATES, EG_CONTACT, EG_COUNTRIES };
  },
  computed: {
    seedKey() {
      return [this.open, this.store];
    },
  },
  watch: {
    seedKey() {
      this.seed();
    },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() {
      if (!this.open) return;
      const store = this.store;
      const full = (store.shipName || "").trim();
      const sp = full.indexOf(" ");
      this.f = {
        shipFirstName: store.shipFirstName || (sp > 0 ? full.slice(0, sp) : full),
        shipLastName: store.shipLastName || (sp > 0 ? full.slice(sp + 1) : ""),
        shipStreet: store.shipStreet || "",
        shipApt: store.shipApt || "",
        shipCountry: store.shipCountry || "United States",
        shipState: store.shipState || "",
        shipCity: store.shipCity || "",
        shipZip: store.shipZip || "",
        contactPref: store.contactPref || "Email & Phone",
        email: store.email || "",
        phone: store.phone || "",
      };
    },
    set(k, v) {
      this.f = { ...this.f, [k]: v };
    },
    // Keep the combined shipName in sync for every surface that displays it.
    save() {
      this.onSave({ ...this.f, shipName: [this.f.shipFirstName, this.f.shipLastName].filter(Boolean).join(" ").trim() });
    },
  },
};
</script>
