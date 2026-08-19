<template>
  <div
    @mouseenter="hover = true" @mouseleave="hover = false"
    @click="onSelect"
    :style="{ border: `1px solid ${hover ? accent : '#ececf0'}`, borderRadius: '14px', boxShadow: hover ? '0 14px 34px rgba(20,20,30,.11)' : '0 1px 2px rgba(20,20,30,.03)', transform: hover ? 'translateY(-2px)' : 'none' }" class="wx-template-summary-card-1">
    <!-- Header strip -->
    <div class="wx-template-summary-card-2">
      <span :style="{ background: kind === 'user' ? '#0e0e10' : accent }" class="wx-template-summary-card-3">
        <IconLayers v-if="kind === 'user'" :size="21" />
        <IconTemplateGrid v-else :size="20" />
      </span>
      <div class="wx-manage-store-workspace-4">
        <div class="wx-template-summary-card-4">{{ tpl.name }}</div>
        <div class="wx-template-summary-card-5">
          {{ kind === "user" ? `From ${tpl.sourceName}` : tpl.sport }} · {{ total }} products
        </div>
      </div>
    </div>

    <!-- Stacked agnostic-product summary -->
    <div class="wx-template-summary-card-6">
      <div class="wx-template-summary-card-7">Pre-loaded blocks</div>
      <AgnosticBlockList :blocks="tpl.blocks" dense :max-height="168" />
    </div>

    <!-- Structural flags -->
    <div class="wx-template-summary-card-8">
      <TplFlagPill label="Structure" :value="tplTypeLabel(tpl.storeType)">
        <template #icon><IconUsers v-if="tpl.storeType === 'single'" :size="14" /><IconLayers v-else :size="14" /></template>
      </TplFlagPill>
      <TplFlagPill label="Distribution" :value="tplDistLabel(tpl.distributionModel)">
        <template #icon><IconBag v-if="tpl.distributionModel === 'home'" :size="14" /><IconUsers v-else :size="14" /></template>
      </TplFlagPill>
    </div>

    <!-- CTA -->
    <div class="wx-template-summary-card-9">
      <div :style="{ background: hover ? '#0e0e10' : '#f4f4f5', color: hover ? '#fff' : '#0e0e10' }" class="wx-template-summary-card-10">
        Use this template <IconChevronRight :size="15" />
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of TemplateSummaryCard (workspace asset 14).
import { tplTypeLabel, tplDistLabel } from "./form-shared.js";
import { IconLayers, IconUsers, IconBag, IconChevronRight } from "../icons.js";
import IconTemplateGrid from "./IconTemplateGrid.vue";
import AgnosticBlockList from "./AgnosticBlockList.vue";
import TplFlagPill from "./TplFlagPill.vue";

export default {
  name: "WxTemplateSummaryCard",
  components: { IconLayers, IconUsers, IconBag, IconChevronRight, IconTemplateGrid, AgnosticBlockList, TplFlagPill },
  props: { tpl: Object, kind: {}, accent: {}, onSelect: Function },
  data() {
    return { hover: false };
  },
  computed: {
    total() {
      return (this.tpl.blocks || []).reduce((n, b) => n + b.count, 0);
    },
  },
  methods: { tplTypeLabel, tplDistLabel },
};
</script>
