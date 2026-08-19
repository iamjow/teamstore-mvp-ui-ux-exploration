<template>
  <div>
    <StepHeader num="4" :accent="accent" title="Visual Design &amp; Branding"
      desc="Set the storefront's hero theme, primary brand color, team logo, and the welcome announcement buyers see." />

    <WizardPanel label="Store Hero Banner Theme">
      <div class="wx-store-preview-17">
        <HeroThemeTile v-for="t in HERO_THEMES" :key="t.key" :theme="t" :accent="accent"
          :active="data.heroTheme === t.key" :on-select="() => set({ heroTheme: t.key })" />
      </div>
    </WizardPanel>

    <WizardPanel label="Primary Brand Color">
      <div class="wx-cross-store-pending-5">
        <button v-for="c in PRIMARY_SWATCHES" :key="c" type="button" @click="set({ primaryColor: c })" :title="c" :style="{ borderRadius: '8px', background: c, border: c.toLowerCase() === '#ffffff' ? '1px solid #d4d4d8' : '1px solid rgba(0,0,0,.06)', outline: (data.primaryColor || '').toLowerCase() === c.toLowerCase() ? '2.5px solid #0e0e10' : 'none', outlineOffset: '2px' }" class="wx-step5-design-1">
          <IconCheck v-if="(data.primaryColor || '').toLowerCase() === c.toLowerCase()" :size="18" :style="{ color: readableInk(c), strokeWidth: 3 }" />
        </button>
      </div>
    </WizardPanel>

    <div class="wx-step5-design-2">
      <WizardPanel label="Team Logo" :style="{ marginBottom: 0 }">
        <LogoDropZone :logo="data.teamLogo" :on-change="(v) => set({ teamLogo: v })" />
        <div class="wx-step5-design-3">Used to brand the storefront header and pre-set product customization.</div>
      </WizardPanel>

      <WizardPanel label="Team Colors" :style="{ marginBottom: 0 }">
        <ColorSwatches :colors="data.teamColors || []" :on-change="(v) => set({ teamColors: v })" />
      </WizardPanel>
    </div>

    <WizardPanel label="Announcement Message" :style="{ marginTop: '16px' }">
      <textarea
        :value="data.announcement || ''"
        @input="set({ announcement: $event.target.value })"
        placeholder="Welcome buyers to the storefront — custom jersey messaging, deadline reminders, etc."
        class="wx-step5-design-4" />
    </WizardPanel>

    <WizardPanel label="Store Preview" hint="Live — updates as you edit" :style="{ marginTop: '16px' }">
      <StorePreview :data="data" :accent="accent" />
    </WizardPanel>
  </div>
</template>

<script>
// Vue conversion of Step5Design (workspace asset 15).
import { HERO_THEMES, PRIMARY_SWATCHES } from "./wizard-shared.js";
import { readableInk } from "../create-store/form-shared.js";
import { IconCheck } from "../icons.js";
import StepHeader from "./StepHeader.vue";
import WizardPanel from "./WizardPanel.vue";
import HeroThemeTile from "./HeroThemeTile.vue";
import StorePreview from "./StorePreview.vue";
import LogoDropZone from "../create-store/LogoDropZone.vue";
import ColorSwatches from "../create-store/ColorSwatches.vue";

export default {
  name: "WxStep5Design",
  components: { IconCheck, StepHeader, WizardPanel, HeroThemeTile, StorePreview, LogoDropZone, ColorSwatches },
  props: { data: Object, set: Function, accent: {} },
  data() {
    return { HERO_THEMES, PRIMARY_SWATCHES };
  },
  methods: { readableInk },
};
</script>
