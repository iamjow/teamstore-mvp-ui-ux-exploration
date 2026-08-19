<template>
  <div>
    <div class="wx-orders-tab-1">
      <button v-for="s in subs" :key="s.id" @click="sub = s.id" :style="{ background: sub === s.id ? '#0e0e10' : '#fff', color: sub === s.id ? '#fff' : '#0e0e10', border: `1px solid ${sub === s.id ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '999px' }" class="wx-orders-tab-2">
        {{ s.label }}
      </button>
    </div>
    <EmptyTabState
      icon-kind="chart"
      :title="sub === 'my' ? 'No Orders Yet' : sub === 'pending' ? 'No Pending Orders' : 'No Fan Orders'"
      :body="sub === 'my' ? 'Your placed orders will appear here once you\'ve made a purchase.' :
        sub === 'pending' ? 'When customers place orders through your team store, they\'ll appear here for review.' :
        'Fan and supporter orders will show up here as your store generates sales.'" />
  </div>
</template>

<script>
// Vue conversion of OrdersTab (workspace asset 19) — the legacy empty-state
// Orders tab (the live Dashboard renders OrdersTabV2 from asset 22; this one
// is kept for parity with the original file).
import EmptyTabState from "./EmptyTabState.vue";

export default {
  name: "WxOrdersTabLegacy",
  components: { EmptyTabState },
  data() {
    return {
      sub: "pending",
      subs: [
        { id: "my", label: "My Orders" },
        { id: "pending", label: "Pending Orders" },
        { id: "fan", label: "Fan Orders" }],
    };
  },
};
</script>
