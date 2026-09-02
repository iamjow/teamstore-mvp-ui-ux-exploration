<template>
  <div :style="{ color: overdue ? '#e1251b' : ok ? '#1f7a3d' : '#0e0e10' }" class="wx-due-date-cell-1">
    {{ date }}
    <span v-if="overdue" title="Past due" class="wx-due-date-cell-2">!</span>
    <span v-if="ok" title="On schedule" class="wx-due-date-cell-3">
      <IconCheck :size="11" :style="{ strokeWidth: 3 }" />
    </span>
  </div>
</template>

<script>
// Vue conversion of DueDateCell (workspace asset 22).
import { IconCheck } from "../icons.js";

export default {
  name: "WxDueDateCell",
  components: { IconCheck },
  props: { date: {}, status: {} },
  computed: {
    // overdue if status is artwork-production AND we're past date — pretend
    overdue() { return this.status === "artwork-production"; },
    ok() { return this.status === "delivered" || this.status === "shipped"; },
  },
};
</script>
