<template>
  <div ref="root" class="wx-store-switcher-1">
    <button @click="open = !open" title="Organize columns" aria-label="Organize columns" :style="{ background: open ? '#f4f4f5' : 'transparent' }" class="wx-column-organizer-1">
      <IconColumns :size="17" />
    </button>
    <div v-if="open" class="wx-column-organizer-2">
      <div class="wx-column-organizer-3">Columns</div>
      <div class="wx-column-organizer-4">
        <button v-for="c in columns" :key="c.key" :disabled="c.alwaysOn" @click="onToggle(c.key)" :style="{ color: c.alwaysOn ? '#a1a1aa' : '#18181b', cursor: c.alwaysOn ? 'default' : 'pointer' }" class="wx-column-organizer-5"
          @mouseenter="if (!c.alwaysOn) $event.currentTarget.style.background = '#fafafa';"
          @mouseleave="$event.currentTarget.style.background = 'transparent';">
          <span :style="{ borderRadius: '4px', border: `1.5px solid ${!hidden[c.key] ? '#18181b' : '#c4c4cb'}`, background: !hidden[c.key] ? '#18181b' : '#fff' }" class="wx-column-organizer-6"><IconCheck v-if="!hidden[c.key]" :size="11" /></span>
          {{ c.label }}
        </button>
      </div>
      <div class="wx-column-organizer-7">
        <button @click="onRestore" class="wx-column-organizer-8"
          @mouseenter="$event.currentTarget.style.background = '#fafafa'"
          @mouseleave="$event.currentTarget.style.background = 'transparent'">
          Restore to Default
        </button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of ColumnOrganizer (workspace asset 22) — column show/hide
// popover.
import { IconColumns, IconCheck } from "../icons.js";

export default {
  name: "WxColumnOrganizer",
  components: { IconColumns, IconCheck },
  props: { columns: {}, hidden: {}, onToggle: Function, onRestore: Function },
  data() {
    return { open: false };
  },
  mounted() {
    this._onDoc = (e) => { if (this.open && this.$refs.root && !this.$refs.root.contains(e.target)) this.open = false; };
    document.addEventListener("mousedown", this._onDoc);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._onDoc);
  },
};
</script>
