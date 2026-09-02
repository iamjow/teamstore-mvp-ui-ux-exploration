<template>
  <div id="wizard-scroll" class="wx-create-form-1">
    <!-- Full-width header band — title, step badge, and the cross-viewport stepper -->
    <div class="wx-create-form-2">
      <div class="wx-create-form-3">
        <div>
          <div class="wx-create-form-4">
            Team Store Setup
          </div>
          <h1 class="wx-create-form-5">
            {{ templateMode ? "Finish Your Template Store" : "Create a Team Store" }}
          </h1>
        </div>
        <span :style="{ border: `1.5px solid ${accent}`, color: accent, borderRadius: '999px' }" class="wx-create-form-6">Step {{ step + 1 }} of {{ STEPS.length }}</span>
      </div>

      <WizardStepper :current="step" :max-reached="maxReached" :on-jump="goTo" :accent="accent" :steps="STEPS" :pre-done="data._fromVault ? ['products'] : []" />
    </div>

    <!-- Centered, shadowed workspace container -->
    <div class="wx-create-form-7">
      <div class="wx-create-form-8">
        <Step1Basics v-if="STEPS[step].key === 'basics'" :data="data" :set="set" :errors="errors" :accent="accent" />
        <Step3Products v-if="STEPS[step].key === 'products'" :data="data" :set="set" :errors="errors" :accent="accent" />
        <Step6Review v-if="STEPS[step].key === 'review'" :data="data" :accent="accent" :athletes="athletes" />
      </div>
    </div>

    <!-- Footer actions -->
    <div class="wx-create-form-9">
      <Button variant="ghost" @click="onCancel">CANCEL</Button>
      <div class="wx-feature-gate-7">
        <span v-if="!isLast && Object.keys(errors).length > 0" class="wx-create-form-10">
          <IconAlert :size="15" :style="{ strokeWidth: 2.2, flexShrink: 0 }" /> Please complete the required fields above
        </span>
        <Button v-if="step > 0" variant="secondary" @click="back">
          <IconChevronLeft :size="15" /> BACK
        </Button>
        <button v-if="isLast" @click="deploy" class="wx-create-form-11"
          @mouseenter="(e) => e.currentTarget.style.background = '#1f1f22'"
          @mouseleave="(e) => e.currentTarget.style.background = '#0e0e10'">
          <IconCheck :size="16" :style="{ strokeWidth: 3 }" /> SAVE AS DRAFT
        </button>
        <Button v-else variant="primary" @click="next">
          CONTINUE <IconChevronRight :size="15" />
        </Button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of CreateForm (workspace asset 14) — the wizard shell:
// step state machine, per-step validation, and the deploy mapping.
import { WIZARD_STEPS } from "../../components/workspace/wizard/wizard-shared.js";
import { buildWizardData, TEAMS_TO_CONNECT } from "../../components/workspace/create-store/form-shared.js";
import { IconAlert, IconChevronLeft, IconChevronRight, IconCheck } from "../../components/workspace/icons.js";
import Button from "../../components/workspace/Button.vue";
import WizardStepper from "../../components/workspace/wizard/WizardStepper.vue";
import Step1Basics from "../../components/workspace/wizard/Step1Basics.vue";
import Step3Products from "../../components/workspace/wizard/Step3Products.vue";
import Step6Review from "../../components/workspace/wizard/Step6Review.vue";

