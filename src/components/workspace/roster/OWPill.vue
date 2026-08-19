<template>
  <span :style="{ background: st.bg, color: st.color, border: (st.dashed ? '1px dashed ' : '1px solid ') + st.ring, borderRadius: '999px' }" class="wx-owpill-1">
    <span class="wx-owpill-2" />{{ st.label }}
  </span>
</template>

<script>
// Vue conversion of OWPill (workspace asset 19) — window status pill.
export default {
  name: "WxOWPill",
  props: { st: {} },
};
</script>
