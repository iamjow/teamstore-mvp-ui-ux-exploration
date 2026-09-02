<template>
  <svg viewBox="0 0 120 140" width="100%" height="100%">
    <path d="M30 18 L46 12 L54 22 L66 22 L74 12 L90 18 L96 36 L84 42 L82 122 L38 122 L36 42 L24 36 Z" :fill="primary" stroke="#0e0e10" stroke-width="0.6" />
    <path d="M30 18 L24 36 L36 42 L40 38 L30 18 Z" :fill="secondary" />
    <path d="M90 18 L96 36 L84 42 L80 38 L90 18 Z" :fill="secondary" />
    <path d="M46 12 L54 22 L66 22 L74 12 L72 18 L66 28 L54 28 L48 18 Z" :fill="secondary" />
    <text x="60" y="78" text-anchor="middle" font-size="32" font-weight="800" :fill="textColor || '#fff'" font-family="Inter, sans-serif">{{ number }}</text>
  </svg>
</template>

<script>
// Vue conversion of JerseyBack (workspace asset 25). `accent` is declared but
// unused in the original — kept declared.
export default {
  name: "WxJerseyBack",
  props: { primary: {}, secondary: {}, accent: {}, number: { default: "15" }, textColor: {} },
};
</script>
