<template>
  <div class="wx-general-info-21" @mouseenter="$event.currentTarget.style.boxShadow = '0 4px 14px rgba(20,20,30,.08)'; $event.currentTarget.style.borderColor = '#c9c9cf';" @mouseleave="$event.currentTarget.style.boxShadow = 'none'; $event.currentTarget.style.borderColor = '#e4e4e7';">
    <div :style="{ marginBottom: desc ? '4px' : '16px' }" class="wx-stat-card-2">
      <h2 class="wx-general-info-22">{{ title }}</h2>
      <button v-if="onEdit" @click="onEdit" class="wx-general-info-23" title="Edit"
        @mouseenter="$event.currentTarget.style.color = '#0e0e10'; $event.currentTarget.style.background = '#f1f1f3';"
        @mouseleave="$event.currentTarget.style.color = '#6b6b72'; $event.currentTarget.style.background = 'transparent';">
        <IconEdit :size="16" />
      </button>
    </div>
    <p v-if="desc" class="wx-detail-card-1">{{ desc }}</p>
    <slot />
  </div>
</template>

<script>
// Vue conversion of DetailCard (workspace asset 19) — hover-lift settings
// card with optional edit action.
import { IconEdit } from "../icons.js";

export default {
  name: "WxDetailCard",
  components: { IconEdit },
  props: { title: {}, desc: {}, onEdit: {} },
};
</script>
