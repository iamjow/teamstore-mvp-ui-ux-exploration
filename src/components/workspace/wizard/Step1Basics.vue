<template>
  <div>
    <StepHeader num="1" :accent="accent" title="Store Basics"
      desc="Set up the store, choose how it distributes orders, connect it to a team, assign a point of contact, and configure sales tax." />

    <div v-if="data._fromUserTemplate" :style="{ border: `1.5px solid ${accent}`, background: `${accent}0a`, borderRadius: '12px' }" class="wx-step1-basics-1">
      <div class="wx-archive-store-modal-2">
        <span :style="{ background: accent }" class="wx-step1-basics-2"><IconTemplateGrid :size="18" /></span>
        <div class="wx-store-select-row-3">
          <div class="wx-step1-basics-3">Started from {{ data._templateName || "a saved template" }}</div>
          <div class="wx-step1-basics-4">Structure, distribution, and {{ (data.curatedProducts || []).length }} product{{ (data.curatedProducts || []).length === 1 ? "" : "s" }} are pre-loaded. Just add your team's branding below.</div>
        </div>
      </div>
      <div class="wx-template-workspace-28">
        <span class="wx-step1-basics-5">
          <IconUsers v-if="data.storeType === 'single'" :size="13" /><IconLayers v-else :size="13" /> {{ tplTypeLabel(data.storeType) }}
        </span>
        <span class="wx-step1-basics-5">
          <IconBag v-if="data.distributionModel === 'home'" :size="13" /><IconUsers v-else :size="13" /> {{ tplDistLabel(data.distributionModel) }}
        </span>
        <span class="wx-step1-basics-5">
          <IconShirt :size="13" /> {{ (data.curatedProducts || []).length }} products pre-loaded
        </span>
      </div>
    </div>

    <WizardPanel label="Store Type" hint="Determines the structural workflow across the whole store">
      <StoreTypeSelect :value="data.storeType" :on-change="(v) => guardTemplateSet('Store Type', { storeType: v }, data.storeType, v)" :accent="accent" />
      <div class="wx-step1-basics-6">
        <IconInfo :size="15" :style="{ flexShrink: 0, marginTop: '1px', color: accent }" />
        <span>
          {{ data.storeType === "single"
            ? "Single-Team Locker keeps one team — the multi-team canvas and product-to-team assignment stay off across this store."
            : "Multi-Team Hub unlocks the division → team canvas, per-team branding, product-to-team assignment, and manager mapping throughout the workspace." }}
        </span>
      </div>
    </WizardPanel>

    <WizardPanel label="Store Details">
      <TextField label="Store Name" :value="data.storeTitle"
        :on-change="(v) => set({ storeTitle: v, ...(data._slugTouched ? {} : { storeSlug: slugify(v) }) })"
        :error="errors.storeTitle" />

      <div class="wx-step1-basics-7">
        <div class="wx-step1-basics-8">Web Address</div>
        <div :style="{ border: `1px solid ${errors.storeSlug ? '#b81d14' : '#d4d4d8'}`, borderRadius: '4px' }" class="wx-step1-basics-9">
          <span class="wx-step1-basics-10">prolookstores.com/</span>
          <input
            :value="data.storeSlug || ''"
            @input="set({ storeSlug: slugify($event.target.value), _slugTouched: true })"
            placeholder="store-slug"
            class="wx-step1-basics-11">
        </div>
        <div v-if="errors.storeSlug" class="wx-step1-basics-12">{{ errors.storeSlug }}</div>
      </div>

      <!-- Team Fundraising -->
      <div class="wx-create-template-modal-11">
        <div class="wx-step1-basics-13">Team Fundraising</div>
        <div class="wx-feature-gate-7">
          <span :style="{ background: (data.fundraisingEnabled ?? true) ? '#fdecea' : '#f1f1f3', color: (data.fundraisingEnabled ?? true) ? accent : '#6b6b72' }" class="wx-step1-basics-14"><IconDollar :size="20" /></span>
          <div class="wx-step1-basics-15">
            <div class="wx-step1-basics-16">Enable Team Fundraising</div>
            <div class="wx-step1-basics-17">
              {{ (data.fundraisingEnabled ?? true)
                ? "Products can add a fundraising markup, and a Fundraising Report is available under Reports."
                : "Fundraising markups are disabled and the Fundraising Report is hidden from Reports." }}
            </div>
          </div>
          <ToggleSwitch :on="data.fundraisingEnabled ?? true" :on-change="(v) => set({ fundraisingEnabled: v })" :accent="accent" />
        </div>
      </div>
    </WizardPanel>

    <WizardPanel label="Store Distribution Format">
      <div class="wx-access-apply-form-11">
        <ChoiceCard v-for="f in DISTRIBUTION_FORMATS" :key="f.key" :accent="accent" :min-height="172"
          :active="data.distributionFormat === f.key"
          :on-select="() => guardTemplateSet('Store Distribution Format', { distributionFormat: f.key, storeOpenMode: f.key === 'locker' ? 'stay-open' : 'set-window' }, data.distributionFormat, f.key)"
          :title="f.title" :desc="f.desc">
          <template #icon><component :is="f.icon" :size="22" /></template>
        </ChoiceCard>
      </div>
      <div v-if="errors.distributionFormat" class="wx-step1-basics-18">{{ errors.distributionFormat }}</div>
    </WizardPanel>

    <!-- Store Timeline — revealed only for the Temporary Pop-Up format. Always-On
         Locker stores have no batch deadline, so the schedule card is hidden. -->
    <WizardPanel v-if="!isLocker" label="Store Timeline">
      <div class="wx-access-apply-form-11">
        <WizardDate label="Store Launch Date" :value="data.storeOpenStart" :on-change="(v) => set({ storeOpenStart: v })" :error="errors.storeOpenStart" />
        <WizardDate label="Store Closing Deadline" :value="data.storeOpenEnd" :on-change="(v) => set({ storeOpenEnd: v })" :error="errors.storeOpenEnd" />
      </div>
      <div class="wx-step1-basics-19">
        <span class="wx-step1-basics-20"><IconClock :size="20" /></span>
        <div class="wx-step1-basics-15">
          <div class="wx-step1-basics-16">Enable Urgency Timers</div>
          <div class="wx-step1-basics-17">Show a real-time closing countdown on the storefront.</div>
        </div>
        <ToggleSwitch :on="data.urgencyTimers" :on-change="(v) => set({ urgencyTimers: v })" :accent="accent" />
      </div>
    </WizardPanel>

    <WizardPanel label="Team Branding &amp; Sport">
      <!-- Import Team Profile — opens the team database modal -->
      <div :style="{ border: `1.5px solid ${data.connectedTeam ? accent : '#e5e5e9'}`, borderRadius: '10px', background: data.connectedTeam ? '#fdf2f1' : '#fafafb' }" class="wx-step1-basics-21">
        <div class="wx-step1-basics-22">
          <span :style="{ background: data.connectedTeam ? accent : '#0e0e10' }" class="wx-step1-basics-23"><IconGroupAdd :size="20" /></span>
          <div class="wx-store-select-row-3">
            <div class="wx-group-card-6">
              {{ data.connectedTeam ? `Connected — ${connectedLabel}` : "Import Team Profile" }}
            </div>
            <div class="wx-step1-basics-24">
              {{ data.connectedTeam
                ? "Official logo, colors, and sports were imported below. Reconnect to switch teams."
                : "Connect directly to our team database to automatically import the official school colors and logos used on your physical player uniforms." }}
            </div>
          </div>
        </div>
        <button type="button" @click="teamModalOpen = true" class="wx-step1-basics-25"
          @mouseenter="(e) => e.currentTarget.style.background = accent"
          @mouseleave="(e) => e.currentTarget.style.background = '#0e0e10'">
          {{ data.connectedTeam ? "Change Team" : "Connect to Team" }}
        </button>
      </div>
      <div v-if="errors.connectedTeam" class="wx-step1-basics-26">{{ errors.connectedTeam }}</div>

      <div class="wx-step1-basics-27">
        <div class="wx-step1-basics-28">Team Name</div>
        <input type="text" :value="data.teamName || ''" @input="set({ teamName: $event.target.value })"
          placeholder="e.g. Carlsbad Padres" class="wx-step1-basics-manager-input">
        <div class="wx-step1-basics-29">
          {{ data.connectedTeam
            ? "Pulled from the connected team profile — edit if needed."
            : "Auto-fills when you connect to a team in the database." }}
        </div>
      </div>

      <div class="wx-step1-basics-30">
        <div class="wx-step1-basics-31">
          <div class="wx-step1-basics-32">Team Logo</div>
          <LogoDropZone :logo="data.teamLogo" :on-change="(v) => set({ teamLogo: v })" />
          <div class="wx-step1-basics-33">Used to brand the storefront header and pre-set product customization.</div>
        </div>
        <div class="wx-step1-basics-31">
          <div class="wx-step1-basics-32">Team Colors</div>
          <ColorSwatches :colors="data.teamColors || []" :on-change="(v) => set({ teamColors: v })" />
        </div>
      </div>

      <div class="wx-step1-basics-34">Sports <span class="wx-step1-basics-35">· select all that apply</span></div>
      <MultiSelectChips :options="WIZARD_SPORTS" :value="data.sports" :on-change="(v) => set({ sports: v })" :accent="accent" />
    </WizardPanel>

    <WizardPanel :label="data.storeType === 'league' ? 'League Manager' : 'Team Manager'" :hint="data.storeType === 'league' ? 'League director' : 'Team coach'">
      <div class="wx-step1-basics-36">
        <div>
          <div class="wx-step1-basics-28">First Name</div>
          <input type="text" :value="data.firstName || ''" @input="set({ firstName: $event.target.value })" placeholder="Jordan" class="wx-step1-basics-manager-input">
        </div>
        <div>
          <div class="wx-step1-basics-28">Last Name</div>
          <input type="text" :value="data.lastName || ''" @input="set({ lastName: $event.target.value })" placeholder="Rivera" class="wx-step1-basics-manager-input">
        </div>
      </div>
      <div class="wx-access-apply-form-11">
        <div>
          <div class="wx-step1-basics-28">Email</div>
          <input type="email" :value="data.email || ''" @input="set({ email: $event.target.value })" placeholder="name@example.com" class="wx-step1-basics-manager-input">
        </div>
        <div>
          <div class="wx-step1-basics-28">Phone Number</div>
          <input type="tel" :value="data.phone || ''" @input="set({ phone: $event.target.value })" placeholder="111-000-3243" :style="{ ...managerInput, fontFamily: 'JetBrains Mono, monospace' }">
        </div>
      </div>
    </WizardPanel>

    <WizardPanel label="Store Point of Contact">
      <StorePointOfContact :data="data" :set="set" :accent="accent" />
    </WizardPanel>

    <WizardPanel label="Store Distribution Model">
      <div class="wx-access-apply-form-10">
        <ChoiceCard v-for="m in SHIPPING_MODELS" :key="m.key" :accent="accent" :min-height="120"
          :active="data.distributionModel === m.key"
          :on-select="() => guardTemplateSet('Store Distribution Model', { distributionModel: m.key }, data.distributionModel, m.key)"
          :title="m.title" :desc="m.desc" :badge="m.badge">
          <template #icon><component :is="m.icon" :size="22" /></template>
        </ChoiceCard>
      </div>
      <div v-if="errors.distributionModel" class="wx-step1-basics-18">{{ errors.distributionModel }}</div>
    </WizardPanel>

    <WizardPanel label="Compliance &amp; Taxation" hint="Turn this toggle off to mark the store as tax exempt — no sales tax is collected from storefront buyers">
      <!-- Epic G — primary binary toggle is the single entry point for tax config -->
      <div class="wx-feature-gate-7">
        <span :style="{ background: data.collectTax ? '#fdecea' : '#f1f1f3', color: data.collectTax ? accent : '#6b6b72' }" class="wx-step1-basics-14"><IconDollar :size="20" /></span>
        <div class="wx-step1-basics-15">
          <div class="wx-step1-basics-16">Collect Sales Tax</div>
          <div class="wx-step1-basics-17">
            {{ data.collectTax
              ? "Tax is applied to buyers in your designated state at checkout."
              : "Tax-exempt checkout — no tax is applied and no extra inputs are required." }}
          </div>
        </div>
        <ToggleSwitch :on="data.collectTax" :on-change="(v) => set({ collectTax: v })" :accent="accent" />
      </div>

      <!-- Conditional reveal — only while the toggle is on -->
      <div v-if="data.collectTax" class="wx-step1-basics-37">
        <div class="wx-access-apply-form-11">
          <SelectField label="State" placeholder="Select a state" :value="data.taxState" :options="EG_STATES"
            :on-change="(v) => set({ taxState: v, taxRate: STATE_TAX_RATES[v] != null ? String(STATE_TAX_RATES[v]) : data.taxRate })" />
          <TextField label="Tax Rate %" :value="data.taxState ? data.taxRate : ''" read-only
            placeholder="Select a state"
            :error="errors.taxRate">
            <template #suffix><span class="wx-step1-basics-38">%</span></template>
          </TextField>
        </div>
        <div class="wx-step1-basics-39">
          The tax rate is set automatically from the selected state. Tax is output exclusively to buyers in the selected state.
        </div>
        <div :style="{ background: errors.taxLiability ? '#fdecea' : '#fafafb', border: `1px solid ${errors.taxLiability ? '#f3c9c5' : '#ececf0'}`, borderRadius: '8px' }" class="wx-step1-basics-40">
          <Checkbox :checked="data.taxLiabilityAgreed" :on-change="(v) => set({ taxLiabilityAgreed: v })"
            label="I acknowledge I am the taxing entity responsible for collecting and remitting sales tax, and that PROLOOK provides the collection tools only." />
          <div v-if="errors.taxLiability" class="wx-step1-basics-41">{{ errors.taxLiability }}</div>
        </div>
      </div>
    </WizardPanel>

    <TeamDatabaseModal :open="teamModalOpen" :on-close="() => (teamModalOpen = false)" :on-select="applyTeam" :accent="accent" />

    <!-- Template-break confirmation — fires when a template-defining option is changed while still linked -->
    <Modal v-if="breakModal" :open="!!breakModal" :on-close="() => (breakModal = null)" :width="460">
      <div class="wx-step1-basics-42">
        <div class="wx-step1-basics-43">
          <IconAlert :size="20" />
        </div>
        <h3 class="wx-step1-basics-44">
          Change breaks the template
        </h3>
        <p class="wx-step1-basics-45">
          <strong class="wx-step1-basics-46">{{ breakModal.label }}</strong> was pre-selected by <strong class="wx-step1-basics-46">{{ data._templateName || "the saved template" }}</strong>. Changing it unlinks this store from the template. Everything else the template pre-loaded stays exactly as it is.
        </p>

        <div class="wx-step1-basics-47">
          <span class="wx-step1-basics-48">{{ readableVal(breakModal.label, breakModal.current) }}</span>
          <IconChevronRight :size="15" :style="{ color: '#c7c7cd', flexShrink: 0 }" />
          <span class="wx-step1-basics-49">{{ readableVal(breakModal.label, breakModal.next) }}</span>
        </div>

        <div class="wx-step1-basics-50">
          <Button variant="ghost" @click="breakModal = null">Keep Template</Button>
          <Button variant="danger" @click="confirmBreak">Change &amp; Unlink</Button>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script>
