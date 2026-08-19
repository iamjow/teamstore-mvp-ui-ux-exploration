<template>
  <div class="wx-add-manager-modal-6">
    <button @click="onCancel" class="wx-bank-conflict-modal-5">Cancel</button>
    <button @click="!disabled && onConfirm($event)" :disabled="disabled" :style="{ background: disabled ? '#d4d4d8' : '#0e0e10', cursor: disabled ? 'not-allowed' : 'pointer' }" class="wx-bank-conflict-modal-6">{{ confirmLabel }}</button>
  </div>
</template>

<script>
// Vue conversion of RModalFooter (workspace asset 19) — cancel/confirm footer
// for the roster modals.
export default {
  name: "WxRModalFooter",
  props: { onCancel: Function, onConfirm: Function, confirmLabel: {}, disabled: {} },
};
</script>
