<template>
  <label class="wx-checkbox-1">
    <span
      @click.prevent="onChange(!checked)"
      :style="{ width: size + 'px', height: size + 'px', border: `1.5px solid ${checked ? '#0e0e10' : '#9a9aa1'}`, background: checked ? '#0e0e10' : '#fff', borderRadius: '3px' }" class="wx-checkbox-2">
      <IconCheck v-if="checked" :size="size - 4" :style="{ color: '#fff', strokeWidth: 3 }" />
    </span>
    <!-- label accepts the original string prop or a named slot (element-prop → slot convention) -->
    <span v-if="label || $slots.label" class="wx-checkbox-3"><slot name="label">{{ label }}</slot></span>
  </label>
</template>

<script>
// Vue conversion of the Checkbox primitive (workspace asset 2).
// Caller-supplied style falls through onto the root label.
import { IconCheck } from "./icons.js";

export default {
  name: "WxCheckbox",
  components: { IconCheck },
  props: {
    checked: { type: Boolean, default: false },
    onChange: Function,
    label: {},
    size: { type: Number, default: 16 },
  },
};
</script>
