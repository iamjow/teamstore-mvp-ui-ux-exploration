<template>
  <div ref="root" class="wx-member-menu-1">
    <button @click="open = !open" class="wx-member-menu-2"
      @mouseenter="(e) => e.currentTarget.style.background = '#f1f1f3'"
      @mouseleave="(e) => e.currentTarget.style.background = 'transparent'">
      <span class="wx-member-menu-3">
        <span v-for="i in [0, 1, 2]" :key="i" class="wx-member-menu-4" />
      </span>
    </button>
    <div v-if="open" class="wx-member-menu-5">
      <div class="wx-member-menu-6">SET ROLE</div>
      <div v-for="r in ['Admin', 'Manager', 'Viewer']" :key="r" @click="onRole(r); open = false" class="wx-member-menu-7"
        @mouseenter="(e) => e.currentTarget.style.background = '#fafafb'"
        @mouseleave="(e) => e.currentTarget.style.background = 'transparent'">
        {{ r }}
        <IconCheck v-if="member.role === r" :size="14" :style="{ color: LS_GREEN, strokeWidth: 3 }" />
      </div>
      <template v-if="member.role !== 'Owner'">
        <div class="wx-member-menu-8" />
        <div @click="onRemove(); open = false" class="wx-member-menu-9"
          @mouseenter="(e) => e.currentTarget.style.background = '#fdf2f1'"
          @mouseleave="(e) => e.currentTarget.style.background = 'transparent'">
          <IconTrash :size="14" /> Remove
        </div>
      </template>
    </div>
  </div>
</template>

<script>
// Vue conversion of MemberMenu (workspace asset 10) — member row action menu
// with a document-level outside-click closer.
import { IconCheck, IconTrash } from "../icons.js";

export default {
  name: "WxMemberMenu",
  components: { IconCheck, IconTrash },
  props: { member: Object, onRole: Function, onRemove: Function },
  data() {
    return { open: false, LS_GREEN: "#1f9d55" };
  },
  mounted() {
    this._outside = (e) => { if (this.$refs.root && !this.$refs.root.contains(e.target)) this.open = false; };
    document.addEventListener("mousedown", this._outside);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._outside);
  },
};
</script>
