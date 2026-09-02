<template>
  <label class="sfx-field-1">
    <span class="sf-label">{{ label }}</span>
    <slot />
  </label>
</template>

<script>
// Vue conversion of SFField (storefront asset 8) — lightweight form field.
export default {
  name: "SFField",
  props: { label: {} },
};
</script>
