<template>
  <span :style="{ background: color }" class="sfx-dot-1" />
</template>

<script>
// Vue conversion of SFDot (storefront asset 3).
export default {
  name: "SFDot",
  props: { color: {} },
};
</script>
