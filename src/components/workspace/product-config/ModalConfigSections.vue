<template>
  <div class="wx-modal-config-sections-1">
    <!-- Made-to-order notice — restricted sources only (integrated fork:
         Vault / catalog items show none) -->
    <div v-if="!INT || !product || pteRestricted(product)" class="wx-modal-config-sections-2">
      <span class="wx-configure-product-10"><IconAlert :size="15" /></span>
      <span class="wx-edit-product-modal-15"><strong class="wx-step1-basics-46">This item is made to order.</strong> Its design cannot be changed after it is added to the store, and no changes can be made after its first order.</span>
    </div>
    <!-- Category + team behavior — TR/TS auto-locks Category to Team Gear -->
    <div class="wx-edit-product-modal-12">
      <div class="wx-modal-config-sections-3">Category</div>
      <div v-for="opt in TEAM_OPTS" :key="opt.key" class="wx-modal-config-sections-4">
        <BundleToggle :on="config.teamSetting === opt.key" :on-change="(v) => toggleTeam(opt, v)" />
        <span class="wx-toggle-3">{{ opt.label }}</span>
        <InfoTooltip :title="opt.label" :body="opt.tip" />
      </div>
      <div class="wx-modal-config-sections-5">
        <div>
          <label class="wx-modal-config-sections-6">Category<span v-if="!tOn" class="wx-modal-config-sections-7"> *</span></label>
          <div v-if="tOn" class="wx-modal-config-sections-8">Team Gear<span class="wx-configure-product-19"><IconLock :size="13" /></span></div>
          <select v-else :value="config.storeCategory || ''" @change="onChange({ ...config, storeCategory: $event.target.value, storeSubcategory: '', catError: false })" :style="{ border: '1px solid ' + (config.catError ? '#e1251b' : '#d4d4d8'), borderRadius: '6px' }" class="wx-modal-config-sections-9">
            <option value="">Select a category</option>
            <option v-for="c in prodCats" :key="c.id" :value="c.name">{{ c.name }}</option>
          </select>
        </div>
        <div>
          <label class="wx-modal-config-sections-6">Subcategory</label>
          <select :value="config.storeSubcategory || ''" @change="onChange({ ...config, storeSubcategory: $event.target.value })" :disabled="mSubs.length === 0" class="wx-modal-config-sections-10">
            <option value="">{{ mSubs.length === 0 ? "No subcategories" : "No subcategory" }}</option>
            <option v-for="s in mSubs" :key="s" :value="s">{{ s }}</option>
          </select>
        </div>
      </div>
      <div v-if="config.catError" class="wx-modal-config-sections-11">Select a category before adding to the store — items no longer default to Fan Gear.</div>
      <div v-if="tOn" class="wx-team-assign-prompt-13">Category is locked to Team Gear while Team Required or Team Supplied is on. Subcategory stays selectable.</div>
    </div>
    <TeamAssignPrompt
      :open="!!teamPrompt"
      :initial="config.rosters || []"
      setting-label="Team Required / Team Supplied"
      :on-close="() => (teamPrompt = null)"
      :on-confirm="(ids) => { const a = teamPrompt && teamPrompt.apply; teamPrompt = null; if (a) a({ rosters: ids }); }" />

    <!-- Assign to Teams — existing league stores only (new stores have no Teams yet) -->
    <div v-if="allowRosterAssign && store?.storeType === 'league'" class="wx-edit-product-modal-12">
      <div class="wx-edit-product-modal-14">Assign to Teams</div>
      <div class="wx-edit-product-modal-15">
        <span v-if="tOn">Team Required and Team Supplied items must stay assigned to at least one Team.</span>
        <span v-else>Choose which Teams wear this product. Leave empty to make it <strong class="wx-create-group-modal-12">available league-wide</strong>.</span>
      </div>
      <RosterAssignField variant="dropdown" direction="down" :value="config.rosters || []" :on-change="(ids) => onChange({ ...config, rosters: ids })" accent="#e1251b" :min-one="tOn" />
    </div>
    <!-- Price Settings -->
    <div class="wx-edit-product-modal-12">
      <div class="wx-modal-config-sections-12">PRICE SETTINGS</div>
      <div v-for="(size, i) in ['youth', 'adult']" :key="size" :style="{ paddingTop: i > 0 ? '16px' : 0, borderTop: i > 0 ? '1px solid #ececf0' : 0, marginTop: i > 0 ? '16px' : 0 }">
        <div :style="{ gridTemplateColumns: mGridCols }" class="wx-modal-config-sections-13">
          <div>SIZE</div><div>BASE COST</div><div>DEALER PROFIT</div><div>TEAM PROFIT</div><div v-if="fundOn">FUNDRAISING</div><div>RETAIL</div>
        </div>
        <div :style="{ gridTemplateColumns: mGridCols }" class="wx-configure-product-27">
          <div class="wx-bank-zone-15">{{ size.toUpperCase() }}</div>
          <div class="wx-cross-store-pending-18">${{ config.pricing[size].base }}</div>
          <ProfitInput :unit="config.pricing[size].dealerUnit" :value="config.pricing[size].dealer" :on-unit="(u) => updatePricing(size, 'dealerUnit', u)" :on-value="(v) => updatePricing(size, 'dealer', v)" />
          <ProfitInput :unit="config.pricing[size].teamUnit" :value="config.pricing[size].team" :on-unit="(u) => updatePricing(size, 'teamUnit', u)" :on-value="(v) => updatePricing(size, 'team', v)" />
          <ProfitInput v-if="fundOn" :unit="config.pricing[size].fundUnit || '$'" :value="config.pricing[size].fund ?? '0.00'" :on-unit="(u) => updatePricing(size, 'fundUnit', u)" :on-value="(v) => updatePricing(size, 'fund', v)" />
          <div class="wx-general-info-44">${{ config.pricing[size].retail }}</div>
        </div>
      </div>
      <div class="wx-modal-config-sections-14">
        <span class="wx-group-store-select-row-4">Retail price visible to customers</span>
        <span class="wx-step1-basics-38">
          <span class="wx-modal-config-sections-15">YOUTH </span><strong class="wx-step1-basics-46">${{ config.pricing.youth.retail }}</strong>
          <span class="wx-modal-config-sections-16">ADULT </span><strong class="wx-step1-basics-46">${{ config.pricing.adult.retail }}</strong>
        </span>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of ModalConfigSections (workspace asset 20; converted early
// for the wizard) — Product Settings + Price Settings sections rendered inside
// the sizes modal. Reads the window.__prodCats global defensively, exactly
// like the original.
import { IconAlert, IconLock } from "../icons.js";
import { INTEGRATION } from "../integration.js";
import { pteRestricted } from "../products/pte-shared.js";
import BundleToggle from "./BundleToggle.vue";
import InfoTooltip from "./InfoTooltip.vue";
import ProfitInput from "./ProfitInput.vue";
import TeamAssignPrompt from "../wizard/TeamAssignPrompt.vue";
import RosterAssignField from "../wizard/RosterAssignField.vue";

const TEAM_OPTS = [
  { key: "team-required", label: "Team Required", tip: "Mandatory gear that rostered players must purchase to participate (e.g., home/away uniforms). The player covers the full cost at checkout." },
  { key: "team-supplied", label: "Team Supplied", tip: "Mandatory gear already paid for collectively (sign-up fees or fundraisers). Players still pick sizes but pay $0 at checkout." },
];

export default {
  name: "WxModalConfigSections",
  components: { IconAlert, IconLock, BundleToggle, InfoTooltip, ProfitInput, TeamAssignPrompt, RosterAssignField },
  props: { config: Object, onChange: Function, store: {}, allowRosterAssign: Boolean, product: {} },
  data() {
    return { teamPrompt: null, TEAM_OPTS, INT: INTEGRATION.on }; // { apply } | null
  },
  computed: {
    fundOn() {
      return this.store?.fundraisingEnabled !== false;
    },
    tOn() {
      return this.config.teamSetting === "team-required" || this.config.teamSetting === "team-supplied";
    },
    prodCats() {
      return (typeof window !== "undefined" && window.__prodCats) || [];
    },
    mSubs() {
      return ((this.prodCats.find((c) => c.name === (this.tOn ? "Team Gear" : this.config.storeCategory))) || {}).subs || [];
    },
    mGridCols() {
      return this.fundOn ? "70px 90px 1fr 1fr 1fr 90px" : "70px 90px 1fr 1fr 90px";
    },
  },
  methods: {
    pteRestricted,
    updatePricing(size, field, value) {
      const pricing = this.config.pricing;
      const next = { ...pricing, [size]: { ...pricing[size], [field]: value } };
      const baseNum = parseFloat(next[size].base) || 0;
      const dealerNum = parseFloat(next[size].dealer) || 0;
      const teamNum = parseFloat(next[size].team) || 0;
      const fundNum = parseFloat(next[size].fund) || 0;
      const dealerAmt = next[size].dealerUnit === "$" ? dealerNum : baseNum * dealerNum / 100;
      const teamAmt = next[size].teamUnit === "$" ? teamNum : baseNum * teamNum / 100;
      const fundAmt = next[size].fundUnit === "$" ? fundNum : baseNum * fundNum / 100;
      next[size].retail = (baseNum + dealerAmt + teamAmt + fundAmt).toFixed(2);
      this.onChange({ ...this.config, pricing: next });
    },
    toggleTeam(opt, v) {
      const next = v ? opt.key : "fan-gear";
      const nextOn = next !== "fan-gear";
      const apply = (extra) => this.onChange({ ...this.config, teamSetting: next, storeCategory: nextOn ? "Team Gear" : "", storeSubcategory: "", catError: false, ...(extra || {}) });
      // League stores: TR/TS can't save without ≥1 assigned Team.
      if (nextOn && this.allowRosterAssign && this.store?.storeType === "league" && !(this.config.rosters || []).length) { this.teamPrompt = { apply }; return; }
      apply();
    },
  },
};
</script>
