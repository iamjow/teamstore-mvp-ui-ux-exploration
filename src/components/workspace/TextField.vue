<template>
  <div class="wx-text-field-1">
    <div :style="{ border: `1px solid ${error ? '#b81d14' : focus ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '4px', background: readOnly ? '#fafafb' : '#fff' }" class="wx-text-field-2">
      <div v-if="hasPrefix" class="wx-text-field-3"><slot name="prefix">{{ prefix }}</slot></div>
      <label :for="id" :style="{ left: hasPrefix ? '56px' : '12px', top: float ? '-7px' : '14px', fontSize: float ? '11px' : '13px', color: error ? '#b81d14' : focus ? '#0e0e10' : '#6b6b72', padding: float ? '0 4px' : 0, fontWeight: float ? 500 : 400 }" class="wx-text-field-4">{{ label }}</label>
      <input
        :id="id"
        ref="input"
        :type="type"
        :name="name"
        :value="value || ''"
        :placeholder="focus ? placeholder : ''"
        :readonly="readOnly"
        @input="onChange && onChange($event.target.value)"
        @focus="focus = true"
        @blur="handleBlur"
        :style="{ padding: hasPrefix ? '14px 12px 14px 56px' : hasSuffix ? '14px 40px 14px 12px' : '14px 12px' }" class="wx-text-field-5"
      >
      <div v-if="hasSuffix" class="wx-text-field-6"><slot name="suffix">{{ suffix }}</slot></div>
    </div>
    <div v-if="error" class="wx-text-field-7">{{ error }}</div>
  </div>
</template>

<script>
// Vue conversion of the floating-label TextField primitive (workspace asset 2).
// onChange keeps the original call contract: it receives the input VALUE, not
// the event. Caller-supplied style falls through onto the root div.
let uid = 0;

export default {
  name: "WxTextField",
  props: {
    label: {}, value: {}, onChange: Function, error: {}, prefix: {}, suffix: {},
    type: { type: String, default: "text" },
    placeholder: {}, autoFocus: Boolean, name: {}, onBlur: Function,
    readOnly: { type: Boolean, default: false },
  },
  data() {
    return { id: "wx-tf-" + ++uid, focus: false };
  },
  computed: {
    // prefix/suffix accept either the original prop (strings) or a named slot
    // (for the React-element cases, per the element-prop → slot convention).
    hasPrefix() {
      return !!(this.prefix || this.$slots.prefix);
    },
    hasSuffix() {
      return !!(this.suffix || this.$slots.suffix);
    },
    filled() {
      return this.value != null && String(this.value).length > 0;
    },
    float() {
      return this.focus || this.filled || this.placeholder;
    },
  },
  mounted() {
    if (this.autoFocus) this.$refs.input.focus();
  },
  methods: {
    handleBlur(e) {
      this.focus = false;
      this.onBlur && this.onBlur(e);
    },
  },
};
</script>
