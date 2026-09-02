<template>
  <div :style="{ gridTemplateColumns: `repeat(${actions.length}, 1fr)` }" class="wx-drawer-actions-1">
    <button v-for="label in actions" :key="label" class="wx-drawer-actions-2"
      @mouseenter="$event.currentTarget.style.background = '#0e0e10'; $event.currentTarget.style.color = '#fff'; $event.currentTarget.style.borderColor = '#0e0e10';"
      @mouseleave="$event.currentTarget.style.background = '#fff'; $event.currentTarget.style.color = '#0e0e10'; $event.currentTarget.style.borderColor = '#d4d4d8';">
      {{ label }}
    </button>
  </div>
</template>

<script>
// Vue conversion of DrawerActions (workspace asset 22).
export default {
  name: "WxDrawerActions",
  props: { order: {} },
  computed: {
    actions() { return ["Contact Support"]; },
  },
};
</script>
