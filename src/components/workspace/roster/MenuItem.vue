<template>
  <button @click="onClick" :style="{ color: danger ? '#b81d14' : '#0e0e10' }" class="wx-menu-item-1">
    <slot name="icon" /><slot />
  </button>
</template>

<script>
// Vue conversion of MenuItem (workspace asset 19) — row inside the roster
// action menus. The React `icon` element prop becomes the "icon" slot.
export default {
  name: "WxMenuItem",
  props: { onClick: Function, danger: { type: Boolean, default: false } },
};
</script>
