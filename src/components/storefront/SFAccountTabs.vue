<template>
  <div class="sfx-account-tabs-1">
    <button v-for="[id, label, Ico] in tabs" :key="id" class="sf-tap sfx-account-tabs-2" @click="setTab(id)" :style="{ background: tab === id ? '#fff' : 'transparent', color: tab === id ? SF.ink : SF.muted, boxShadow: tab === id ? SF.shadow : 'none' }">
      <component :is="Ico" :size="16" /> {{ label }}
    </button>
  </div>
</template>

<script>
// Vue conversion of SFAccountTabs (storefront asset 14).
import { SF } from "./sf-shared.js";
import { IconUser, IconReceipt } from "./sf-icons.js";

export default {
  name: "SFAccountTabs",
  props: { tab: {}, setTab: Function },
  data() {
    return { SF, tabs: [["profile", "Profile", IconUser], ["orders", "Orders", IconReceipt]] };
  },
};
</script>
