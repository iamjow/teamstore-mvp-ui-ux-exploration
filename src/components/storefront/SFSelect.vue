<template>
  <div class="sfx-bottom-nav-3">
    <span v-if="label" class="sf-label">{{ label }}</span>
    <button type="button" class="sf-tap sfx-select-1" @click="open = !open" :style="{ border: `1px solid ${open ? SF.ink : SF.field}`, borderRadius: '4px', color: sel ? SF.ink : SF.muted2 }">
      <span>{{ sel ? sel.label || sel : placeholder || "Select" }}</span>
      <IconChevron :size="18" :style="{ color: SF.muted, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .15s' }" />
    </button>
    <div v-if="open" class="sfx-select-2">
      <button v-for="o in options" :key="o.value || o" type="button" class="sf-tap sfx-select-3" @click="pick(o.value || o)" :style="{ background: (o.value || o) === value ? SF.soft : '#fff' }">
        {{ o.label || o }} <IconCheck v-if="(o.value || o) === value" :size="15" />
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFSelect (storefront asset 8).
import { SF } from "./sf-shared.js";
import { IconChevron, IconCheck } from "./sf-icons.js";

export default {
  name: "SFSelect",
  components: { IconChevron, IconCheck },
  props: { label: {}, value: {}, options: {}, onChange: Function, placeholder: {} },
  data() {
    return { open: false, SF };
  },
  computed: {
    sel() { return this.options.find((o) => (o.value || o) === this.value); },
  },
  methods: {
    pick(v) { this.onChange(v); this.open = false; },
  },
};
</script>
