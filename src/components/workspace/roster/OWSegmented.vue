<template>
  <div :style="{ gridTemplateColumns: 'repeat(' + options.length + ', 1fr)' }" class="wx-owsegmented-1">
    <button v-for="o in options" :key="o.value" @click="onChange(o.value)"
      :style="{ textAlign: dense ? 'center' : 'left', background: o.value === value ? '#fff' : 'transparent', border: o.value === value ? '1px solid #d4d4d8' : '1px solid transparent', borderRadius: '6px', padding: dense ? '7px 10px' : '12px 14px', boxShadow: o.value === value ? '0 1px 2px rgba(20,20,30,.06)' : 'none' }" class="wx-owsegmented-2">
      <span :style="{ fontSize: dense ? '11.5px' : '13px', fontWeight: o.value === value ? 800 : 700, color: o.value === value ? '#0e0e10' : '#6b6b72' }" class="wx-display-2">{{ o.label }}</span>
      <span v-if="o.desc" class="wx-owsegmented-3">{{ o.desc }}</span>
    </button>
  </div>
</template>

<script>
// Vue conversion of OWSegmented (workspace asset 19) — segmented control:
// operational mode + row-editor style.
export default {
  name: "WxOWSegmented",
  props: { value: {}, options: {}, onChange: Function, dense: {} },
};
</script>
