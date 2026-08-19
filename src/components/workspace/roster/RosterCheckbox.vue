<template>
  <button @click="onChange" :aria-pressed="!!checked" :style="{ borderRadius: '3px', background: checked || indeterminate ? '#0e0e10' : '#fff', border: `1.5px solid ${checked || indeterminate ? '#0e0e10' : '#c4c4c8'}` }" class="wx-roster-checkbox-1">
    <svg v-if="checked && !indeterminate" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6" /></svg>
    <div v-if="indeterminate" class="wx-roster-checkbox-2" />
  </button>
</template>

<script>
// Vue conversion of RosterCheckbox (workspace asset 19).
export default {
  name: "WxRosterCheckbox",
  props: { checked: {}, indeterminate: {}, onChange: Function },
};
</script>
