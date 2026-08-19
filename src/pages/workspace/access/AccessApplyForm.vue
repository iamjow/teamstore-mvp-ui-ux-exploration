<template>
  <div :style="{ color: INK }" class="wx-access-apply-form-1">
    <div class="wx-access-apply-form-2">
      <!-- header -->
      <div class="wx-access-apply-form-3">
        <BrandMark variant="black" :height="26" />
        <span class="wx-access-apply-form-4" />
        <span class="wx-access-apply-form-5">Business Verification</span>
      </div>

      <h1 class="wx-access-apply-form-6">Apply for Team Stores Access</h1>
      <p class="wx-access-apply-form-7">
        Provide your business-entity details. We verify your business instantly through
        <strong :style="{ color: INK }" class="wx-access-apply-form-8"> Stripe</strong> &mdash; there&apos;s no waiting period.
        Once it&apos;s confirmed you go straight into your dashboard.
      </p>

      <!-- card -->
      <div class="wx-access-apply-form-9">
        <div class="wx-section-label-1">Business Identity</div>
        <div class="wx-access-apply-form-10">
          <input :value="vals.legalName" @input="setVal('legalName', $event)" placeholder="Legal business name"
            :style="fieldStyle('legalName')" @focus="fieldFocus('legalName', $event)" @blur="fieldBlur('legalName', $event)">
          <div class="wx-access-apply-form-11">
            <input :value="vals.dba" @input="setVal('dba', $event)" placeholder="DBA / trade name (optional)"
              :style="fieldStyle('dba')" @focus="fieldFocus('dba', $event)" @blur="fieldBlur('dba', $event)">
            <input :value="vals.entityType" @input="setVal('entityType', $event)" placeholder="Entity type (LLC, S-Corp…)"
              :style="fieldStyle('entityType')" @focus="fieldFocus('entityType', $event)" @blur="fieldBlur('entityType', $event)">
          </div>
          <input :value="vals.address" @input="setVal('address', $event)" placeholder="Registered business address"
            :style="fieldStyle('address')" @focus="fieldFocus('address', $event)" @blur="fieldBlur('address', $event)">
        </div>

        <div class="wx-access-apply-form-12" />

        <div class="wx-section-label-1">Tax &amp; Banking</div>
        <div class="wx-access-apply-form-10">
          <div class="wx-access-apply-form-11">
            <input :value="vals.ein" @input="setVal('ein', $event)" placeholder="EIN (XX-XXXXXXX)"
              :style="fieldStyle('ein', { mono: true })" @focus="fieldFocus('ein', $event)" @blur="fieldBlur('ein', $event)">
            <input :value="vals.routing" @input="setVal('routing', $event)" placeholder="Bank routing number"
              :style="fieldStyle('routing', { mono: true })" @focus="fieldFocus('routing', $event)" @blur="fieldBlur('routing', $event)">
          </div>
          <input :value="vals.account" @input="setVal('account', $event)" placeholder="Bank account number"
            :style="fieldStyle('account', { mono: true })" @focus="fieldFocus('account', $event)" @blur="fieldBlur('account', $event)">
        </div>

        <div class="wx-access-apply-form-13">
          <IconLock :size="16" :style="{ color: '#1f9d55', flexShrink: 0 }" />
          <span class="wx-access-apply-form-14">
            Banking &amp; EIN details are encrypted and used only for payout verification.
          </span>
        </div>

        <div class="wx-access-apply-form-15">
          <button @click="onCancel" :style="{ color: INK }" class="wx-access-apply-form-16"
            @mouseenter="(e) => { e.currentTarget.style.background = '#f7f7f8'; e.currentTarget.style.borderColor = '#b8b8be'; }"
            @mouseleave="(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#d4d4d8'; }">
            Cancel
          </button>
          <button @click="submit" :style="{ background: INK }" class="wx-access-apply-form-17"
            @mouseenter="(e) => { e.currentTarget.style.background = '#000'; }"
            @mouseleave="(e) => { e.currentTarget.style.background = INK; }">
            Submit &amp; Verify
            <IconArrowRight :size="16" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of AccessApplyForm (workspace asset 8) — business-entity
// application (no-access flow). Standalone full-viewport page: collects
// business identity + tax/banking, validates required fields, then routes to
// verification. The original's `field()` render helper is expanded into the
// explicit inputs above, sharing the style/focus/blur methods.
import { BrandMark, IconLock, IconArrowRight } from "../../../components/workspace/icons.js";

const RED = "#e1251b";
const INK = "#0e0e10";
const REQUIRED = ["legalName", "entityType", "address", "ein", "routing", "account"];

export default {
  name: "WxAccessApplyForm",
  components: { BrandMark, IconLock, IconArrowRight },
  props: { onSubmit: Function, onCancel: Function },
  data() {
    return {
      INK,
      vals: { legalName: "", dba: "", entityType: "", address: "", ein: "", routing: "", account: "" },
      errors: {},
    };
  },
  methods: {
    setVal(k, e) {
      this.vals = { ...this.vals, [k]: e.target.value };
    },
    submit() {
      const errs = {};
      REQUIRED.forEach((k) => { if (!this.vals[k].trim()) errs[k] = true; });
      this.errors = errs;
      if (Object.keys(errs).length === 0) this.onSubmit(this.vals);
    },
    fieldStyle(key, opts = {}) {
      const invalid = this.errors[key];
      return {
        width: "100%", padding: "12px 16px", fontSize: "14px", color: INK,
        background: "#fff", border: "1px solid #d9d9de", borderRadius: "6px",
        outline: "none", transition: "border-color .14s ease, box-shadow .14s ease",
        ...(opts.mono ? { fontFamily: '"JetBrains Mono", monospace', letterSpacing: ".02em" } : null),
        borderColor: invalid ? RED : "#d9d9de",
        boxShadow: invalid ? "0 0 0 3px rgba(225,37,27,.12)" : "none",
      };
    },
    fieldFocus(key, e) {
      if (!this.errors[key]) { e.target.style.borderColor = RED; e.target.style.boxShadow = "0 0 0 3px rgba(225,37,27,.12)"; }
    },
    fieldBlur(key, e) {
      if (!this.errors[key]) { e.target.style.borderColor = "#d9d9de"; e.target.style.boxShadow = "none"; }
    },
  },
};
</script>
