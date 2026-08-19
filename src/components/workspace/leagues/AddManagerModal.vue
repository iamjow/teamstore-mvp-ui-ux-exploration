<template>
  <Modal :open="open" :on-close="onClose" :width="460">
    <div class="wx-add-manager-modal-1">
      <h2 class="wx-add-manager-modal-2">Add Manager</h2>
      <p class="wx-add-manager-modal-3">Invite someone to help manage this league.</p>
      <div class="wx-access-apply-form-10">
        <FloatingField label="Full Name" :value="name" :on-change="(v) => (name = v)" placeholder="Jane Smith" />
        <FloatingField label="Email" :value="email" :on-change="(v) => (email = v)" placeholder="jane@example.com" />
        <div class="wx-store-switcher-1">
          <label class="wx-add-manager-modal-4">Role</label>
          <select :value="role" @change="role = $event.target.value" class="wx-add-manager-modal-5">
            <option>Admin</option>
            <option>Manager</option>
            <option>Viewer</option>
          </select>
          <IconChevron :size="18" :style="{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b6b72', pointerEvents: 'none' }" />
        </div>
      </div>
      <div class="wx-add-manager-modal-6">
        <button @click="onClose" class="wx-create-league-modal-10">Cancel</button>
        <button @click="canAdd && onAdd({ name: name.trim(), email: email.trim(), role })" :disabled="!canAdd" :style="{ background: canAdd ? '#0e0e10' : '#e5e5e9', color: canAdd ? '#fff' : '#9a9aa1', cursor: canAdd ? 'pointer' : 'not-allowed' }" class="wx-add-manager-modal-7">Send Invite</button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of AddManagerModal (workspace asset 10). Fields reset when
// (re)opened.
import Modal from "../Modal.vue";
import { IconChevron } from "../icons.js";
import FloatingField from "./FloatingField.vue";

export default {
  name: "WxAddManagerModal",
  components: { Modal, IconChevron, FloatingField },
  props: { open: Boolean, onClose: Function, onAdd: Function },
  data() {
    return { name: "", email: "", role: "Manager" };
  },
  watch: {
    open(v) {
      if (v) { this.name = ""; this.email = ""; this.role = "Manager"; }
    },
  },
  computed: {
    canAdd() {
      return this.name.trim() && /\S+@\S+\.\S+/.test(this.email);
    },
  },
};
</script>
