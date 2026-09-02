<template>
  <div class="wx-segmented-control-1" :data-comment-anchor="anchor">
    <button v-for="t in tabs" :key="t.id" @click="onChange(t.id)" :style="{ boxSizing: 'border-box', background: value === t.id ? '#fff' : 'transparent', color: value === t.id ? '#0e0e10' : '#6b6b72', boxShadow: value === t.id ? '0 1px 3px rgba(20,20,30,.12), 0 0 0 1px #e4e4e7' : 'none' }" class="wx-segmented-control-2"
      @mouseenter="if (value !== t.id) $event.currentTarget.style.color = '#0e0e10';"
      @mouseleave="if (value !== t.id) $event.currentTarget.style.color = '#6b6b72';">
      {{ t.label }}
      <span v-if="t.count != null" :style="{ background: value === t.id ? '#f4f4f5' : '#e9e9ec', color: value === t.id ? '#52525b' : '#8e8e96' }" class="wx-segmented-control-3">{{ t.count }}</span>
    </button>
  </div>
</template>

<script>
// Vue conversion of SegmentedControl (workspace asset 22) — clean segmented
// control: gray track, raised white active segment.
export default {
  name: "WxSegmentedControl",
  props: { tabs: {}, value: {}, onChange: Function, anchor: {} },
};
</script>
