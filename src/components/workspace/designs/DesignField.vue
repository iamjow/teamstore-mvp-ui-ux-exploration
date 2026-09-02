<template>
  <div>
    <div class="wx-design-field-1">{{ label }}</div>
    <div class="wx-edit-product-modal-25"><slot>{{ value || "—" }}</slot></div>
  </div>
</template>

<script>
// Vue conversion of DesignField (workspace asset 25). React-element values
// (date/time with <br>, the category span) arrive via the default slot; plain
// values via the prop.
export default {
  name: "WxDesignField",
  props: { label: {}, value: {} },
};
</script>
