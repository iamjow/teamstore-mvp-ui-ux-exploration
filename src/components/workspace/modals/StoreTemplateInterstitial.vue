<template>
  <Modal :open="open" :on-close="onClose" :width="720">
    <div class="wx-store-template-interstitial-1">
      <div class="wx-store-template-interstitial-2">
        <div class="wx-store-template-interstitial-3">New Team Store</div>
        <h2 class="wx-store-template-interstitial-4">How do you want to start?</h2>
        <p class="wx-store-template-interstitial-5">
          Launch fast from a curated gear collection, or build every product from scratch.
        </p>
      </div>
      <div class="wx-access-apply-form-11">
        <!-- Template — recommended -->
        <button type="button" @click="onTemplate" :style="{ border: `1.5px solid ${accent}`, borderRadius: '14px', background: `${accent}0a` }" class="wx-store-template-interstitial-6"
          @mouseenter="(e) => { e.currentTarget.style.boxShadow = `0 12px 30px ${accent}26`; e.currentTarget.style.transform = 'translateY(-2px)'; }"
          @mouseleave="(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }">
          <span :style="{ background: accent }" class="wx-store-template-interstitial-7"><IconTemplateGrid :size="24" /></span>
          <div class="wx-store-template-interstitial-8">Start with a Template</div>
          <div class="wx-store-template-interstitial-9">
            Pick a pre-built gear collection, apply your team branding once, and go live in minutes.
          </div>
          <div :style="{ color: accent }" class="wx-store-template-interstitial-10">
            Browse templates <IconChevronRight :size="15" />
          </div>
        </button>
        <!-- Scratch -->
        <button type="button" @click="onScratch" class="wx-store-template-interstitial-11"
          @mouseenter="(e) => { e.currentTarget.style.boxShadow = '0 12px 30px rgba(20,20,30,.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = '#0e0e10'; }"
          @mouseleave="(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = '#d4d4d8'; }">
          <span class="wx-store-template-interstitial-12"><IconWrenchBuild :size="23" /></span>
          <div class="wx-store-template-interstitial-8">Start from Scratch</div>
          <div class="wx-store-template-interstitial-9">
            Configure every product and store setting step by step in the full creation wizard.
          </div>
          <div class="wx-store-template-interstitial-13">
            Open the wizard <IconChevronRight :size="15" />
          </div>
        </button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of StoreTemplateInterstitial (workspace asset 14) — entry
// interstitial: Template vs. Scratch.
import Modal from "../Modal.vue";
import { IconChevronRight } from "../icons.js";
import IconTemplateGrid from "../create-store/IconTemplateGrid.vue";
import IconWrenchBuild from "../create-store/IconWrenchBuild.vue";

export default {
  name: "WxStoreTemplateInterstitial",
  components: { Modal, IconChevronRight, IconTemplateGrid, IconWrenchBuild },
  props: { open: Boolean, onClose: Function, onTemplate: Function, onScratch: Function, accent: { default: "#e1251b" } },
};
</script>
