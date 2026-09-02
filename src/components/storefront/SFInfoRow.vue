<template>
  <div class="sfx-success-7">
    <div class="sf-mono sf-up sfx-info-row-1">{{ label }}</div>
    <div class="sfx-info-row-2">{{ value }}</div>
  </div>
</template>

<script>
// Vue conversion of SFInfoRow (storefront asset 14).
export default {
  name: "SFInfoRow",
  props: { label: {}, value: {} },
};
</script>
