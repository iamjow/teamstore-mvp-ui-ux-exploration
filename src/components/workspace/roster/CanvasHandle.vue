<template>
  <span :title="title" @pointerdown="onPointerDown"
    :style="{ ...(side === 'bottom' ? { bottom: '-7px', left: '50%', transform: 'translateX(-50%)' } : { left: '-7px', top: '50%', transform: 'translateY(-50%)' }), width: '14px', height: '14px', borderRadius: '50%', boxSizing: 'border-box', background: active ? '#0e0e10' : '#fff', border: '2px solid #0e0e10', cursor: 'crosshair', zIndex: 5, touchAction: 'none' }"
    class="wx-tick-1" />
</template>

<script>
// Vue conversion of CanvasHandle (workspace asset 19) — drag-to-connect
// endpoint dot on canvas nodes.
export default {
  name: "WxCanvasHandle",
  props: { side: {}, active: {}, title: {}, onPointerDown: Function },
};
</script>
