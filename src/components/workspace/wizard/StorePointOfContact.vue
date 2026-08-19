<template>
  <div class="wx-store-point-of-contact-1">
    <div class="wx-store-point-of-contact-2">
      Displayed on the store's footer. Select the primary point of contact buyers will reach out to for this store.
    </div>
    <div class="wx-store-point-of-contact-3">
      <ContactChannel kind="email" :accent="accent"
        :mode="data.contactEmailMode" :on-mode="(v) => set({ contactEmailMode: v })"
        :sp="data.contactEmailSalesperson" :on-sp="(v) => set({ contactEmailSalesperson: v })"
        :custom="data.contactEmailCustom" :on-custom="(v) => set({ contactEmailCustom: v })" />
      <ContactChannel kind="phone" :accent="accent"
        :mode="data.contactPhoneMode" :on-mode="(v) => set({ contactPhoneMode: v })"
        :sp="data.contactPhoneSalesperson" :on-sp="(v) => set({ contactPhoneSalesperson: v })"
        :custom="data.contactPhoneCustom" :on-custom="(v) => set({ contactPhoneCustom: v })" />
    </div>
  </div>
</template>

<script>
// Vue conversion of StorePointOfContact (workspace asset 15).
import ContactChannel from "./ContactChannel.vue";

export default {
  name: "WxStorePointOfContact",
  components: { ContactChannel },
  props: { data: Object, set: Function, accent: {} },
};
</script>
