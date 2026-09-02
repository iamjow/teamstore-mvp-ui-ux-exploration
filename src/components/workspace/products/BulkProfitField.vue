<template>
  <div class="wx-bulk-profit-field-1">
    <span class="wx-bulk-profit-field-2">$</span>
    <input
      type="text"
      inputmode="decimal"
      :value="display"
      @input="onInput"
      @focus="focused = true"
      @blur="focused = false"
      :placeholder="placeholder"
      class="wx-bulk-profit-field-3" />
  </div>
</template>

<script>
// Vue conversion of BulkProfitField (workspace asset 21). While editing, show
// the raw numeric value for easy typing; once focus is lost, show the
// formatted value. The stored `value` stays comma-free so the downstream
// parseFloat() pricing math keeps working.

// Formats a clean numeric string into a thousands-separated, 2-decimal display
// value (e.g. "10005" -> "10,005.00"). Returns "" for empty/invalid input.
export function formatMoneyDisplay(raw) {
  if (raw === "" || raw == null) return "";
  const n = parseFloat(raw);
  if (isNaN(n)) return "";
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default {
  name: "WxBulkProfitField",
  props: { placeholder: {}, value: {}, onChange: Function },
  data() {
    return { focused: false };
  },
  computed: {
    display() { return this.focused ? this.value : formatMoneyDisplay(this.value); },
  },
  methods: {
    onInput(e) {
      // Numeric enforcement: digits + a single decimal point, max 2 dp.
      let v = e.target.value.replace(/[^0-9.]/g, "");
      const parts = v.split(".");
      if (parts.length > 2) v = parts[0] + "." + parts.slice(1).join("");
      const [int, dec] = v.split(".");
      if (dec !== undefined) v = int + "." + dec.slice(0, 2);
      this.onChange(v);
    },
  },
};
</script>
