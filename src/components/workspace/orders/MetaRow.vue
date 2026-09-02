<template>
  <div class="wx-meta-row-1">
    <span class="wx-summary-row-2">{{ label }}</span>
    <span class="wx-meta-row-2"><slot>{{ value || "—" }}</slot></span>
  </div>
</template>

<script>
// Vue conversion of MetaRow (workspace asset 22). React-element values (the
// tracking BlueLink) arrive via the default slot; plain values via the prop.
export default {
  name: "WxMetaRow",
  props: { label: {}, value: {} },
};
</script>