// Vue conversion of Step1Basics (workspace asset 15) — wizard step 1 with the
// template-break guard, team-database import, branding, contacts, and tax.
import { DISTRIBUTION_FORMATS, SHIPPING_MODELS, WIZARD_SPORTS, TEAM_DATABASE, EG_STATES, STATE_TAX_RATES, slugify } from "./wizard-shared.js";
import { tplTypeLabel, tplDistLabel } from "../create-store/form-shared.js";
import { IconUsers, IconLayers, IconBag, IconShirt, IconInfo, IconDollar, IconClock, IconGroupAdd, IconAlert, IconChevronRight } from "../icons.js";
import IconTemplateGrid from "../create-store/IconTemplateGrid.vue";
import StepHeader from "./StepHeader.vue";
import WizardPanel from "./WizardPanel.vue";
import ChoiceCard from "./ChoiceCard.vue";
import ToggleSwitch from "./ToggleSwitch.vue";
import WizardDate from "./WizardDate.vue";
import MultiSelectChips from "./MultiSelectChips.vue";
import StorePointOfContact from "./StorePointOfContact.vue";
import TeamDatabaseModal from "./TeamDatabaseModal.vue";
import StoreTypeSelect from "./StoreTypeSelect.vue";
import TextField from "../TextField.vue";
import SelectField from "../SelectField.vue";
import Checkbox from "../Checkbox.vue";
import Button from "../Button.vue";
import Modal from "../Modal.vue";
import LogoDropZone from "../create-store/LogoDropZone.vue";
import ColorSwatches from "../create-store/ColorSwatches.vue";