export default {
  name: "WxCreateForm",
  components: { IconAlert, IconChevronLeft, IconChevronRight, IconCheck, Button, WizardStepper, Step1Basics, Step3Products, Step6Review },
  props: {
    onCancel: Function, onSubmit: Function, presetData: {},
    accent: { default: "#e1251b" },
    athletes: { default: 30 },
    templateMode: { type: Boolean, default: false },
  },
  data() {
    return {
      data: buildWizardData(this.presetData),
      step: 0,
      // Vault launches (integrated fork) arrive with Step 2 already complete —
      // reachable + review-optional. Standard presets never carry _fromVault.
      maxReached: this.presetData && this.presetData._fromVault ? 1 : 0,
      errors: {},
    };
  },
  computed: {
    STEPS() {
      return this.templateMode ? WIZARD_STEPS.filter((s) => s.key !== "products") : WIZARD_STEPS;
    },
    isLast() {
      return this.step === this.STEPS.length - 1;
    },
  },
  methods: {
    set(patch) {
      this.data = { ...this.data, ...patch };
    },
    scrollTop() {
      const el = document.getElementById("wizard-scroll");
      if (el) el.scrollTo({ top: 0, behavior: "smooth" });
    },
    validateStep(s) {
      const e = {};
      if (s === 0) {
        if (!this.data.storeTitle || !this.data.storeTitle.trim()) e.storeTitle = "Store name is required";
        if (!this.data.storeSlug || !this.data.storeSlug.trim()) e.storeSlug = "Web address is required";
        if (this.data.distributionFormat !== "locker") {
          if (!this.data.storeOpenStart) e.storeOpenStart = "Launch date is required";
          if (!this.data.storeOpenEnd) e.storeOpenEnd = "Closing date is required";
        }
        if (this.data.collectTax) {
          if (!this.data.taxRate || isNaN(parseFloat(this.data.taxRate))) e.taxRate = "Enter a rate or select a state";
          if (!this.data.taxLiabilityAgreed) e.taxLiability = "You must accept the tax liability agreement to continue";
        }
      }
      this.errors = e;
      return Object.keys(e).length === 0;
    },
    goTo(s) {
      if (s <= this.maxReached) { this.step = s; this.errors = {}; this.scrollTop(); }
    },
    next() {
      if (!this.validateStep(this.step)) return;
      const n = Math.min(this.step + 1, this.STEPS.length - 1);
      this.step = n;
      this.maxReached = Math.max(this.maxReached, n);
      this.scrollTop();
    },
    back() {
      this.step = Math.max(0, this.step - 1);
      this.errors = {};
      this.scrollTop();
    },
    deploy() {
      if (!this.validateStep(this.step)) return;
      const SP = [
        { value: "braeden-stokes", email: "braeden@stokesathletics.com", phone: "208-654-8619" },
        { value: "maria-lopez", email: "maria@prolook.com", phone: "801-555-0142" },
        { value: "devon-pierce", email: "devon@prolook.com", phone: "801-555-0188" }];

      const data = this.data;
      const findSp = (v) => SP.find((s) => s.value === v) || {};
      const derivedEmail = data.contactEmailMode === "service" ? "service@prolookstores.com" :
        data.contactEmailMode === "salesperson" ? findSp(data.contactEmailSalesperson).email || data.email :
        data.contactEmailCustom || data.email;
      const derivedPhone = data.contactPhoneMode === "service" ? "888-776-5665" :
        data.contactPhoneMode === "salesperson" ? findSp(data.contactPhoneSalesperson).phone || data.phone :
        data.contactPhoneCustom || data.phone;
      const mapped = {
        ...data,
        email: derivedEmail || data.email,
        phone: derivedPhone || data.phone,
        teamName: data.teamName || (TEAMS_TO_CONNECT.find((t) => t.value === data.connectedTeam) || {}).label || data.teamName,
        collectTax: !!data.collectTax,
        taxRate: data.collectTax ? data.taxRate || "0" : "0",
        taxState: data.collectTax ? data.taxState : "",
        taxMode: data.collectTax ? "flat" : "exempt",
        shipName: data.managerName || data.shipName,
        shipOption: data.distributionModel === "home" ? "Ship to each Player" : "Ship to Coach",
        storeOpenMode: data.distributionFormat === "locker" ? "stay-open" : "set-window",
        teamColors: data.teamColors && data.teamColors.length ? data.teamColors : [data.primaryColor, "#0e0e10", "#ffffff"],
      };
      this.onSubmit(mapped);
    },
  },
};
</script>
