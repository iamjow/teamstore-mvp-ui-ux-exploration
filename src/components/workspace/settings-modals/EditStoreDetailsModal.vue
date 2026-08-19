<template>
  <EditModalShell :open="open" :on-close="onClose" title="EDIT STORE DETAILS" :width="806" :on-save="() => onSave(f)">
    <div class="wx-edit-store-details-modal-1">
      <TextField label="Store Name" :value="f.storeTitle" :on-change="(v) => set('storeTitle', v)" />
      <TextField label="Team Name" :value="f.teamName" :on-change="(v) => set('teamName', v)" />
    </div>

    <!-- Team Branding & Sport — same Connect-to-Team component as wizard Step 1 -->
    <div>
      <div class="wx-step1-basics-13">Team Branding &amp; Sport</div>

      <!-- Import Team Profile — opens the team database modal -->
      <div :style="{ border: `1.5px solid ${f.connectedTeam ? accent : '#e5e5e9'}`, borderRadius: '10px', background: f.connectedTeam ? '#fdf2f1' : '#fafafb' }" class="wx-step1-basics-21">
        <div class="wx-step1-basics-22">
          <span :style="{ background: f.connectedTeam ? accent : '#0e0e10' }" class="wx-step1-basics-23"><IconGroupAdd :size="20" /></span>
          <div class="wx-store-select-row-3">
            <div class="wx-group-card-6">
              {{ f.connectedTeam ? `Connected — ${connectedLabel}` : "Import Team Profile" }}
            </div>
            <div class="wx-edit-store-details-modal-2">
              {{ f.connectedTeam
                ? "Official logo, colors, and sports were imported below. Reconnect to switch teams."
                : "Connect directly to our team database to automatically import the official school colors and logos used on your physical player uniforms." }}
            </div>
          </div>
        </div>
        <button type="button" @click="teamModalOpen = true" class="wx-step1-basics-25"
          @mouseenter="(e) => e.currentTarget.style.background = accent"
          @mouseleave="(e) => e.currentTarget.style.background = '#0e0e10'">
          {{ f.connectedTeam ? "Change Team" : "Connect to Team" }}
        </button>
      </div>

      <div class="wx-step1-basics-30">
        <div class="wx-step1-basics-31">
          <div class="wx-step1-basics-32">Team Logo</div>
          <LogoDropZone :logo="f.teamLogo" :on-change="(v) => set('teamLogo', v)" />
          <div class="wx-step1-basics-33">Used to brand the storefront header and pre-set product customization.</div>
        </div>
        <div class="wx-step1-basics-31">
          <div class="wx-step1-basics-32">Team Colors</div>
          <ColorSwatches :colors="f.teamColors || []" :on-change="(v) => set('teamColors', v)" />
        </div>
      </div>

      <div class="wx-step1-basics-34">Sports <span class="wx-step1-basics-35">· select all that apply</span></div>
      <MultiSelectChips :options="WIZARD_SPORTS" :value="f.sports" :on-change="(v) => setMany({ sports: v, sport: v[0] || '' })" :accent="accent" />
    </div>

    <!-- Roster Rules -->
    <div>
      <div class="wx-step1-basics-13">Roster Rules</div>
      <div class="wx-feature-gate-7">
        <span :style="{ background: f.allowDuplicateNumbers ? '#fdecea' : '#f1f1f3', color: f.allowDuplicateNumbers ? accent : '#6b6b72' }" class="wx-step1-basics-14"><IconUsers :size="20" /></span>
        <div class="wx-step1-basics-15">
          <div class="wx-step1-basics-16">Allow Duplicate Numbers</div>
          <div class="wx-step1-basics-17">
            {{ f.allowDuplicateNumbers
              ? "Multiple players on the roster can share the same jersey number."
              : "Each jersey number must be unique — duplicates are blocked when building the roster." }}
          </div>
        </div>
        <ToggleSwitch :on="f.allowDuplicateNumbers" :on-change="(v) => set('allowDuplicateNumbers', v)" :accent="accent" />
      </div>
    </div>

    <!-- Team Fundraising -->
    <div>
      <div class="wx-step1-basics-13">Team Fundraising</div>
      <div class="wx-feature-gate-7">
        <span :style="{ background: f.fundraisingEnabled ? '#fdecea' : '#f1f1f3', color: f.fundraisingEnabled ? accent : '#6b6b72' }" class="wx-step1-basics-14"><IconDollar :size="20" /></span>
        <div class="wx-step1-basics-15">
          <div class="wx-step1-basics-16">Enable Team Fundraising</div>
          <div class="wx-step1-basics-17">
            {{ f.fundraisingEnabled
              ? "Products can add a fundraising markup, and a Fundraising Report is available under Reports."
              : "Fundraising markups are disabled and the Fundraising Report is hidden from Reports." }}
          </div>
        </div>
        <ToggleSwitch :on="f.fundraisingEnabled" :on-change="(v) => set('fundraisingEnabled', v)" :accent="accent" />
      </div>
    </div>

    <!-- Compliance & Taxation -->
    <div>
      <div class="wx-step1-basics-13">Compliance &amp; Taxation</div>
      <div class="wx-feature-gate-7">
        <span :style="{ background: f.collectTax ? '#fdecea' : '#f1f1f3', color: f.collectTax ? accent : '#6b6b72' }" class="wx-step1-basics-14"><IconDollar :size="20" /></span>
        <div class="wx-step1-basics-15">
          <div class="wx-step1-basics-16">Collect Sales Tax</div>
          <div class="wx-step1-basics-17">
            {{ f.collectTax
              ? "Tax is applied to buyers in your designated state at checkout."
              : "Tax-exempt checkout — no tax is applied and no extra inputs are required." }}
          </div>
        </div>
        <ToggleSwitch :on="f.collectTax" :on-change="(v) => set('collectTax', v)" :accent="accent" />
      </div>
      <div v-if="f.collectTax" class="wx-edit-store-details-modal-3">
        <div class="wx-access-apply-form-11">
          <SelectField label="State" placeholder="Select a state" :value="f.taxState" :options="EG_STATES"
            :on-change="(v) => setMany({ taxState: v, taxRate: STATE_TAX_RATES[v] != null ? String(STATE_TAX_RATES[v]) : f.taxRate })" />
          <TextField label="Tax Rate %" :value="f.taxState ? f.taxRate : ''" read-only
            placeholder="Select a state">
            <template #suffix><span class="wx-step1-basics-38">%</span></template>
          </TextField>
        </div>
        <div class="wx-step1-basics-39">
          Selecting a state fills its flat rate automatically — or enter a rate manually. Tax is output exclusively to buyers in the selected state.
        </div>
      </div>
    </div>

    <!-- Store Point of Contact — moved here from the manager modal -->
    <div>
      <div class="wx-step1-basics-13">Store Point of Contact</div>
      <StorePointOfContact :data="f" :set="setMany" :accent="accent" />
    </div>

    <TeamDatabaseModal :open="teamModalOpen" :on-close="() => (teamModalOpen = false)" :on-select="applyTeam" :accent="accent" />
  </EditModalShell>
