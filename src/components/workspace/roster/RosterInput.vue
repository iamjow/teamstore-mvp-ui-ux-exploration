<template>
  <input
    ref="input"
    :type="type"
    :value="value"
    :placeholder="placeholder"
    :inputmode="inputMode"
    :maxlength="maxLength"
    :aria-invalid="invalid ? 'true' : undefined"
    @input="onChange($event.target.value)"
    @focus="focus = true"
    @blur="focus = false"
    :style="{ background: invalid ? '#fdf2f1' : '#fff', border: `1px solid ${borderColor}`, borderRadius: '4px' }" class="wx-roster-input-1" />
</template>

<script>
// Vue conversion of RosterInput (workspace asset 19) — inline table input
// with focus ring + invalid state.
export default {
  name: "WxRosterInput",
  props: { value: {}, onChange: Function, placeholder: {}, type: { default: "text" }, autoFocus: {}, invalid: {}, inputMode: {}, maxLength: {} },
  data() {
    return { focus: false };
  },
  computed: {
    borderColor() { return this.invalid ? "#e1251b" : this.focus ? "#0e0e10" : "#d4d4d8"; },
  },
  mounted() {
    if (this.autoFocus) this.$refs.input.focus();
  },
};
</script>
