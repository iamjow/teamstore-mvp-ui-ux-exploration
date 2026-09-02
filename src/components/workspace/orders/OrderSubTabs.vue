<template>
  <SegmentedControl anchor="e9ed887639-div-181-5" :tabs="tabs" :value="value" :on-change="onChange" />
</template>

<script>
// Vue conversion of OrderSubTabs (workspace asset 22).
import SegmentedControl from "./SegmentedControl.vue";

export default {
  name: "WxOrderSubTabs",
  components: { SegmentedControl },
  props: { value: {}, onChange: Function, pendingCount: {} },
  computed: {
    tabs() {
      return [
        { id: "all", label: "All Orders" },
        { id: "pending", label: "Pending Orders", count: this.pendingCount }];
    },
  },
};
</script>
