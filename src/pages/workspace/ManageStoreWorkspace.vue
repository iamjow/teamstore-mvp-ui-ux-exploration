<template>
  <div class="wx-manage-store-workspace-1">
    <StoreWorkspaceBar
      :store="store"
      :live-stores="liveStores"
      :on-view-store="onViewStore"
      :on-set-status="onSetStatus"
      :on-switch-store="onSwitchStore"
      :on-back="onBack"
      :on-create-template="onCreateTemplate"
      :read-only="readOnly" />
    <div v-if="readOnly" class="wx-manage-store-workspace-2">
      <span class="wx-manage-store-workspace-3">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="4" rx="1" /><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8" /><path d="M10 12h4" />
        </svg>
      </span>
      <div class="wx-manage-store-workspace-4">
        <div class="wx-manage-store-workspace-5">This store is archived — read-only</div>
        <div class="wx-manage-store-workspace-6">
          Order history and reports are retained as a record. Restore this store from My Account to make changes again — restoring is a managing-rep action.
        </div>
      </div>
    </div>
    <Dashboard embedded v-bind="$props" />
  </div>
</template>

<script>
// Vue conversion of ManageStoreWorkspace (workspace asset 6) — wrapper: the
// workspace bar + (read-only banner) + embedded Dashboard. React's
// `{...props}` spread onto Dashboard becomes v-bind="$props".
import StoreWorkspaceBar from "../../components/workspace/store-workspace/StoreWorkspaceBar.vue";
import Dashboard from "./Dashboard.vue";

export default {
  name: "WxManageStoreWorkspace",
  components: { StoreWorkspaceBar, Dashboard },
  props: { store: {}, onBack: {}, onCustomize: {}, initialTab: {}, onProductsChange: {}, simulateOrders: {}, liveStores: {}, onLaunch: {}, onSwitchStore: {}, onSetStatus: {}, onViewStore: {}, onUpdateStore: {}, onCreateTemplate: {}, readOnly: { type: Boolean, default: false } },
};
</script>
