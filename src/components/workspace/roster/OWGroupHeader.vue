<template>
  <div class="wx-owgroup-header-1">
    <span :style="{ background: tone }" class="wx-owgroup-header-2" />
    <span class="wx-owgroup-header-3">{{ label }}</span>
    <span class="wx-owgroup-header-4">{{ count }}</span>
  </div>
</template>

<script>
// Vue conversion of OWGroupHeader (workspace asset 19).
export default {
  name: "WxOWGroupHeader",
  props: { label: {}, count: {}, tone: {} },
};
</script>
