<template>
  <div class="wx-gender-tabs-1">
    <button type="button" @click="onChange('men')" :style="tabStyle('men')" class="wx-tab-1">Men</button>
    <div class="wx-gender-tabs-2"></div>
    <button type="button" @click="onChange('women')" :style="tabStyle('women')" class="wx-tab-1">Women</button>
  </div>
</template>

<script>
// Vue conversion of GenderTabs (workspace asset 23) — the inline Tab helper
// is expanded into the two buttons above.
export default {
  name: "WxGenderTabs",
  props: { gender: {}, onChange: Function },
  methods: {
    tabStyle(value) {
      const active = this.gender === value;
      return { background: active ? "#ececef" : "#fff", color: active ? "#0e0e10" : "#6b6b72", fontSize: "14px", fontWeight: active ? 700 : 500 };
    },
  },
};
</script>
