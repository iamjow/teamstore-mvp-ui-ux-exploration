<template>
  <div class="wx-template-workspace-6">
    <div v-for="f in FIELDS" :key="f.k" :style="{ gridColumn: f.span ? '1 / -1' : 'auto' }">
      <div :style="{ color: errors[f.k] ? '#b81d14' : '#6b6b72' }" class="wx-input-1">{{ f.label }}</div>
      <input :value="v[f.k] || ''" :placeholder="f.placeholder"
        :inputmode="f.tel ? 'tel' : undefined" :maxlength="f.tel ? 14 : undefined"
        @input="set(f.k, $event.target.value)"
        :style="{ border: `1px solid ${errors[f.k] ? '#e1251b' : '#d4d4d8'}`, borderRadius: '6px', fontSize: '13.5px', fontFamily: f.tel ? 'JetBrains Mono, monospace' : 'inherit' }" class="wx-input-2">
      <div v-if="errors[f.k]" class="wx-input-3">{{ errors[f.k] }}</div>
    </div>
  </div>
</template>

<script>
// Vue conversion of ManagerFieldsGrid (workspace asset 19) — shared manager
// entry fields (First/Last/Email/Phone/Address). The inline input() helper is
// expanded as a field-descriptor v-for.
import { formatPhone } from "./roster-org.js";

const FIELDS = [
  { k: "firstName", label: "First Name", placeholder: "First name" },
  { k: "lastName", label: "Last Name", placeholder: "Last name" },
  { k: "email", label: "Email", placeholder: "coach@example.com" },
  { k: "phone", label: "Phone", placeholder: "(000) 000-0000", tel: true },
  { k: "address", label: "Address", placeholder: "Street, City, State ZIP", span: true },
];

export default {
  name: "WxManagerFieldsGrid",
  props: { value: {}, onChange: Function, errors: { type: Object, default: () => ({}) } },
  data() {
    return { FIELDS };
  },
  computed: {
    v() {
      return this.value || {};
    },
  },
  methods: {
    set(k, val) {
      const next = { ...this.v, [k]: k === "phone" ? formatPhone(val) : val };
      if (k === "firstName" || k === "lastName") next.name = [next.firstName, next.lastName].filter(Boolean).join(" ").trim();
      this.onChange(next);
    },
  },
};
</script>
