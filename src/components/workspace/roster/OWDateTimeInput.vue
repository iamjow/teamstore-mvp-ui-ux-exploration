<template>
  <input type="datetime-local" :value="value || ''" @input="onChange($event.target.value)"
    @focus="focus = true" @blur="focus = false"
    :style="{ color: value ? '#0e0e10' : '#9a9aa1', border: '1px solid ' + (invalid ? '#e1251b' : focus ? '#0e0e10' : '#e4e4e7'), borderRadius: '6px' }" class="wx-owdate-time-input-1" />
</template>

<script>
// Vue conversion of OWDateTimeInput (workspace asset 19) — bare datetime
// input, sized for a dense row.
export default {
  name: "WxOWDateTimeInput",
  props: { value: {}, onChange: Function, invalid: {} },
  data() {
    return { focus: false };
  },
};
</script>
