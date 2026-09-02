<template>
  <div ref="root" class="wx-roster-group-card-6">
    <button
      @click="handleClick"
      :title="isPublished ? 'Product options' : 'Edit product'"
      class="wx-upload-roster-modal-2"
      @mouseenter="$event.currentTarget.style.background = '#fafafb'"
      @mouseleave="$event.currentTarget.style.background = 'transparent'">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="5" cy="12" r="1.6" />
        <circle cx="12" cy="12" r="1.6" />
        <circle cx="19" cy="12" r="1.6" />
      </svg>
    </button>
    <div v-if="isPublished && open" class="wx-kebab-menu-1">
      <button
        @click="open = false; onEdit && onEdit();"
        :style="{ color: '#0e0e10' }" class="wx-menu-item-2"
        @mouseenter="$event.currentTarget.style.background = '#fafafb'"
        @mouseleave="$event.currentTarget.style.background = 'transparent'">
        <span :style="{ color: '#6b6b72' }" class="wx-menu-item-3"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" /></svg></span>
        Update Product
      </button>
      <button
        @click="open = false; onSendForApproval && onSendForApproval();"
        :style="{ color: '#0e0e10' }" class="wx-menu-item-2"
        @mouseenter="$event.currentTarget.style.background = '#fafafb'"
        @mouseleave="$event.currentTarget.style.background = 'transparent'">
        <span :style="{ color: '#6b6b72' }" class="wx-menu-item-3"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3h7v7" /><path d="M10 14L21 3" /><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" /></svg></span>
        Send for Approval
      </button>
      <div class="wx-kebab-menu-2" />
      <button
        @click="open = false; onUnpublish && onUnpublish();"
        :style="{ color: '#e1251b' }" class="wx-menu-item-2"
        @mouseenter="$event.currentTarget.style.background = '#fafafb'"
        @mouseleave="$event.currentTarget.style.background = 'transparent'">
        <span :style="{ color: '#e1251b' }" class="wx-menu-item-3"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg></span>
        Unpublish
      </button>
      <component :is="'style'">{{ kebabCss }}</component>
    </div>
  </div>
</template>

<script>
// Vue conversion of KebabMenu (workspace asset 20) — kebab (3-dot) menu on
// each product card. For drafts: clicking opens the slide-out drawer
// directly. For published: clicking reveals a small dropdown. The inline
// menuItem render helper is expanded per call site; the keyframes <style>
// stays runtime-injected (mounted-only) per convention.
export default {
  name: "WxKebabMenu",
  props: { status: {}, onEdit: {}, onUnpublish: {}, onSendForApproval: {} },
  data() {
    return { open: false, kebabCss: "@keyframes kebabIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}" };
  },
  computed: {
    isPublished() { return this.status === "published"; },
  },
  mounted() {
    this._h = (e) => { if (this.$refs.root && !this.$refs.root.contains(e.target)) this.open = false; };
    document.addEventListener("mousedown", this._h);
  },
  beforeUnmount() {
    document.removeEventListener("mousedown", this._h);
  },
  methods: {
    handleClick(e) {
      e.stopPropagation();
      if (this.isPublished) {
        this.open = !this.open;
      } else {
        this.onEdit && this.onEdit();
      }
    },
  },
};
</script>
