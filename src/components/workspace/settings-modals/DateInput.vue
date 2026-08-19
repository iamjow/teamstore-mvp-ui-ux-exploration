<template>
  <input
    type="date"
    :value="value || ''"
    @input="onChange($event.target.value)"
    @focus="focus = true"
    @blur="focus = false"
    :style="{ border: `1px solid ${focus ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '4px' }" class="wx-date-input-1">
</template>

<script>
// Vue conversion of DateInput (workspace asset 18) — native date input styled
// to match the field set.
export default {
  name: "WxDateInput",
  props: { value: {}, onChange: Function },
  data() {
    return { focus: false };
  },
};
</script>
