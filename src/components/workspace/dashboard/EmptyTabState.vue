<template>
  <div class="wx-empty-tab-state-1">
    <div :style="{ background: iconKind === 'chart' ? '#dff5ea' : '#e7f0fc', color: iconKind === 'chart' ? '#1f9d55' : '#2563eb' }" class="wx-empty-tab-state-2">
      <svg v-if="iconKind === 'chart'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="8" y1="16" x2="8" y2="12" />
        <line x1="12" y1="16" x2="12" y2="8" />
        <line x1="16" y1="16" x2="16" y2="10" />
      </svg>
      <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="14" y2="17" />
      </svg>
    </div>
    <div class="wx-empty-tab-state-3">{{ title }}</div>
    <div class="wx-empty-tab-state-4">{{ body }}</div>
  </div>
</template>

<script>
// Vue conversion of EmptyTabState (workspace asset 19). The Chart/Doc icon
// helpers are expanded inline (both were called with size 22 by this
// component — the ChartIcon/DocIcon defaults of 20/18 were only defaults).
export default {
  name: "WxEmptyTabState",
  props: { iconKind: { default: "chart" }, title: {}, body: {} },
};
</script>
