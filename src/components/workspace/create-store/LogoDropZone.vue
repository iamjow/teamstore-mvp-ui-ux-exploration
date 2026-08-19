<template>
  <div
    @click="!logo && (libOpen = true)"
    @dragover="(e) => { e.preventDefault(); drag = true; }"
    @dragleave="drag = false"
    @drop="onDrop"
    :style="{ borderRadius: '4px', border: `1px ${logo ? 'solid' : 'dashed'} ${drag ? '#0e0e10' : logo ? '#d4d4d8' : '#9a9aa1'}`, background: drag ? '#fafafb' : logo ? '#fff' : '#fff' }" class="wx-logo-drop-zone-1">
    <template v-if="logo">
      <img v-if="logo.url" :src="logo.url" alt="" class="wx-logo-drop-zone-2">
      <div v-else :style="{ background: logo.color || '#0e0e10' }" class="wx-logo-drop-zone-3">{{ logo.mono || "?" }}</div>
      <button @click.stop="onChange(null)" title="Remove logo" class="wx-logo-drop-zone-4">
        <IconX :size="10" />
      </button>
    </template>
    <IconPlus v-else :size="18" :style="{ color: '#6b6b72' }" />
  </div>
  <MyLogosModal
    :open="libOpen"
    :on-close="() => (libOpen = false)"
    :on-select="(l) => { onChange(l); libOpen = false; }" />
</template>

<script>
// Vue conversion of LogoDropZone (workspace asset 14). Multi-root template
// mirrors the original React fragment (drop zone + modal as siblings).
import { IconX, IconPlus } from "../icons.js";
import MyLogosModal from "./MyLogosModal.vue";

export default {
  name: "WxLogoDropZone",
  components: { IconX, IconPlus, MyLogosModal },
  props: { logo: {}, onChange: Function },
  data() {
    return { drag: false, libOpen: false };
  },
  methods: {
    onDrop(e) {
      e.preventDefault();
      this.drag = false;
      const file = e.dataTransfer.files[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      this.onChange({ name: file.name, url });
    },
  },
};
</script>
