<template>
  <div class="wx-utility-bar-1">
    <nav class="wx-utility-bar-2">
      <template v-for="(l, i) in links" :key="l">
        <span v-if="i > 0" class="wx-utility-bar-3" />
        <a href="#" @click.prevent class="wx-utility-bar-4"
          @mouseenter="(e) => (e.currentTarget.style.color = '#0e0e10')"
          @mouseleave="(e) => (e.currentTarget.style.color = '#3a3a40')">
          {{ l }}
        </a>
      </template>
    </nav>
  </div>
</template>

<script>
// Vue conversion of the top utility strip (workspace asset 3).
export default {
  name: "WxUtilityBar",
  data() {
    return { links: ["Cobrowse", "Catalog", "Contact"] };
  },
};
</script>
