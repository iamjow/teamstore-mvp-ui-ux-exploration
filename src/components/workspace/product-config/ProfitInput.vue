<template>
  <div class="wx-color-picker-popup-5">
    <div class="wx-profit-input-1">
      <span class="wx-profit-input-2">$</span>
      <input
        type="text"
        :value="value"
        @input="onValue($event.target.value)"
        class="wx-profit-input-3">
    </div>
  </div>
</template>

<script>
// Vue conversion of ProfitInput (workspace asset 20; converted early for the
// wizard's ConfirmSizesModal). The unit/onUnit props are carried over from
// the original signature; the original render doesn't use them either.
export default {
  name: "WxProfitInput",
  props: { unit: {}, value: {}, onUnit: Function, onValue: Function },
};
</script>
