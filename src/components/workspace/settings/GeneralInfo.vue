<template>
  <template v-if="section === 'store' || section === 'all'">
    <h3 class="wx-general-info-1">Store Details</h3>
    <p class="wx-general-info-2">Identity, branding, fundraising, and the store's point of contact.</p>
    <DetailCard title="Store details" :on-edit="() => (editing = 'details')">
      <div class="wx-general-info-3">
        <DetailRow label="Store Name" :value="store.storeTitle" />
        <DetailRow label="Store Type" :value="store.storeType === 'single' ? 'Individual Team Store' : 'League Store'" />
        <DetailRow label="Team Name" :value="store.teamName" />
        <DetailRow label="Sport" :value="store.sport" />
      </div>
      <!-- Team Logo + Team Colors — boxed for visual separation (figma Settings-tab reference) -->
      <div class="wx-general-info-4">
        <div class="wx-general-info-5">
          <div class="wx-general-info-6">Team Logo</div>
          <img v-if="store.teamLogo?.url" :src="store.teamLogo.url" alt="" class="wx-general-info-7" />
          <div v-else-if="store.teamLogo?.mono" :style="{ background: store.teamLogo.color || '#0e0e10' }" class="wx-general-info-8">{{ store.teamLogo.mono }}</div>
          <div v-else class="wx-general-info-9" />
        </div>
        <div class="wx-general-info-5">
          <div class="wx-general-info-6">Team Colors</div>
          <div class="wx-template-workspace-28">
            <template v-if="store.teamColors?.length > 0">
              <div v-for="(c, i) in store.teamColors" :key="i" :style="{ borderRadius: '4px', background: c, border: c?.toLowerCase() === '#ffffff' ? '1px solid #d4d4d8' : 'none' }" class="wx-general-info-10" />
            </template>
            <span v-else class="wx-step1-basics-38">—</span>
          </div>
        </div>
      </div>

      <!-- Team Fundraising — view only (edit in modal) -->
      <div class="wx-general-info-11">
        <div class="wx-general-info-12">Team Fundraising</div>
        <div class="wx-feature-gate-7">
          <span :style="{ background: (store.fundraisingEnabled ?? true) ? '#fdecea' : '#f1f1f3', color: (store.fundraisingEnabled ?? true) ? '#e1251b' : '#6b6b72' }" class="wx-step1-basics-14"><IconDollar :size="20" /></span>
          <div class="wx-step1-basics-15">
            <div class="wx-step1-basics-16">Team Fundraising</div>
            <div class="wx-step1-basics-17">
              {{ (store.fundraisingEnabled ?? true)
                ? "Fundraising markups are enabled and the Fundraising Report is available."
                : "Fundraising is turned off for this store." }}
            </div>
          </div>
          <span :style="{ background: (store.fundraisingEnabled ?? true) ? '#e7f5ed' : '#f1f1f3', color: (store.fundraisingEnabled ?? true) ? '#1f9d55' : '#6b6b72' }" class="wx-general-info-13">{{ (store.fundraisingEnabled ?? true) ? "Enabled" : "Disabled" }}</span>
        </div>
      </div>
      <!-- Store Point of Contact — moved into Store Details (edited via the Store Details modal) -->
      <div class="wx-general-info-11">
        <div class="wx-general-info-14">Store Point of Contact</div>
        <div class="wx-general-info-15">
          <div>
            <div class="wx-choice-card-5">
              <IconMail :size="15" :style="{ color: '#e1251b' }" />
              <span class="wx-general-info-16">Email</span>
            </div>
            <div class="wx-edit-product-modal-23">{{ emLabel }}</div>
            <div class="wx-general-info-17">{{ emVal }}</div>
          </div>
          <div>
            <div class="wx-choice-card-5">
              <IconPhone :size="15" :style="{ color: '#e1251b' }" />
              <span class="wx-general-info-16">Phone</span>
            </div>
            <div class="wx-edit-product-modal-23">{{ phLabel }}</div>
            <div class="wx-general-info-18">{{ phVal }}</div>
          </div>
        </div>
      </div>
    </DetailCard>
    <!-- #10 — Store schedule / order window + status controls + danger zone -->
  </template>

  <template v-if="section === 'schedule' || section === 'all'">
    <h3 :style="{ margin: section === 'all' ? '32px 0 4px' : '0 0 4px' }" class="wx-general-info-19">Schedule &amp; Status</h3>
    <p class="wx-general-info-2">The store's active ordering window and its live status, including the archive action.</p>
    <div class="wx-general-info-20">
      <div class="wx-general-info-21" @mouseenter="$event.currentTarget.style.boxShadow = '0 4px 14px rgba(20,20,30,.08)'; $event.currentTarget.style.borderColor = '#c9c9cf';" @mouseleave="$event.currentTarget.style.boxShadow = 'none'; $event.currentTarget.style.borderColor = '#e4e4e7';">
        <div class="wx-panel-2">
          <h2 class="wx-general-info-22">Active Order Window</h2>
          <button @click="editing = 'schedule'" class="wx-general-info-23" title="Edit schedule"
            @mouseenter="$event.currentTarget.style.color = '#0e0e10'; $event.currentTarget.style.background = '#f1f1f3';"
            @mouseleave="$event.currentTarget.style.color = '#6b6b72'; $event.currentTarget.style.background = 'transparent';">
            <IconEdit :size="16" />
          </button>
        </div>
        <!-- Overview "Active Ordering Windows" row treatment, in card form (Epic E). -->
        <div class="wx-template-workspace-13">
          <span :style="{ background: winColor }" class="wx-general-info-24">{{ winMono }}</span>
          <div class="wx-manage-store-workspace-4">
            <div class="wx-general-info-25">{{ store.teamName || store.storeTitle }}</div>
            <div class="wx-general-info-26">
              <span class="wx-create-group-modal-12">${{ raised.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</span> raised{{ isSetWindow ? " this window" : " so far" }}
            </div>
          </div>
          <span v-if="isSetWindow" :style="{ background: closed ? '#f1f1f3' : winUrgent ? '#fdeaea' : '#eef3fb', color: closed ? '#6b6b72' : winUrgent ? '#e1251b' : '#2563eb' }" class="wx-general-info-27">{{ closed ? "Closed" : `${daysLeft}d left` }}</span>
          <span v-else :style="{ background: closed ? '#f1f1f3' : '#e7f5ed', color: closed ? '#6b6b72' : '#1f9d55' }" class="wx-general-info-27">{{ closed ? "Closed" : "Always open" }}</span>
        </div>
        <template v-if="isSetWindow">
          <div class="wx-general-info-28">
            <div :style="{ width: `${closed ? 100 : wPct}%`, background: closed ? '#b81d14' : winUrgent ? '#e1251b' : '#0e0e10' }" class="wx-team-metric-bar-3" />
          </div>
          <div class="wx-general-info-29">
            <span>{{ formatStoreDate(store.storeOpenStart) }}</span>
            <span>{{ formatStoreDate(store.storeOpenEnd) }}</span>
          </div>
        </template>
        <div v-else class="wx-general-info-30">
          <IconClock :size="15" :style="{ flexShrink: 0 }" />
          <span>No closing date — this store stays open until you close it manually.</span>
        </div>
        <OrderWindowScheduler :store="store" :org="org" :today="today" :store-closed="closed || archived" :has-window="isSetWindow" :on-toast="(m) => (toast = m)" />
        <!-- 3.2 — repeating close dates (league stores: sub-option of the single window) -->
        <RepeatingCloseBlock :store="store" :on-update-store="onUpdateStore" :on-toast="(m) => (toast = m)" />
      </div>

      <DetailCard title="Store status" desc="Open or close the storefront to buyers; closing is reversible.">
        <div class="wx-create-template-modal-2">
          <span :style="{ color: archived ? '#6b6b72' : closed ? '#b81d14' : '#1f9d55', background: archived ? '#f1f1f3' : closed ? '#fbe3e1' : '#e7f5ed' }" class="wx-general-info-31">
            <span class="wx-general-info-32" />
            {{ archived ? "Archived" : closed ? "Closed" : "Open for orders" }}
          </span>
        </div>
        <p class="wx-general-info-33">
          {{ archived
            ? "This store is archived and hidden from buyers. Its data is retained for reporting."
            : closed
              ? "Buyers can't place new orders while the store is closed. You can re-open it at any time."
              : "Your store is live and accepting orders. You can temporarily close it without losing any data." }}
        </p>
        <div v-if="!archived" class="wx-general-info-34">
          <Button v-if="closed" variant="primary" @click="onUpdateStore && onUpdateStore({ status: 'active', live: true }); toast = 'Store re-opened';">
            <IconUnlock :size="14" :style="{ strokeWidth: 2.2 }" /> Re-open Store
          </Button>
          <Button v-else variant="secondary" @click="confirmClose = true">
            <IconLock :size="14" :style="{ strokeWidth: 2.2 }" /> Close Store
          </Button>
        </div>

        <!-- Store template — save this store as a reusable blueprint -->
        <div v-if="!archived" class="wx-general-info-35">
          <div class="wx-general-info-36">STORE TEMPLATE</div>
          <div class="wx-general-info-37">
            <span class="wx-choice-card-8">Save this store as a reusable blueprint — products, pricing, and settings — to launch future stores faster.</span>
            <button @click="onCreateTemplate && onCreateTemplate(store)" class="wx-general-info-38"
              @mouseenter="$event.currentTarget.style.background = '#fafafb'"
              @mouseleave="$event.currentTarget.style.background = '#fff'">
              <IconTemplateGrid :size="14" /> Create Template
            </button>
          </div>
        </div>

        <!-- Danger zone — owner only (Epic C) -->
        <div v-if="store.role !== 'manager' && !archived" class="wx-general-info-39">
          <div class="wx-general-info-40">DANGER ZONE</div>
          <div class="wx-general-info-37">
            <span class="wx-choice-card-8">Archive this store. It will be hidden from buyers and removed from your active list.</span>
            <button @click="confirmArchive = true" class="wx-general-info-41">
              <IconTrash :size="14" :style="{ strokeWidth: 2.2 }" /> Archive Store
            </button>
          </div>
        </div>
      </DetailCard>
    </div>
  </template>

  <template v-if="section === 'team' || section === 'all'">
    <h3 :style="{ margin: section === 'all' ? '32px 0 4px' : '0 0 4px' }" class="wx-general-info-19">Team &amp; Roster</h3>
    <p class="wx-general-info-2">Roster rules and how jersey numbers are chosen for numbered team gear.</p>
    <!-- Roster Rules — view only (edit in modal) -->
    <div class="wx-general-info-42">
      <div class="wx-general-info-12">Roster Rules</div>
      <div class="wx-feature-gate-7">
        <span :style="{ background: store.allowDuplicateNumbers ? '#fdecea' : '#f1f1f3', color: store.allowDuplicateNumbers ? '#e1251b' : '#6b6b72' }" class="wx-step1-basics-14"><IconUsers :size="20" /></span>
        <div class="wx-step1-basics-15">
          <div class="wx-general-info-43">Allow Duplicate Numbers</div>
          <div class="wx-step1-basics-17">
            {{ store.allowDuplicateNumbers
              ? "Multiple players can share the same jersey number."
              : "Each jersey number must be unique across the roster." }}
          </div>
        </div>
        <span :style="{ background: store.allowDuplicateNumbers ? '#e7f5ed' : '#f1f1f3', color: store.allowDuplicateNumbers ? '#1f9d55' : '#6b6b72' }" class="wx-general-info-13">{{ store.allowDuplicateNumbers ? "Allowed" : "Blocked" }}</span>
      </div>
    </div>
    <NumberSelectionCard :store="store" :on-update-store="onUpdateStore" :on-toast="(m) => (toast = m)" />
  </template>

  <template v-if="section === 'distribution' || section === 'all'">
    <!-- Store Distribution Model — view only (edit in modal) -->
    <div :style="{ marginTop: section === 'distribution' ? '0' : '24px' }">
      <DetailCard title="Store distribution model" :on-edit="() => (editing = 'distribution')">
        <div class="wx-edit-shipping-tax-modal-2">
          <span class="wx-roster-manager-strip-2"><component :is="distModel.icon" :size="20" /></span>
          <div class="wx-store-select-row-3">
            <div class="wx-branding-panel-2">
              <span class="wx-general-info-44">{{ distModel.title }}</span>
              <span v-if="distModel.badge" class="wx-general-info-45">{{ distModel.badge }}</span>
            </div>
            <div class="wx-step1-basics-17">{{ distModel.desc }}</div>
          </div>
        </div>
      </DetailCard>
    </div>

    <!-- League / Team Manager — horizontal card (figma Settings-tab reference) -->
    <div class="wx-step1-basics-7">
      <DetailCard :title="store.storeType === 'league' ? 'League manager information' : 'Team manager information'" :on-edit="() => (editing = 'shipping')">
        <div class="wx-general-info-46">
          <DetailField label="Name" :value="store.shipName" />
          <div>
            <div class="wx-general-info-47">Street Address</div>
            <div class="wx-general-info-48">
              {{ store.shipStreet ? store.shipStreet + (store.shipApt ? `, ${store.shipApt}` : "") : "—" }}
              <div v-if="store.shipCity || store.shipState || store.shipZip">{{ [store.shipCity, [store.shipState, store.shipZip].filter(Boolean).join(" ")].filter(Boolean).join(", ") }}</div>
            </div>
          </div>
          <DetailField label="Phone Number" :value="store.phone ? `🇺🇸 +1 ${store.phone}` : '—'" />
          <DetailField label="Email" :value="store.email" />
          <div>
            <div class="wx-general-info-47">Contact Preference</div>
            <div class="wx-loading-overlay-2">
              <span v-for="ch in ['Email', 'Phone']" :key="ch" :style="{ background: (store.contactPref || '').toLowerCase().includes(ch.toLowerCase()) ? '#0e0e10' : '#f1f1f3', color: (store.contactPref || '').toLowerCase().includes(ch.toLowerCase()) ? '#fff' : '#6b6b72' }" class="wx-general-info-13">{{ ch }}</span>
            </div>
          </div>
        </div>
      </DetailCard>
    </div>

    <!-- 2.2 — Team Manager Access (store-level portal invites) -->
    <div class="wx-general-info-49">
      <TMAccessSection :store="store" />
    </div>

    <!-- Team Manager & Freight Mapping — gated: League store + Group Coach Freight -->
    <TeamManagerMapping v-if="(store.storeType === 'league') && ((store.distributionModel || 'coach') === 'coach') && org" :store="store" :org="org" :set-org="setOrg" :focus="managerFocus" />
  </template>

  <!-- Close store confirm (reversible) -->
  <Modal :open="confirmClose" :on-close="() => (confirmClose = false)" :width="460">
    <div class="wx-archive-store-modal-1">
      <h2 class="wx-archive-store-modal-4">Close this store?</h2>
      <p class="wx-general-info-50">
        Buyers won't be able to place new orders while the store is closed. Existing orders are unaffected, and you can re-open the store at any time.
      </p>
    </div>
    <div class="wx-archive-store-modal-8">
      <Button variant="secondary" @click="confirmClose = false">Cancel</Button>
      <Button variant="primary" @click="onUpdateStore && onUpdateStore({ status: 'closed', live: false }); confirmClose = false; toast = 'Store closed';">Close Store</Button>
    </div>
  </Modal>

  <!-- Archive confirm (destructive, owner-only) -->
  <Modal :open="confirmArchive" :on-close="() => (confirmArchive = false)" :width="480">
    <div class="wx-archive-store-modal-1">
      <div class="wx-archive-store-modal-2">
        <span class="wx-archive-store-modal-3">
          <IconAlert :size="19" :style="{ strokeWidth: 2.2 }" />
        </span>
        <h2 class="wx-archive-store-modal-4">Archive {{ store.teamName || store.storeTitle }}?</h2>
      </div>
      <p class="wx-archive-store-modal-5">Archiving a store will:</p>
      <ul class="wx-archive-store-modal-6">
        <li>Hide the storefront from all buyers immediately</li>
        <li>Stop all new orders and close any active ordering window</li>
        <li>Remove it from your active stores list</li>
      </ul>
      <p class="wx-archive-store-modal-7">Order history and reports are retained. This can be undone by support.</p>
    </div>
    <div class="wx-archive-store-modal-8">
      <Button variant="secondary" @click="confirmArchive = false">Cancel</Button>
      <button @click="onUpdateStore && onUpdateStore({ status: 'archived', live: false, archived: true }); confirmArchive = false; toast = 'Store archived';" class="wx-archive-store-modal-9">
        <IconTrash :size="14" :style="{ strokeWidth: 2.2 }" /> Archive Store
      </button>
    </div>
  </Modal>

  <EditStoreDetailsModal :open="editing === 'details'" :store="store" :on-close="() => (editing = null)" :on-save="save" :accent="store.primaryColor || '#e1251b'" />
  <EditDistributionModelModal :open="editing === 'distribution'" :store="store" :on-close="() => (editing = null)" :on-save="save" :accent="store.primaryColor || '#e1251b'" />
  <EditStoreScheduleModal :open="editing === 'schedule'" :store="store" :on-close="() => (editing = null)" :on-save="save" />
  <EditShippingTaxModal :open="editing === 'shipping'" :store="store" :on-close="() => (editing = null)" :on-save="save" />
  <Toast :message="toast" :on-done="() => (toast = null)" />
</template>

<script>
// Vue conversion of GeneralInfo (workspace asset 19) — the Settings tab's
// detail sections: store details, schedule & status (#10, Epics C–E), team &
// roster rules, distribution model + manager info, and the confirm modals.
// The `_Unused_TabPlaceholder` component that follows it in the original is
// dead code — not carried.
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import Toast from "../Toast.vue";
import { IconDollar, IconMail, IconPhone, IconEdit, IconClock, IconUnlock, IconLock, IconTrash, IconUsers, IconAlert } from "../icons.js";
import IconTemplateGrid from "../create-store/IconTemplateGrid.vue";
import { SHIPPING_MODELS, SALESPEOPLE, SERVICE_CONTACT } from "../wizard/wizard-shared.js";
import { formatStoreDate } from "../dashboard/rep-shared.js";
import DetailCard from "./DetailCard.vue";
import DetailRow from "./DetailRow.vue";
import DetailField from "./DetailField.vue";
import NumberSelectionCard from "./NumberSelectionCard.vue";
import RepeatingCloseBlock from "./RepeatingCloseBlock.vue";
import TMAccessSection from "./TMAccessSection.vue";
import OrderWindowScheduler from "../roster/OrderWindowScheduler.vue";
import TeamManagerMapping from "../roster/TeamManagerMapping.vue";
import EditStoreDetailsModal from "../settings-modals/EditStoreDetailsModal.vue";
import EditDistributionModelModal from "../settings-modals/EditDistributionModelModal.vue";
import EditStoreScheduleModal from "../settings-modals/EditStoreScheduleModal.vue";
import EditShippingTaxModal from "../settings-modals/EditShippingTaxModal.vue";

export default {
  name: "WxGeneralInfo",
  components: { Modal, Button, Toast, IconDollar, IconMail, IconPhone, IconEdit, IconClock, IconUnlock, IconLock, IconTrash, IconUsers, IconAlert, IconTemplateGrid, DetailCard, DetailRow, DetailField, NumberSelectionCard, RepeatingCloseBlock, TMAccessSection, OrderWindowScheduler, TeamManagerMapping, EditStoreDetailsModal, EditDistributionModelModal, EditStoreScheduleModal, EditShippingTaxModal },
  props: { store: {}, onUpdateStore: {}, org: {}, setOrg: {}, managerFocus: {}, section: { default: "all" }, onCreateTemplate: {} },
  data() {
    return {
      editing: null,
      toast: null,
      confirmClose: false,
      confirmArchive: false,
      // #10 — store status + ordering-window math (Detail tab, Epics C–E).
      today: new Date("2026-06-04"),
    };
  },
  computed: {
    closed() { return this.store.status === "closed"; },
    archived() { return this.store.status === "archived"; },
    isSetWindow() { return this.store.storeOpenMode !== "stay-open" && (this.store.storeOpenStart || this.store.storeOpenEnd); },
    wStart() { return new Date(this.store.storeOpenStart || "2026-01-01"); },
    wEnd() { return new Date(this.store.storeOpenEnd || "2026-12-31"); },
    wTotal() { return Math.max((this.wEnd - this.wStart) / 86400000, 1); },
    wElapsed() { return Math.min(Math.max((this.today - this.wStart) / 86400000, 0), this.wTotal); },
    wPct() { return Math.round((this.wElapsed / this.wTotal) * 100); },
    daysLeft() { return Math.max(Math.round((this.wEnd - this.today) / 86400000), 0); },
    raised() { return this.store.revenue || 0; },
    // Mirror the Overview "Active Ordering Windows" row treatment (Epic E).
    winUrgent() { return !this.closed && this.daysLeft <= 7; },
    winMono() { return (this.store.teamName || this.store.storeTitle || "T").slice(0, 2).toUpperCase(); },
    winColor() { return this.store.teamColors?.[0] || "#1d3a8a"; },
    emLabel() { return this.store.contactEmailMode === "salesperson" ? "Salesperson Email" : this.store.contactEmailMode === "custom" ? "Custom Email" : "Service Email"; },
    emVal() {
      return this.store.contactEmailMode === "salesperson"
        ? ((SALESPEOPLE.find((s) => s.value === this.store.contactEmailSalesperson) || {}).email || "—")
        : this.store.contactEmailMode === "custom" ? (this.store.contactEmailCustom || "—") : SERVICE_CONTACT.email;
    },
    phLabel() { return this.store.contactPhoneMode === "salesperson" ? "Salesperson Phone" : this.store.contactPhoneMode === "custom" ? "Custom Phone" : "Service Phone"; },
    phVal() {
      return this.store.contactPhoneMode === "salesperson"
        ? ((SALESPEOPLE.find((s) => s.value === this.store.contactPhoneSalesperson) || {}).phone || "—")
        : this.store.contactPhoneMode === "custom" ? (this.store.contactPhoneCustom || "—") : SERVICE_CONTACT.phone;
    },
    distModel() { return SHIPPING_MODELS.find((x) => x.key === (this.store.distributionModel || "coach")) || SHIPPING_MODELS[0]; },
  },
  methods: {
    formatStoreDate,
    save(patch) {
      this.onUpdateStore && this.onUpdateStore(patch);
      this.editing = null;
      this.toast = "Changes saved";
    },
  },
};
</script>