</template>

<script>
// Vue conversion of EditStoreDetailsModal (workspace asset 18). Form state
// seeds after mount / when (re)opened or the store changes, matching the
// original effect order (first render sees the empty form).
import { WIZARD_SPORTS, EG_STATES, STATE_TAX_RATES, TEAM_DATABASE } from "../wizard/wizard-shared.js";
import EditModalShell from "./EditModalShell.vue";
import TeamDatabaseModal from "../wizard/TeamDatabaseModal.vue";
import StorePointOfContact from "../wizard/StorePointOfContact.vue";
import ToggleSwitch from "../wizard/ToggleSwitch.vue";
import MultiSelectChips from "../wizard/MultiSelectChips.vue";
import LogoDropZone from "../create-store/LogoDropZone.vue";
import ColorSwatches from "../create-store/ColorSwatches.vue";
import TextField from "../TextField.vue";
import SelectField from "../SelectField.vue";
import { IconGroupAdd, IconUsers, IconDollar } from "../icons.js";

export default {
  name: "WxEditStoreDetailsModal",
  components: { EditModalShell, TeamDatabaseModal, StorePointOfContact, ToggleSwitch, MultiSelectChips, LogoDropZone, ColorSwatches, TextField, SelectField, IconGroupAdd, IconUsers, IconDollar },
  props: { open: Boolean, store: {}, onClose: Function, onSave: Function, accent: { default: "#e1251b" } },
  data() {
    return { f: {}, teamModalOpen: false, WIZARD_SPORTS, EG_STATES, STATE_TAX_RATES };
  },
  computed: {
    connectedLabel() {
      const connectedTeam = TEAM_DATABASE.find((t) => t.id === this.f.connectedTeam);
      return (connectedTeam || {}).name || this.f.teamName;
    },
    seedKey() {
      return [this.open, this.store];
    },
  },
  watch: {
    seedKey() {
      this.seed();
    },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() {
      if (!this.open) return;
      const store = this.store;
      this.f = {
        storeTitle: store.storeTitle || "",
        teamName: store.teamName || "",
        sport: store.sport || "",
        contactPref: store.contactPref || "",
        email: store.email || "",
        phone: store.phone || "",
        storeOpenMode: store.storeOpenMode || "set-window",
        storeOpenStart: store.storeOpenStart || "",
        storeOpenEnd: store.storeOpenEnd || "",
        connectedTeam: store.connectedTeam || "",
        teamLogo: store.teamLogo || null,
        teamColors: store.teamColors || [],
        sports: store.sports && store.sports.length ? store.sports : (store.sport ? [store.sport] : []),
        primaryColor: store.primaryColor || "",
        distributionModel: store.distributionModel || "coach",
        allowDuplicateNumbers: store.allowDuplicateNumbers ?? false,
        fundraisingEnabled: store.fundraisingEnabled ?? true,
        collectTax: store.collectTax ?? true,
        taxState: store.taxState || "",
        taxRate: store.taxRate || "",
        contactEmailMode: store.contactEmailMode || "service",
        contactEmailSalesperson: store.contactEmailSalesperson || "",
        contactEmailCustom: store.contactEmailCustom || "",
        contactPhoneMode: store.contactPhoneMode || "service",
        contactPhoneSalesperson: store.contactPhoneSalesperson || "",
        contactPhoneCustom: store.contactPhoneCustom || "",
      };
      this.teamModalOpen = false;
    },
    set(k, v) {
      this.f = { ...this.f, [k]: v };
    },
    setMany(patch) {
      this.f = { ...this.f, ...patch };
    },
    // Inherit the selected team's official branding — mirrors Step 1 of the wizard.
    applyTeam(t) {
      this.setMany({
        connectedTeam: t.id,
        teamName: t.name,
        storeTitle: this.f.storeTitle && this.f.storeTitle.trim() ? this.f.storeTitle : t.name,
        teamLogo: { mono: t.mono, color: t.logoColor },
        teamColors: [t.primary, t.secondary, "#ffffff"],
        primaryColor: t.primary,
        sports: t.sports,
        sport: t.sports[0] || this.f.sport,
      });
      this.teamModalOpen = false;
    },
  },
};
</script>