export default {
  name: "WxStep1Basics",
  components: {
    IconUsers, IconLayers, IconBag, IconShirt, IconInfo, IconDollar, IconClock, IconGroupAdd, IconAlert, IconChevronRight,
    IconTemplateGrid, StepHeader, WizardPanel, ChoiceCard, ToggleSwitch, WizardDate, MultiSelectChips,
    StorePointOfContact, TeamDatabaseModal, StoreTypeSelect, TextField, SelectField, Checkbox, Button, Modal,
    LogoDropZone, ColorSwatches,
  },
  props: { data: Object, set: Function, errors: Object, accent: {} },
  data() {
    return {
      teamModalOpen: false,
      breakModal: null, // { label, current, next, patch }
      DISTRIBUTION_FORMATS, SHIPPING_MODELS, WIZARD_SPORTS, EG_STATES, STATE_TAX_RATES,
      managerInput: {
        width: "100%", border: "1px solid #d4d4d8", borderRadius: "5px", padding: "12px 12px",
        fontSize: "14px", color: "#0e0e10", outline: "none", fontFamily: "inherit",
      },
    };
  },
  computed: {
    isLocker() {
      return this.data.distributionFormat === "locker";
    },
    connectedLabel() {
      const connectedTeam = TEAM_DATABASE.find((t) => t.id === this.data.connectedTeam);
      return (connectedTeam || {}).name || this.data.teamName;
    },
  },
  methods: {
    slugify, tplTypeLabel, tplDistLabel,
    // While a store is still linked to a saved template, the three structural
    // options the template pre-selected are "template-defining" — changing any
    // of them diverges from the blueprint, so we intercept and confirm first.
    guardTemplateSet(label, patch, current, next) {
      if (this.data._fromUserTemplate && current !== next) {
        this.breakModal = { label, current, next, patch };
      } else {
        this.set(patch);
      }
    },
    confirmBreak() {
      if (this.breakModal) this.set({ ...this.breakModal.patch, _fromUserTemplate: false, _templateName: "" });
      this.breakModal = null;
    },
    // Inherit the selected team's official branding into the wizard.
    applyTeam(t) {
      this.set({
        connectedTeam: t.id,
        teamName: t.name,
        storeTitle: this.data.storeTitle && this.data.storeTitle.trim() ? this.data.storeTitle : t.name,
        ...(this.data._slugTouched ? {} : { storeSlug: slugify(this.data.storeTitle || t.name) }),
        teamLogo: { mono: t.mono, color: t.logoColor },
        teamColors: [t.primary, t.secondary, "#ffffff"],
        primaryColor: t.primary,
        sports: t.sports,
      });
      this.teamModalOpen = false;
    },
    readableVal(label, val) {
      return label === "Store Type" ? tplTypeLabel(val)
        : label === "Store Distribution Format" ? (val === "locker" ? "Always-On Locker" : "Temporary Pop-Up")
        : label === "Store Distribution Model" ? (val === "home" ? "Direct-To-Home" : "Ship to Team Manager")
        : String(val);
    },
  },
};
</script>
