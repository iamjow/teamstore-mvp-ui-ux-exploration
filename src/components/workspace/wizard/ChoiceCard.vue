<template>
  <button
    type="button"
    @click="onSelect"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
    :style="{ minHeight: typeof minHeight === 'number' ? (minHeight === 0 ? 0 : minHeight + 'px') : minHeight, background: active ? '#fdf2f1' : '#fff', border: `1.5px solid ${active ? accent : hover ? '#c7c7cd' : '#e5e5e9'}`, borderRadius: '10px', boxShadow: active ? `0 0 0 3px ${hexA(accent, 0.12)}` : 'none' }" class="wx-choice-card-1">
    <div class="wx-choice-card-2">
      <span v-if="$slots.icon" :style="{ background: active ? accent : '#f1f1f3', color: active ? '#fff' : '#0e0e10' }" class="wx-choice-card-3"><slot name="icon" /></span>
      <span :style="{ borderRadius: '50%', border: `1.5px solid ${active ? accent : '#cfcfd5'}`, background: active ? accent : '#fff' }" class="wx-choice-card-4">
        <IconCheck v-if="active" :size="13" :style="{ color: '#fff', strokeWidth: 3.4 }" />
      </span>
    </div>
    <div class="wx-choice-card-5">
      <span class="wx-choice-card-6">{{ title }}</span>
      <span v-if="badge" class="wx-choice-card-7">{{ badge }}</span>
    </div>
    <span class="wx-choice-card-8">{{ desc }}</span>
  </button>
</template>

<script>
// Vue conversion of ChoiceCard (workspace asset 15) — radio-style selectable
// card. The `icon` React-element prop is the "icon" slot.
import { hexA } from "./wizard-shared.js";
import { IconCheck } from "../icons.js";

export default {
  name: "WxChoiceCard",
  components: { IconCheck },
  props: { active: Boolean, onSelect: Function, title: {}, desc: {}, badge: {}, accent: { default: "#e1251b" }, minHeight: { default: 0 } },
  data() {
    return { hover: false };
  },
  methods: { hexA },
};
</script>
