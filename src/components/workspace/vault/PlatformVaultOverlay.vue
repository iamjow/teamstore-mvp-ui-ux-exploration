<template>
  <div v-if="open" class="wx-platform-vault-overlay-1">
    <div class="wx-platform-vault-overlay-2">
      <div class="wx-platform-vault-overlay-3">
        <span class="wx-platform-vault-overlay-4" />
        <h2 class="wx-platform-vault-overlay-5">Product Vault</h2>
        <button @click="open = false" class="wx-platform-vault-overlay-6">✕ Close</button>
      </div>
    </div>
    <div class="wx-platform-vault-overlay-7">
      <PlatformVaultBody :on-deployed="() => (open = false)" />
    </div>
  </div>
</template>

<script>
// Vue conversion of PlatformVaultOverlay (workspace-app-integrated.jsx) —
// full-screen deploy overlay opened through the window.__openVault bridge
// (registered on mount, removed on unmount, matching the [] effect).
import PlatformVaultBody from "./PlatformVaultBody.vue";

export default {
  name: "WxPlatformVaultOverlay",
  components: { PlatformVaultBody },
  data() {
    return { open: false };
  },
  mounted() {
    window.__openVault = () => { this.open = true; };
  },
  beforeUnmount() {
    delete window.__openVault;
  },
};
</script>
