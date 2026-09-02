<template>
  <div class="wx-manage-store-workspace-4">
    <div class="wx-workspace-settings-1">
      <div class="wx-canvas-panel-field-1">
        <h2 class="wx-workspace-settings-3">Product Vault</h2>
        <div class="wx-workspace-settings-4" :data-rev="rev">{{ count }} item{{ count === 1 ? "" : "s" }}</div>
      </div>
      <PlatformVaultBody row-actions :on-items-change="() => (rev = rev + 1)" :on-start-store="onStartStore" />
    </div>
  </div>
</template>

<script>
// Vue conversion of PlatformVaultPage (workspace-app-integrated.jsx) —
// dedicated Vault page reached from the main OVERVIEW / STORES / VAULT nav.
import PlatformVaultBody from "./PlatformVaultBody.vue";

export default {
  name: "WxPlatformVaultPage",
  components: { PlatformVaultBody },
  props: { onStartStore: Function },
  data() {
    return { rev: 0 };
  },
  computed: {
    count() { this.rev; return (window.__vaultItems || []).length; },
  },
};
</script>
