<template>
  <template v-if="isAccessScreen">
    <div v-if="screen === 'gate'" class="wx-app-1">
      <TeamStoresHeader
        active=""
        :on-change="() => {}"
        :account-name="accountName"
        :on-account="goLanding"
        :on-go-landing="goLanding"
      />
      <div class="wx-app-2">
        <FeatureGate
          embedded
          :on-apply="() => (screen = 'access-form')"
          :on-bypass="() => unlockFromGate('Verified — welcome to Team Stores')"
          :on-back="goLanding"
        />
      </div>
    </div>
    <AccessApplyForm
      v-if="screen === 'access-form'"
      :on-submit="() => (screen = 'stripe-verify')"
      :on-cancel="goLanding"
    />
    <StripeVerifying
      v-if="screen === 'stripe-verify'"
      :on-done="() => unlockFromGate('Verified with Stripe — welcome to Team Stores')"
    />
    <AccessPending
      v-if="screen === 'access-pending'"
      email="jane@prolook.com"
      :on-approve="() => unlockFromGate('Access approved — welcome to Team Stores')"
      :on-back="goLanding"
    />
    <Toast :message="toast" :on-done="() => (toast = null)" />
  </template>
  <div v-else class="wx-app-3">
    <TeamManagerPortal v-if="portalView" :invite="portalView.invite" :store="portalView.store" :on-exit="() => (portalView = null)" />
    <UtilityBar v-if="!inEditor && !showSubTabs" />
    <PlatformVaultOverlay />
    <GlobalHeader v-if="!inEditor && !showSubTabs" :active="headerActive" :on-navigate="(id) => guardNav(() => onNavigate(id))" :hide-account-cart="showSubTabs" />
    <TeamStoresHeader
      v-if="showSubTabs"
      :active="activeSubTab"
      :on-change="(id) => guardNav(() => onTabChange(id))"
      :account-name="accountName"
      :on-account="goAccount"
      :on-go-landing="goLandingGuarded"
    />
    <div :key="screen" :style="{ minHeight: inEditor ? '100vh' : 'calc(100vh - 114px)' }" class="wx-app-4">
      <ProlookHome v-if="screen === 'home'" :on-shop-team-stores="goTeamStores" />
      <TeamStoresPortal
        v-if="screen === 'portal'"
        :on-enter="enterFromPortal"
        :headline-key="tweaks.portalHeadline"
        :hero-variant="tweaks.portalHero"
        :cta-label="tweaks.portalCta === 'dashboard' ? 'Go to Dashboard' : 'Enter Store Manager'"
        :cta-color="tweaks.portalCtaColor"
      />
      <PlatformVaultPage v-if="screen === 'vault'" :on-start-store="vaultStartStore" />
      <OverviewDashboard
        v-if="screen === 'overview'"
        :is-empty="tweaks.overviewEmpty || tweaks.zeroState"
        :stores="activeStores"
        :leagues="leagues"
        :on-manage-store="manageStoreFromOverview"
        :on-go-stores="goStores"
        :on-view-orders="viewOrders"
        :on-add="goCreate"
      />
      <OrdersOverview
        v-if="screen === 'orders'"
        :stores="stores"
        :on-back="ordersBack"
      />
      <LeaguesGrid
        v-if="screen === 'leagues'"
        :leagues="leagues"
        :stores="stores"
        :on-open-league="openLeague"
        :on-add-league="() => (showLeagueModal = true)"
      />
      <EmptyState v-if="screen === 'empty'" :on-create="goCreate" />
      <WorkspaceSettings v-if="screen === 'wsettings'" :stores="stores" />
      <AccountProfile
        v-if="screen === 'account'"
        :on-edit-profile="accountEditProfile"
        :on-toast="(m) => (toast = m)"
        :archived-stores="archivedStores"
        :on-manage-store="accountManageStore"
        :on-unarchive="(id) => (restoreTargetId = id)"
        :on-create-template="(s) => (createTplStore = s)"
      />
      <StoreList
        v-if="screen === 'list'"
        :stores="activeStores"
        :zero-state="tweaks.zeroState"
        :on-add="goCreate"
        :on-add-league="() => (showLeagueModal = true)"
        :on-add-group="() => (showGroupModal = true)"
        :on-manage="listManage"
        :on-archive="(id) => (archiveTargetId = id)"
        :on-create-template="(s) => (createTplStore = s)"
        :leagues="leagues"
        :active-league-id="activeLeagueId"
        :on-select-league="selectLeague"
        :active-group-id="activeGroupId"
        :on-open-group="(gid) => (activeGroupId = gid)"
        :on-close-group="() => (activeGroupId = null)"
        :on-open-settings="() => (screen = 'league-settings')"
        :on-back-to-leagues="goLeagues"
      />
      <LeagueSettings
        v-if="screen === 'league-settings'"
        :league="leagues.find((l) => l.id === activeLeagueId)"
        :on-back="() => (screen = 'list')"
        :on-save="handleUpdateLeague"
        :on-delete="handleDeleteLeague"
        :on-toast="(m) => (toast = m)"
      />
      <CreateForm
        v-if="screen === 'form'"
        :on-cancel="handleCancel"
        :on-submit="handleFormSubmit"
        :preset-data="presetData"
        :accent="tweaks.wizardAccent === 'navy' ? '#1d3a8a' : '#e1251b'"
        :athletes="tweaks.wizardAthletes || 30"
        :template-mode="templateMode"
      />
      <TemplateWorkspace
        v-if="screen === 'template'"
        :preset-data="presetData"
        :layout="tweaks.templateLayout || 'sidebar'"
        :accent="tweaks.wizardAccent === 'navy' ? '#1d3a8a' : '#e1251b'"
        :on-cancel="handleCancel"
        :on-continue="templateContinue"
      />
      <TemplateRepository
        v-if="screen === 'template-repo'"
        :user-templates="userTemplates"
        :accent="tweaks.wizardAccent === 'navy' ? '#1d3a8a' : '#e1251b'"
        :on-cancel="handleCancel"
        :on-pick-curated="repoPickCurated"
        :on-pick-user="repoPickUser"
      />
      <div v-if="screen === 'loading'" class="wx-app-5" />
      <ManageStoreWorkspace
        v-if="screen === 'dashboard' && activeStore"
        :store="activeStore"
        :read-only="!!activeStore.archived"
        :on-back="goStores"
        :on-customize="() => (screen = 'customizer')"
        :initial-tab="dashboardTab"
        :live-stores="stores.filter((s) => s.live)"
        :on-launch="handleLaunch"
        :on-set-status="handleSetStatus"
        :on-view-store="handleViewStore"
        :on-switch-store="dashSwitchStore"
        :on-products-change="(changes) => updateStore(activeStore.id, changes)"
        :on-update-store="(patch) => updateStore(activeStore.id, patch)"
        :on-create-template="(s) => (createTplStore = s)"
      />
      <Customizer
        v-if="screen === 'customizer' && activeStore"
        :store-sport="activeStore.sport"
        :on-close="() => (screen = 'dashboard')"
        :on-pick="customizerPick"
      />
      <MyCarts
        v-if="screen === 'my-carts'"
        :stores="stores"
        :active-store-id="activeStoreId"
        :on-close="() => (screen = 'dashboard')"
        :on-load-cart="cartsLoad"
        :on-add-to-store="cartsAddToStore"
      />
      <SavedDesigns
        v-if="screen === 'saved-designs'"
        :stores="stores"
        :active-store-id="activeStoreId"
        :on-close="() => (screen = 'dashboard')"
        :store-team-name="activeStore ? activeStore.teamName : undefined"
        :on-add-to-store="designsAddToStore"
      />
    </div>

    <SalesTaxModal :open="showTaxModal" :on-close="() => (showTaxModal = false)" :on-confirm="handleTaxConfirm" />
    <CancelConfirmModal :open="showCancelModal" :on-close="cancelModalClose" :on-confirm="confirmCancel" />
    <CreateTemplateModal
      :open="!!createTplStore"
      :store="createTplStore"
      :accent="tweaks.wizardAccent === 'navy' ? '#1d3a8a' : '#e1251b'"
      :on-close="() => (createTplStore = null)"
      :on-save="handleSaveTemplate"
    />
    <StoreTemplateInterstitial
      :open="showTemplateModal"
      :accent="tweaks.wizardAccent === 'navy' ? '#1d3a8a' : '#e1251b'"
      :on-close="() => (showTemplateModal = false)"
      :on-scratch="interstitialScratch"
      :on-template="interstitialTemplate"
    />
    <CreateLeagueModal
      :open="showLeagueModal"
      :stores="stores"
      :on-close="() => (showLeagueModal = false)"
      :on-create="handleCreateLeague"
    />
    <CreateGroupModal
      :open="showGroupModal"
      :league="leagues.find((l) => l.id === activeLeagueId)"
      :stores="stores"
      :on-close="() => (showGroupModal = false)"
      :on-create="handleCreateGroup"
    />
    <LoadingOverlay :visible="screen === 'loading'" />
    <ArchiveStoreModal
      :open="!!archiveTargetStore"
      :store="archiveTargetStore"
      :on-close="() => (archiveTargetId = null)"
      :on-confirm="archiveConfirm"
    />
    <RestoreStoreModal
      :open="!!restoreTargetStore"
      :store="restoreTargetStore"
      :on-close="() => (restoreTargetId = null)"
      :on-confirm="restoreConfirm"
    />
    <Toast :message="toast" :on-done="() => (toast = null)" />

    <OnboardingChecklist
      :run="tourRun"
      :store="activeStore"
      :screen="screen"
      :accent="tweaks.checklistAccent"
      :position="tweaks.checklistPosition"
      :on-step-action="handleChecklistStep"
      :on-dismiss="endTour"
      :on-complete="() => persistFirstStore(false)"
    />

    <WelcomeSSOModal
      :open="showWelcome"
      :origin-id="ssoOriginId"
      :multi-brand="tweaks.ssoMultiBrand"
      :on-confirm="confirmWelcome"
    />
  </div>
