<template>
  <svg viewBox="0 0 120 140" width="100%" height="100%">
    <ellipse cx="60" cy="18" rx="20" ry="10" fill="#fff" stroke="#0e0e10" stroke-width="0.6" />
    <path d="M40 22 L80 22 L92 130 L66 130 L60 90 L54 130 L28 130 Z" :fill="primary" stroke="#0e0e10" stroke-width="0.6" />
    <path d="M40 26 L40 50 L42 130 L28 130 Z" :fill="secondary" />
    <path d="M80 26 L80 50 L78 130 L92 130 Z" :fill="secondary" />
  </svg>
</template>

<script>
// Vue conversion of ShortsBack (workspace asset 25). `accent` is declared but
// unused in the original — kept declared.
export default {
  name: "WxShortsBack",
  props: { primary: {}, secondary: {}, accent: {} },
};
</script>
