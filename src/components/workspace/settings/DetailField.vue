<template>
  <div>
    <div class="wx-detail-row-1">{{ label }}</div>
    <div :style="{ color: value ? '#6b6b72' : '#c4c4cc' }" class="wx-cross-store-pending-19">{{ value || "—" }}</div>
  </div>
</template>

<script>
// Vue conversion of DetailField (workspace asset 19).
export default {
  name: "WxDetailField",
  props: { label: {}, value: {} },
};
</script>
