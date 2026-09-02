<template>
  <div class="wx-leagues-grid-2">
    <div class="wx-orders-empty-1">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="8" y1="16" x2="8" y2="12" /><line x1="12" y1="16" x2="12" y2="8" /><line x1="16" y1="16" x2="16" y2="10" />
      </svg>
    </div>
    <div class="wx-empty-tab-state-3">{{ search ? "No matching orders" : m.title }}</div>
    <div class="wx-empty-tab-state-4">
      {{ search ? "Try a different name, email, or order number." : m.body }}
    </div>
  </div>
</template>

<script>
// Vue conversion of OrdersEmpty (workspace asset 22) — empty state (no
// orders / not seeded).
const MAP = {
  all: { title: "No Orders Yet", body: "Rep-placed and fan orders will appear here once purchases are made through your team store." },
  pending: { title: "No Pending Orders", body: "When customers place orders through your team store, they'll appear here for review." },
  fan: { title: "No Fan Orders", body: "Fan and supporter orders will show up here as your store generates sales." },
};

export default {
  name: "WxOrdersEmpty",
  props: { sub: {}, search: {} },
  computed: {
    m() { return MAP[this.sub] || MAP.all; },
  },
};
</script>
