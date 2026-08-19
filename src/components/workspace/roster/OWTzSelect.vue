<template>
  <!-- controlled select: React SSR marks the matching option `selected` and
       emits no value attribute — mirror that shape -->
  <select @change="onChange($event.target.value)" :style="{ fontFamily: 'inherit', fontSize: compact ? '10.5px' : '12.5px', fontWeight: 700, padding: compact ? '3px 4px' : '8px 8px' }" class="wx-owtz-select-1">
    <option v-for="t in OW_TZS" :key="t.value" :value="t.value" :selected="t.value === value">{{ compact ? OW_TZ_SHORT[t.value] : t.label }}</option>
  </select>
</template>

<script>
// Vue conversion of OWTzSelect (workspace asset 19).
import { OW_TZS, OW_TZ_SHORT } from "./ow-shared.js";

export default {
  name: "WxOWTzSelect",
  props: { value: {}, onChange: Function, compact: {} },
  data() {
    return { OW_TZS, OW_TZ_SHORT };
  },
};
</script>
