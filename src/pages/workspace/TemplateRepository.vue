<template>
  <div class="wx-template-repository-1">
    <!-- Header band -->
    <div class="wx-template-repository-2">
      <div class="wx-template-workspace-24">
        <div>
          <div class="wx-create-form-4">Team Store Setup</div>
          <h1 class="wx-create-form-5">Choose a Template</h1>
          <p class="wx-template-repository-3">
            Start from a curated system package or one of your organization's saved store blueprints. Branding is applied after you pick.
          </p>
        </div>
        <Button variant="ghost" @click="onCancel" :style="{ flexShrink: 0, marginTop: '8px' }">CANCEL</Button>
      </div>

      <!-- Tabs -->
      <div class="wx-template-repository-4">
        <button v-for="t in tabs" :key="t.key" @click="tab = t.key" :style="{ border: 0, fontSize: '14px', fontWeight: tab === t.key ? 800 : 600, color: tab === t.key ? '#0e0e10' : '#9a9aa1', borderBottom: `2.5px solid ${tab === t.key ? '#0e0e10' : 'transparent'}` }" class="wx-template-repository-5">
          {{ t.label }}
          <span :style="{ color: tab === t.key ? '#fff' : '#9a9aa1', background: tab === t.key ? '#0e0e10' : '#ececf0' }" class="wx-template-repository-6">{{ t.count }}</span>
        </button>
      </div>
    </div>

    <!-- Grid -->
    <div class="wx-template-repository-7">
      <div v-if="list.length === 0" class="wx-template-repository-8">
        <span class="wx-template-repository-9"><IconLayers :size="26" /></span>
        <div class="wx-template-repository-10">No saved templates yet</div>
        <div class="wx-template-repository-11">
          Open a live store and choose <strong class="wx-template-repository-12">Create Template</strong> from its menu to save a reusable blueprint here.
        </div>
      </div>
      <div v-else class="wx-template-repository-13">
        <TemplateSummaryCard v-for="tpl in list" :key="tpl.id" :tpl="tpl" :kind="tab === 'user' ? 'user' : 'curated'" :accent="accent"
          :on-select="() => tab === 'user' ? onPickUser && onPickUser(tpl) : onPickCurated && onPickCurated(tpl)" />
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of TemplateRepository (workspace asset 14) — the tabbed
// "Start with Template" repository.
import { CURATED_TEMPLATES } from "../../components/workspace/create-store/template-shared.js";
import { IconLayers } from "../../components/workspace/icons.js";
import Button from "../../components/workspace/Button.vue";
import TemplateSummaryCard from "../../components/workspace/create-store/TemplateSummaryCard.vue";

export default {
  name: "WxTemplateRepository",
  components: { IconLayers, Button, TemplateSummaryCard },
  props: {
    userTemplates: { type: Array, default: () => [] },
    accent: { default: "#e1251b" },
    onCancel: Function, onPickCurated: Function, onPickUser: Function,
  },
  data() {
    return { tab: "curated" };
  },
  computed: {
    tabs() {
      return [
        { key: "curated", label: "Curated Templates", count: CURATED_TEMPLATES.length },
        { key: "user", label: "User-Generated", count: this.userTemplates.length },
      ];
    },
    list() {
      return this.tab === "curated" ? CURATED_TEMPLATES : this.userTemplates;
    },
  },
};
</script>
