<template>
  <div v-if="visible" class="wx-loading-overlay-1">
    <div class="wx-league-settings-9">
      <div class="wx-loading-overlay-2">
        <span v-for="i in [0, 1, 2]" :key="i" :style="{ animation: `bounce 1.1s ease-in-out ${i * 0.15}s infinite` }" class="wx-loading-overlay-3" />
      </div>
      <div class="wx-loading-overlay-4">Creating your store…</div>
      <component :is="'style'">
        @keyframes bounce {
          0%, 100% { transform: scaleY(.4); opacity: .5 }
          50% { transform: scaleY(1); opacity: 1 }
        }
      </component>
    </div>
  </div>
</template>

<script>
// Vue conversion of LoadingOverlay (workspace asset 16). The bounce keyframes
// are injected only while the overlay is visible, like the original inline
// <style>.
export default {
  name: "WxLoadingOverlay",
  props: { visible: Boolean },
};
</script>
