<template>
  <div class="wx-share-link-row-1">
    <span class="wx-share-link-row-2">{{ url }}</span>
    <button @click="copy" :style="{ background: copied ? '#e7f5ed' : '#fff', border: `1px solid ${copied ? '#1f9d55' : '#d4d4d8'}`, color: copied ? '#1f7a44' : '#0e0e10', borderRadius: '6px' }" class="wx-share-link-row-3">{{ copied ? "Copied" : "Copy Share Link" }}</button>
  </div>
</template>

<script>
// Vue conversion of ShareLinkRow (workspace asset 17) — rep-distributed share
// link. Like the original, the 1600ms "Copied" reset timer has no cleanup.
export default {
  name: "WxShareLinkRow",
  props: { slug: {} },
  data() {
    return { copied: false };
  },
  computed: {
    url() {
      return `prolookstores.com/${this.slug || "your-store"}`;
    },
  },
  methods: {
    copy() {
      try { navigator.clipboard?.writeText("https://" + this.url); } catch (e) {}
      this.copied = true;
      setTimeout(() => { this.copied = false; }, 1600);
    },
  },
};
</script>
