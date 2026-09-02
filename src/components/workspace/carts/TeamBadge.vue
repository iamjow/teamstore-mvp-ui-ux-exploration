<template>
  <img v-if="option.logo" :src="option.logo" alt="" class="wx-team-badge-1" />
  <span v-else :style="{ borderRadius: '50%', background: option.color || '#e1251b', border: (option.color || '').toLowerCase() === '#ffffff' ? '1px solid #d4d4d8' : 'none' }" class="wx-team-badge-2">{{ option.label?.[0]?.toUpperCase() || "T" }}</span>
</template>

<script>
// Vue conversion of TeamBadge (workspace asset 24).
export default {
  name: "WxTeamBadge",
  props: { option: {} },
};
</script>
