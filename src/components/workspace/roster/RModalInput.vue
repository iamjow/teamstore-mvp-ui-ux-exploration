<template>
  <input ref="input" :value="value"
    @input="onChange($event.target.value)"
    @focus="focus = true" @blur="focus = false"
    @keydown="(e) => { if (e.key === 'Enter' && onEnter) onEnter(); }"
    :placeholder="placeholder"
    :style="{ border: `1px solid ${focus ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '8px' }" class="wx-rmodal-input-1" />
</template>

<script>
// Vue conversion of RModalInput (workspace asset 19) — focus-ring text input
// for the roster modals.
export default {
  name: "WxRModalInput",
  props: { value: {}, onChange: Function, placeholder: {}, autoFocus: { type: Boolean, default: false }, onEnter: {} },
  data() {
    return { focus: false };
  },
  mounted() {
    if (this.autoFocus) this.$refs.input.focus();
  },
};
</script>