</template>

<script>
// Vue conversion of the THIRD-PARTY INTEGRATION workspace App root
// (workspace-app-integrated.jsx) — the screen state machine mounted by the
// .dc.html shell, with the Product Vault nav/screen/overlay deltas folded in. Screen flow, guarded nav,
// store/league state, onboarding tour wiring and the window bridges
// (__openMyCarts, __openSavedDesigns, __openTmPortal) are carried verbatim.
// The no-deps React effect that re-registers __openMyCarts/__openSavedDesigns
// on every render maps to mounted() + updated().
import UtilityBar from "../../components/workspace/UtilityBar.vue";
import GlobalHeader from "../../components/workspace/GlobalHeader.vue";
import TeamStoresHeader from "../../components/workspace/TeamStoresHeader.vue";
import Toast from "../../components/workspace/Toast.vue";
import { CUSTOMIZER_BRANDS } from "../../components/workspace/icons.js";
import { recordStoreVisit } from "../../components/workspace/overview/visits.js";
import { blocksToCuratedProducts } from "../../components/workspace/create-store/template-shared.js";
import FeatureGate from "./access/FeatureGate.vue";
import AccessApplyForm from "./access/AccessApplyForm.vue";
import AccessPending from "./access/AccessPending.vue";
import StripeVerifying from "./access/StripeVerifying.vue";
import ProlookHome from "./ProlookHome.vue";
import TeamStoresPortal from "./portal/TeamStoresPortal.vue";
import OverviewDashboard from "./OverviewDashboard.vue";
import OrdersOverview from "./OrdersOverview.vue";
import LeaguesGrid from "./LeaguesGrid.vue";
import EmptyState from "./EmptyState.vue";
import WorkspaceSettings from "./WorkspaceSettings.vue";
import AccountProfile, { ACCOUNT_PROFILE } from "./AccountProfile.vue";
import StoreList from "./StoreList.vue";
import LeagueSettings from "./LeagueSettings.vue";
import CreateForm from "./CreateForm.vue";
import TemplateWorkspace from "./TemplateWorkspace.vue";
import TemplateRepository from "./TemplateRepository.vue";
import ManageStoreWorkspace from "./ManageStoreWorkspace.vue";
import Customizer from "./Customizer.vue";
import MyCarts from "./MyCarts.vue";
import SavedDesigns from "./SavedDesigns.vue";
import TeamManagerPortal from "./TeamManagerPortal.vue";
import SalesTaxModal from "../../components/workspace/modals/SalesTaxModal.vue";
import CancelConfirmModal from "../../components/workspace/modals/CancelConfirmModal.vue";
import CreateTemplateModal from "../../components/workspace/modals/CreateTemplateModal.vue";
import StoreTemplateInterstitial from "../../components/workspace/modals/StoreTemplateInterstitial.vue";
import CreateLeagueModal from "../../components/workspace/leagues/CreateLeagueModal.vue";
import CreateGroupModal from "../../components/workspace/leagues/CreateGroupModal.vue";
import LoadingOverlay from "../../components/workspace/modals/LoadingOverlay.vue";
import ArchiveStoreModal from "../../components/workspace/modals/ArchiveStoreModal.vue";
import RestoreStoreModal from "../../components/workspace/modals/RestoreStoreModal.vue";
import OnboardingChecklist from "../../components/workspace/checklist/OnboardingChecklist.vue";
import WelcomeSSOModal from "../../components/workspace/modals/WelcomeSSOModal.vue";
import PlatformVaultPage from "../../components/workspace/vault/PlatformVaultPage.vue";
import PlatformVaultOverlay from "../../components/workspace/vault/PlatformVaultOverlay.vue";
import { WORKSPACE_CONFIG, makePrefill, makeSeededStores, makeSampleLeagues, loadUserTemplates, saveUserTemplates } from "./workspace-seeds-integrated.js";

