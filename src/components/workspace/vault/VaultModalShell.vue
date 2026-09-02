<template>
  <div @click="onClose" class="wx-vault-modal-shell-1">
    <div @click.stop class="wx-vault-modal-shell-2">
      <div class="wx-vault-modal-shell-3">
        <span class="wx-vault-modal-shell-4">{{ title }}</span>
        <button type="button" @click="onClose" aria-label="Close" class="wx-vault-modal-shell-5">✕</button>
      </div>
      <div class="wx-vault-modal-shell-6"><slot /></div>
      <div class="wx-vault-modal-shell-7"><slot name="footer" /></div>
    </div>
  </div>
</template>

<script>
// Vue conversion of VaultModalShell (workspace-app-integrated.jsx) — the
// children/footer element props become the default and "footer" slots.
export default {
  name: "WxVaultModalShell",
  props: { title: {}, onClose: Function },
};
</script>
