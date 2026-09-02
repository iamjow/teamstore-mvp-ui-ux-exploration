<template>
  <span :style="{ background: active ? 'rgba(255,255,255,.22)' : '#ececf0', color: active ? '#fff' : '#52525a' }" class="wx-count-badge-1">{{ n }}</span>
</template>

<script>
// Vue conversion of CountBadge (workspace asset 22 leaf, pulled forward for
// phase 9) — small count badge (gray circle) used in sub-tab pills.
export default {
  name: "WxCountBadge",
  props: { n: {}, active: {} },
};
</script>
