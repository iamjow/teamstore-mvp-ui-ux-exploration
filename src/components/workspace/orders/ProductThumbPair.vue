<template>
  <OrderThumb :product="{ ...(product || {}), kind: product?.kind || kind }" />
</template>

<script>
// Vue conversion of ProductThumbPair (workspace asset 22). `store` and
// `variant` are declared but unused in the original — kept declared.
import OrderThumb from "./OrderThumb.vue";

export default {
  name: "WxProductThumbPair",
  components: { OrderThumb },
  props: { product: {}, store: {}, kind: {}, variant: {} },
};
</script>
