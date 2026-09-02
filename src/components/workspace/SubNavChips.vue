<template>
  <div class="wx-edit-product-modal-33" :data-comment-anchor="anchor">
    <button v-for="t in tabs" :key="t.id" @click="onChange(t.id)" :style="{ background: value === t.id ? '#0e0e10' : '#fff', color: value === t.id ? '#fff' : '#0e0e10', border: `1px solid ${value === t.id ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '999px' }" class="wx-sub-nav-chips-1">
      <component :is="t.Icon" v-if="t.Icon" :size="16" :color="value === t.id ? '#fff' : '#0e0e10'" :bg="value === t.id ? '#0e0e10' : '#fff'" />
      {{ t.label }}<CountBadge v-if="t.count != null" :n="t.count" :active="value === t.id" />
    </button>
  </div>
</template>

<script>
// Vue conversion of SubNavChips (workspace asset 22 leaf, pulled forward for
// phase 9) — shared sub-nav chip row: single source of truth for the
// Products / Orders / Settings tab pills. tabs: [{ id, label, Icon?, count? }]
import CountBadge from "./CountBadge.vue";

export default {
  name: "WxSubNavChips",
  components: { CountBadge },
  props: { tabs: {}, value: {}, onChange: Function, anchor: {} },
};
</script>
