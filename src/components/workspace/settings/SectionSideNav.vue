<template>
  <nav :style="{ width: width + 'px' }" class="wx-section-side-nav-1">
    <button v-for="it in items" :key="it.id" type="button" @click="onChange(it.id)" :style="{ background: it.id === value ? '#f1f1f3' : 'transparent', border: '0', borderLeft: '3px solid ' + (it.id === value ? '#e1251b' : 'transparent'), borderRadius: '0 8px 8px 0' }" class="wx-section-side-nav-2"
      @mouseenter="if (it.id !== value) $event.currentTarget.style.background = '#f7f7f8';"
      @mouseleave="if (it.id !== value) $event.currentTarget.style.background = 'transparent';">
      <span class="wx-color-picker-popup-5">
        <span :style="{ fontSize: '13.5px', fontWeight: it.id === value ? 800 : 600, color: it.id === value ? '#0e0e10' : '#3f3f46' }">{{ it.label }}</span>
        <span v-if="it.count > 0" :style="{ background: it.id === value ? '#0e0e10' : '#e4e4e7', color: it.id === value ? '#fff' : '#52525b' }" class="wx-section-side-nav-3">{{ it.count }}</span>
      </span>
      <span v-if="it.desc" class="wx-frequently-visited-shelf-5">{{ it.desc }}</span>
    </button>
  </nav>
</template>

<script>
// Vue conversion of SectionSideNav (workspace asset 28, pulled forward for
// phase 10) — generic sectioned side-nav used anywhere a tab needs
// sub-navigation with a label + short description (store Settings, Workspace
// Settings, Orders). items: [{ id, label, desc?, count? }]
export default {
  name: "WxSectionSideNav",
  props: { items: {}, value: {}, onChange: Function, width: { default: 232 } },
};
</script>
