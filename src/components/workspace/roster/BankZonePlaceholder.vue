<template>
  <div class="wx-bank-zone-placeholder-1">
    <span class="wx-bank-zone-placeholder-2"><IconBankInbox :size="18" /></span>
    <div class="wx-manage-store-workspace-4">
      <div class="wx-bank-zone-placeholder-3">
        <span class="wx-bank-zone-placeholder-4">Bank Zone</span>
        <span class="wx-bank-zone-placeholder-5">Coming soon</span>
      </div>
      <div class="wx-bank-zone-placeholder-6">Team-gear checkout captures will land here for review — commit them to {{ teamName || "the roster" }} with one click.</div>
    </div>
    <span class="wx-bank-zone-placeholder-7">0 issued · 0 committed · 0 outstanding</span>
  </div>
</template>

<script>
// Vue conversion of BankZonePlaceholder (workspace asset 19).
import { IconBankInbox } from "../icons.js";

export default {
  name: "WxBankZonePlaceholder",
  components: { IconBankInbox },
  props: { teamName: {} },
};
</script>
