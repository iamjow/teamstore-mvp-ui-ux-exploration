<template>
  <div class="wx-profile-read-field-1">
    <label class="wx-profile-read-field-2">
      {{ label }}
    </label>
    <slot>
      <div :style="{ fontSize: '15px', fontFamily: mono ? 'JetBrains Mono, monospace' : 'inherit' }" class="wx-profile-read-field-3">
        <span class="wx-profile-read-field-4">{{ value }}</span>
        <IconChevron v-if="dropdown" :size="18" :style="{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#a1a1aa' }" />
      </div>
    </slot>
  </div>
</template>

<script>
// Vue conversion of ProfileReadField (workspace asset 28) — read-only labeled
// field mirroring the Customizer profile layout. React's `children` element
// prop becomes the default slot (falls back to the value rendering).
// `required` is declared but unused in the original — kept declared.
import { IconChevron } from "../icons.js";

export default {
  name: "WxProfileReadField",
  components: { IconChevron },
  props: { label: {}, value: {}, required: { type: Boolean, default: false }, mono: { type: Boolean, default: false }, dropdown: { type: Boolean, default: false } },
};
</script>
