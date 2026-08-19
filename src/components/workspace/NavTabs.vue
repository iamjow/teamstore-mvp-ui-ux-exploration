<template>
  <nav class="wx-nav-tabs-1">
    <a v-for="t in tabs" :key="t.id" href="#"
      @click.prevent="onChange && onChange(t.id)"
      :style="{ color: active === t.id ? '#e1251b' : '#3f3f46', borderBottom: '3px solid ' + (active === t.id ? '#e1251b' : 'transparent') }" class="wx-nav-tabs-2"
      @mouseenter="(e) => { if (active !== t.id) e.currentTarget.style.color = '#0e0e10'; }"
      @mouseleave="(e) => { if (active !== t.id) e.currentTarget.style.color = '#3f3f46'; }">
      <span>{{ t.label }}</span>
    </a>
  </nav>
</template>

<script>
// Vue conversion of NavTabs (workspace asset 3) — left-aligned section nav,
// matching the Team Manager Portal treatment: the active label reads red and
// its 3px rule sits flush with the header's bottom border (no floating pill).
export default {
  name: "WxNavTabs",
  props: { tabs: Array, active: {}, onChange: Function },
};
</script>
