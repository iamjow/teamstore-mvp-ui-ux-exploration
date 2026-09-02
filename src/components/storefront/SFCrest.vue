<template>
  <div :style="{ width: size + 'px', height: size + 'px', background: color }" class="sfx-crest-1">
    <span class="sf-display sfx-crest-2" :style="{ color: ink, fontSize: size * 0.5 + 'px', fontWeight: 900 }">{{ mono }}</span>
  </div>
</template>

<script>
// Vue conversion of SFCrest (storefront asset 3) — team crest monogram.
import { SF } from "./sf-shared.js";

export default {
  name: "SFCrest",
  props: { size: { default: 34 }, mono: { default: "G" }, color: { default: SF.navy }, ink: { default: "#fff" } },
};
</script>