export default {
  name: "WorkspaceAppIntegrated",
  components: {
    UtilityBar, GlobalHeader, TeamStoresHeader, Toast,
    FeatureGate, AccessApplyForm, AccessPending, StripeVerifying,
    ProlookHome, TeamStoresPortal, OverviewDashboard, OrdersOverview, LeaguesGrid,
    EmptyState, WorkspaceSettings, AccountProfile, StoreList, LeagueSettings,
    CreateForm, TemplateWorkspace, TemplateRepository, ManageStoreWorkspace,
    Customizer, MyCarts, SavedDesigns, TeamManagerPortal,
    SalesTaxModal, CancelConfirmModal, CreateTemplateModal, StoreTemplateInterstitial,
    CreateLeagueModal, CreateGroupModal, LoadingOverlay, ArchiveStoreModal,
    RestoreStoreModal, OnboardingChecklist, WelcomeSSOModal, PlatformVaultPage, PlatformVaultOverlay,
  },
  data() {
    const tweaks = WORKSPACE_CONFIG;
    // State machine: overview | gate | list | leagues | empty | form | loading | dashboard | customizer
    // The Team Stores landing page is the entry point; reps arrive already on Overview.
    // A signed-in rep whose dealership has no access is handed off from the landing
    // page with ?access=none and lands straight on the business-details form.
    let screen = "overview";
    try { if (new URLSearchParams(window.location.search).get("access") === "none") screen = "access-form"; } catch (e) {}
    // Auto-sign-in welcome: originating brand comes from the ?brand= hand-off param
    // (falls back to the tweak). Interrupts the first overview landing per session.
    let ssoOriginId = null;
    try { const b = new URLSearchParams(window.location.search).get("brand"); if (b && CUSTOMIZER_BRANDS[b]) ssoOriginId = b; } catch (e) {}
    if (!ssoOriginId) ssoOriginId = tweaks.ssoOriginBrand || "prolook";
    // is_first_store: global flag. The guided tour runs only while it's true; it
    // flips permanently to false once the tour is dismissed or completed.
    let isFirstStore = true;
    try { isFirstStore = localStorage.getItem("prolook_is_first_store") !== "false"; } catch (e) {}
    return {
      tweaks,
      screen,
      navTab: "overview",
      ssoOriginId,
      showWelcome: false,
      primaryBrand: ssoOriginId, // set by confirmWelcome; unused elsewhere in the original
      // Session grant: a no-access user who passes the splash unlocks Team Stores
      // for the rest of the session.
      gatePassed: false,
      showTaxModal: false,
      showCancelModal: false,
      pendingNav: null,
      pendingData: null,
      stores: makeSeededStores(),
      activeStoreId: null,
      toast: null,
      presetData: null,
      portalView: null, // TM portal preview (2.1)
      showTemplateModal: false,
      templateMode: false,
      dashboardTab: "general",
      leagues: makeSampleLeagues(),
      activeLeagueId: null,
      activeGroupId: null,
      showLeagueModal: false,
      showGroupModal: false,
      userTemplates: loadUserTemplates(),
      createTplStore: null,
      isFirstStore,
      tourRun: false,
      // Archive confirmation triggered from a store card's actions menu.
      archiveTargetId: null,
      // Restore confirmation triggered from the My Account archived-stores list.
      restoreTargetId: null,
      // Unused in render but declared in the original.
      TEAM_STORES_SCREENS: ["gate", "access-form", "access-pending", "stripe-verify", "portal", "overview", "orders", "list", "leagues", "league-settings", "empty", "form", "template", "loading", "account"],
    };
  },
  computed: {
    accountName() { return `${ACCOUNT_PROFILE.firstName} ${ACCOUNT_PROFILE.lastName}`; },
    archiveTargetStore() { return this.stores.find((s) => s.id === this.archiveTargetId); },
    restoreTargetStore() { return this.stores.find((s) => s.id === this.restoreTargetId); },
    activeStores() { return this.stores.filter((s) => !s.archived); },
    archivedStores() { return this.stores.filter((s) => s.archived); },
    activeStore() { return this.stores.find((s) => s.id === this.activeStoreId); },
    sidebarTeams() {
      return this.stores.map((s) => ({
        id: s.id,
        name: s.teamName || s.storeTitle,
        color: s.teamColors?.[0] || "#e1251b",
        initial: (s.teamName || s.storeTitle || "T")[0],
      }));
    },
    canAccessStores() { return this.tweaks.hasStoreAccess || this.gatePassed || this.tweaks.bypassGate; },
    // ─── No-access flow short-circuit ───
    // The gate, the application form, and the manual-review pending state are
    // full-viewport standalone pages (no prolook.com shell) — they sit BETWEEN
    // the brand site and the tools.
    isAccessScreen() { return this.screen === "gate" || this.screen === "access-form" || this.screen === "access-pending" || this.screen === "stripe-verify"; },
    // Store-editor screens drop the storefront chrome entirely.
    inEditor() { return this.screen === "dashboard" || this.screen === "customizer"; },
    headerActive() { return this.inEditor ? "none" : (this.screen === "home" ? "none" : "team-stores"); },
    showSubTabs() {
      return !this.inEditor && (this.screen === "wsettings" || this.screen === "vault" || this.screen === "overview" || this.screen === "orders" || this.screen === "leagues" || this.screen === "empty" || this.screen === "account" || this.screen === "form" || this.screen === "template" || (this.screen === "list" && !this.activeLeagueId));
    },
    activeSubTab() {
      return this.screen === "wsettings" ? "wsettings" : this.screen === "vault" ? "vault" : (this.screen === "form" || this.screen === "template") ? "stores" : (this.screen === "account" ? "account" : ((this.screen === "overview" || this.screen === "orders") ? "overview" : (this.screen === "leagues" ? "leagues" : "stores")));
    },
    topLevelStoreCount() { return this.stores.filter((s) => s.kind !== "fan").length; },
    inCreateFlow() { return this.screen === "form" || this.screen === "template" || this.screen === "template-repo"; },
  },
  mounted() {
    // expose a global so deep components can route here without prop-drilling
    this.registerCartGlobals();
    window.__openTmPortal = (inv, st) => { this.portalView = { invite: inv, store: st }; };
    if (this.tweaks.ssoWelcome) {
      let seen = false;
      try { seen = sessionStorage.getItem("ts_sso_welcomed") === "1"; } catch (e) {}
      if (!seen) this.showWelcome = true;
    }
  },
  updated() {
    // React re-registers these on every render (no-deps effect).
    this.registerCartGlobals();
  },
  beforeUnmount() {
    delete window.__openMyCarts;
    delete window.__openSavedDesigns;
    delete window.__openTmPortal;
  },
  methods: {
    registerCartGlobals() {
      window.__openMyCarts = () => { this.screen = "my-carts"; };
      window.__openSavedDesigns = () => { this.screen = "saved-designs"; };
    },
    confirmWelcome(chosen) {
      this.primaryBrand = chosen || this.ssoOriginId;
      this.showWelcome = false;
      try { sessionStorage.setItem("ts_sso_welcomed", "1"); } catch (e) {}
    },
    persistFirstStore(v) {
      this.isFirstStore = v;
      try { localStorage.setItem("prolook_is_first_store", v ? "true" : "false"); } catch (e) {}
    },
    endTour() { this.tourRun = false; this.persistFirstStore(false); },
    // Route a checklist step to the feature that completes it.
    handleChecklistStep(stepId) {
      this.screen = "dashboard";
      if (stepId === "product-added" || stepId === "product-published") {
        this.dashboardTab = "products";
        setTimeout(() => window.__goToDashTab && window.__goToDashTab("products"), 30);
      } else if (stepId === "roster") {
        this.dashboardTab = "roster";
        setTimeout(() => window.__goToDashTab && window.__goToDashTab("roster"), 30);
      } else if (stepId === "launch") {
        this.dashboardTab = "general";
        setTimeout(() => { window.__goToDashTab && window.__goToDashTab("general"); window.__openLaunchModal && window.__openLaunchModal(); }, 60);
      }
    },
    updateStore(id, patch) {
      this.stores = this.stores.map((s) => s.id === id ? { ...s, ...patch } : s);
    },
    handleLaunch(id) {
      this.updateStore(id, { live: true, status: "active" });
      this.toast = "Your store is now live";
      // Milestone 3 signal for the onboarding tour.
      window.dispatchEvent(new CustomEvent("tour:store-live"));
    },
    handleSetStatus(id, status) {
      this.updateStore(id, { status });
      this.toast = status === "hold" ? "Store put on hold" : "Store is active again";
    },
    handleViewStore(s) {
      this.toast = `Opening ${s.teamName || s.storeTitle} storefront…`;
    },
    addPendingToStore(storeId, pendingItems) {
      this.stores = this.stores.map((s) => {
        if (s.id !== storeId) return s;
        const withIds = pendingItems.map((p, i) => ({
          ...p,
          __pendingId: p.__pendingId || `pending-${Date.now()}-${i}-${Math.floor(Math.random() * 1e6)}`,
        }));
        return { ...s, pendingProducts: [...(s.pendingProducts || []), ...withIds] };
      });
    },
    goCreate() {
      this.presetData = makePrefill();
      this.templateMode = false;
      this.showTemplateModal = true;
    },
    // 1.1 — Vault multi-select → store creation at Step 1 with Step 2 pre-complete.
    vaultStartStore(items) {
      this.presetData = {
        ...makePrefill(),
        _fromVault: true,
        curatedProducts: items.map((v) => ({ id: "wv-" + v.id, srcId: v.id, title: v.title, subtitle: "From Vault · confirm pricing, setting & sizes", status: "draft", teamSetting: "fan-gear", rosters: [], photo: v.photo, letter: v.letter, brand: v.brand, source: v.source, sku: v.sku })),
      };
      this.templateMode = false;
      this.navTab = "stores";
      this.screen = "form";
    },
    handleCreateLeague(league) {
      // Normalize step-2 group names into group objects so they share a shape
      // with groups created later from inside the league via "Add Group".
      const groups = (league.groups || []).map((g, i) =>
        typeof g === "string"
          ? { id: "group-" + Date.now() + "-" + i, name: g, storeIds: [] }
          : g
      );
      this.leagues = [...this.leagues, {
        ...league,
        groups,
        location: league.location || "Perrisville, CA",
        avatarColor: "#1d3a8a",
        members: league.members || [
          { id: "m-owner", name: "Matt Passmore", email: "matt@prolook.com", role: "Owner", color: "#1f9d55" },
          { id: "m-admin", name: "Stevie Nicks", email: "stevie@prolook.com", role: "Admin", color: "#9a6a1e" },
          { id: "m-mgr", name: "George Lin", email: "george@prolook.com", role: "Manager", color: "#1d3a8a" },
        ],
      }];
      this.showLeagueModal = false;
      this.activeLeagueId = league.id;
      this.activeGroupId = null;
      this.screen = "list";
      this.toast = `League "${league.name}" created`;
    },
    handleCreateGroup(leagueId, group) {
      this.leagues = this.leagues.map((l) =>
        l.id === leagueId ? { ...l, groups: [...(l.groups || []), group] } : l
      );
      this.showGroupModal = false;
      this.toast = `Group "${group.name}" created`;
    },
    handleUpdateLeague(leagueId, patch, silent) {
      this.leagues = this.leagues.map((l) => l.id === leagueId ? { ...l, ...patch } : l);
    },
    handleDeleteLeague(leagueId) {
      this.leagues = this.leagues.filter((l) => l.id !== leagueId);
      this.activeLeagueId = null;
      this.activeGroupId = null;
      this.screen = "list";
      this.toast = "League deleted";
    },
    // The 6-step wizard collects compliance + tax in-flow (Step 4) and audits it
    // (Step 6), so deploying goes straight to the loading → finalize path. The
    // standalone SalesTaxModal is retained for the "form-tax" deep-link frame.
    handleFormSubmit(data) {
      this.pendingData = data;
      this.screen = "loading";
      setTimeout(() => this.finalizeStore(data), 1800);
    },
    handleTaxConfirm() {
      this.showTaxModal = false;
      this.screen = "loading";
      setTimeout(() => this.finalizeStore(this.pendingData), 1800);
    },
    finalizeStore(data) {
      const id = "store-" + Date.now();
      const newStore = {
        id, ...data,
        __fresh: true,
        ownership: "mine", // created by the active session user
        revenue: Math.round((Math.random() * 1200 + 200) * 100) / 100,
      };
      this.stores = [...this.stores, newStore];
      this.activeStoreId = id;
      this.dashboardTab = "general";
      this.screen = "dashboard";
      this.toast = "Store created successfully";
      // First-ever store → launch the contextual onboarding tour.
      if (this.isFirstStore) this.tourRun = true;
    },
    handleCancel() { this.showCancelModal = true; },
    handleSaveTemplate(tpl) {
      const next = [tpl, ...this.userTemplates];
      saveUserTemplates(next);
      this.userTemplates = next;
      this.createTplStore = null;
      this.toast = `"${tpl.name}" saved to your templates`;
    },
    confirmCancel() {
      this.showCancelModal = false;
      this.templateMode = false;
      if (this.pendingNav) { const fn = this.pendingNav; this.pendingNav = null; fn(); return; }
      this.screen = this.stores.length > 0 ? "list" : "empty";
    },
    // ─── prolook.com header navigation ───
    goTeamStores() {
      // Reps land straight on the Team Stores Overview (the standalone landing page replaced the portal).
      this.navTab = "overview"; this.activeLeagueId = null; this.activeGroupId = null; this.screen = "overview";
    },
    // Header items: Discover + the (unbuilt) Build menus return to the Overview.
    onNavigate(id) {
      if (id === "team-stores") this.goTeamStores();
      else this.screen = "overview";
    },
    // ─── Team Stores section sub-tabs (Overview / Stores / Leagues) ───
    onTabChange(id) {
      if (id === "overview") { this.navTab = "overview"; this.screen = "overview"; }
      else if (id === "stores") { this.navTab = "stores"; this.activeLeagueId = null; this.activeGroupId = null; this.screen = (this.tweaks.zeroState || this.stores.length) ? "list" : "empty"; }
      else if (id === "leagues") { this.navTab = "leagues"; this.activeLeagueId = null; this.activeGroupId = null; this.screen = "leagues"; }
      else if (id === "vault") { this.navTab = "vault"; this.screen = "vault"; }
      else if (id === "wsettings") { this.navTab = "wsettings"; this.activeLeagueId = null; this.activeGroupId = null; this.screen = "wsettings"; }
    },
    goStores() { this.onTabChange("stores"); },
    goLeagues() { this.onTabChange("leagues"); },
    unlockFromGate(msg) { this.gatePassed = true; this.navTab = "overview"; this.activeLeagueId = null; this.activeGroupId = null; this.screen = "overview"; this.toast = msg; },
    guardNav(fn) { if (this.inCreateFlow) { this.pendingNav = fn; this.showCancelModal = true; } else { fn(); } },
    goLanding() { window.location.href = encodeURI("index.html"); },
    goLandingGuarded() { this.guardNav(() => { window.location.href = encodeURI("index.html"); }); },
    goAccount() { this.guardNav(() => { this.navTab = "overview"; this.activeLeagueId = null; this.activeGroupId = null; this.screen = "account"; }); },
    enterFromPortal() {
      if (this.canAccessStores) { this.navTab = "overview"; this.screen = "overview"; } else { this.screen = "gate"; }
    },
    manageStoreFromOverview(id, tab) { recordStoreVisit(id); this.activeStoreId = id; this.dashboardTab = tab || "general"; this.screen = "dashboard"; },
    viewOrders() { this.navTab = "overview"; this.screen = "orders"; },
    ordersBack() { this.navTab = "overview"; this.screen = "overview"; },
    openLeague(id) { this.navTab = "leagues"; this.activeLeagueId = id; this.activeGroupId = null; this.screen = "list"; },
    accountEditProfile() {
      window.open("https://customizer.prolook.com/account", "_blank", "noopener");
      this.toast = "Opening Product Customizer account settings in a new tab…";
    },
    accountManageStore(id) { this.activeStoreId = id; this.dashboardTab = "general"; this.screen = "dashboard"; },
    listManage(id) { recordStoreVisit(id); this.activeStoreId = id; this.dashboardTab = "general"; this.screen = "dashboard"; },
    selectLeague(id) { this.activeLeagueId = id; this.activeGroupId = null; },
    templateContinue(preset) { this.presetData = preset; this.templateMode = true; this.screen = "form"; },
    repoPickCurated() { this.presetData = {}; this.screen = "template"; },
    repoPickUser(tpl) {
      this.presetData = {
        storeType: tpl.storeType,
        distributionModel: tpl.distributionModel,
        distributionFormat: "popup",
        curatedProducts: blocksToCuratedProducts(tpl.blocks),
        _fromUserTemplate: true,
        _templateName: tpl.name,
        _templateBlocks: tpl.blocks,
      };
      this.templateMode = true;
      this.screen = "form";
    },
    dashSwitchStore(id) { this.activeStoreId = id; this.screen = "dashboard"; },
    customizerPick(item) { this.screen = "dashboard"; this.toast = `Selected ${item.label} — opening Customizer 3.0…`; },
    cartsLoad(cart) { this.screen = "dashboard"; this.toast = `Loaded "${cart.name}" into the store`; },
    cartsAddToStore({ cart, store }) {
      // Build pending products from the cart (1-3 items for demo)
      const itemCount = Math.min(Math.max(cart.qty || 1, 1), 3);
      const items = Array.from({ length: itemCount }).map((_, i) => ({
        title: cart.name + (itemCount > 1 ? ` — Item ${i + 1}` : ""),
        subtitle: (store.teamName || store.storeTitle || "").toUpperCase(),
        source: "cart",
      }));
      this.addPendingToStore(store.id, items);
      this.activeStoreId = store.id;
      this.dashboardTab = "products";
      this.screen = "dashboard";
      this.toast = `Added "${cart.name}" — configure ${itemCount} item${itemCount > 1 ? "s" : ""} below`;
    },
    designsAddToStore({ design, store }) {
      this.addPendingToStore(store.id, [{
        title: design.title,
        subtitle: (store.teamName || store.storeTitle || "").toUpperCase(),
        source: "design",
        designPalette: design.palette,
      }]);
      this.activeStoreId = store.id;
      this.dashboardTab = "products";
      this.screen = "dashboard";
      this.toast = `Added "${design.title}" — configure pricing below`;
    },
    cancelModalClose() { this.showCancelModal = false; this.pendingNav = null; },
    interstitialScratch() { this.showTemplateModal = false; this.templateMode = false; this.presetData = {}; this.screen = "form"; },
    interstitialTemplate() { this.showTemplateModal = false; this.presetData = {}; this.screen = "template-repo"; },
    archiveConfirm() {
      this.updateStore(this.archiveTargetId, { status: "archived", live: false, archived: true });
      this.archiveTargetId = null;
      this.toast = "Store archived";
    },
    restoreConfirm() {
      this.updateStore(this.restoreTargetId, { status: "active", live: false, archived: false });
      this.restoreTargetId = null;
      this.toast = "Store restored — now a draft in your active stores";
    },
  },
};
</script>
