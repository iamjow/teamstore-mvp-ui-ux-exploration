<template>
  <div class="wx-color-picker-popup-1">
    <div class="wx-color-picker-popup-2">PRESETS</div>
    <div class="wx-color-picker-popup-3">
      <button v-for="c in COLOR_PRESETS" :key="c"
        @click="onChange(c); onClose()"
        :style="{ borderRadius: '4px', border: c === '#ffffff' ? '1px solid #d4d4d8' : '1px solid transparent', background: c, outline: hex === c ? '2px solid #0e0e10' : 'none', outlineOffset: '1px' }" class="wx-color-picker-popup-4" />
    </div>
    <div class="wx-color-picker-popup-5">
      <input
        type="color"
        :value="hex"
        @input="hex = $event.target.value"
        class="wx-color-picker-popup-6">

      <input
        type="text"
        :value="hex.toUpperCase()"
        @input="hex = $event.target.value"
        class="wx-color-picker-popup-7">

      <Button size="sm" variant="primary" @click="onChange(hex); onClose()">ADD</Button>
    </div>
  </div>
</template>

<script>
// Vue conversion of ColorPickerPopup (workspace asset 14).
import { COLOR_PRESETS } from "./form-shared.js";
import Button from "../Button.vue";

export default {
  name: "WxColorPickerPopup",
  components: { Button },
  props: { value: {}, onChange: Function, onClose: Function },
  data() {
    return { hex: this.value || "#000000", COLOR_PRESETS };
  },
};
</script>
