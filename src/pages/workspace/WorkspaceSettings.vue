<template>
  <div class="wx-manage-store-workspace-4">
    <div class="wx-workspace-settings-1">
      <div class="wx-workspace-settings-2">
        <h2 data-screen-label="Workspace Settings" class="wx-workspace-settings-3">Workspace Settings</h2>
        <div class="wx-workspace-settings-4">Applies across every store on your workspace. Store-specific settings live in each store's Settings tab.</div>
      </div>
      <div class="wx-dashboard-5">
        <SectionSideNav :items="items" :value="section" :on-change="(v) => (section = v)" />
        <div class="wx-workspace-settings-5">
          <EmailsSection v-if="section === 'emails'" />
          <CategoriesSection v-if="section === 'categories'" :stores="stores" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of WorkspaceSettings (workspace asset 28) — workspace-level
// settings screen, one step above stores.
import SectionSideNav from "../../components/workspace/settings/SectionSideNav.vue";
import EmailsSection from "../../components/workspace/settings/EmailsSection.vue";
import CategoriesSection from "../../components/workspace/settings/CategoriesSection.vue";

export default {
  name: "WxWorkspaceSettings",
  components: { SectionSideNav, EmailsSection, CategoriesSection },
  props: { stores: {} },
  data() {
    return {
      section: "emails",
      items: [
        { id: "emails", label: "Emails", desc: "Transactional email templates" },
        { id: "categories", label: "Product Categories", desc: "Categories & subcategories" },
      ],
    };
  },
};
</script>
