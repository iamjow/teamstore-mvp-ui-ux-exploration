<template>
  <Modal :open="open" :on-close="() => {}" :width="isMulti ? 640 : 520">
    <div class="wx-welcome-ssomodal-1">
      <!-- SSO badge -->
      <div class="wx-welcome-ssomodal-2">
        <span class="wx-welcome-ssomodal-3">
          <IconCircleCheck :size="15" /> Signed in automatically
        </span>
      </div>

      <h2 class="wx-welcome-ssomodal-4">
        Welcome to Team Stores
      </h2>
      <p class="wx-welcome-ssomodal-5">
        We've automatically signed you in using your <strong class="wx-account-profile-12">{{ origin.name }}</strong> Customizer account and set it as your primary brand for this workspace session.
      </p>

      <div v-if="isMulti" class="wx-general-info-49">
        <div class="wx-welcome-ssomodal-6">Primary Brand Selection</div>
        <div class="wx-multi-select-chips-1">
          <button v-for="b in brands" :key="b.id" @click="primary = b.id" :title="b.name" :style="{ background: primary === b.id ? '#fff' : '#f4f4f5', border: `2px solid ${primary === b.id ? '#09090b' : '#f4f4f5'}`, borderRadius: '14px' }" class="wx-welcome-ssomodal-7"
            @mouseenter="if (primary !== b.id) { $event.currentTarget.style.borderColor = '#d4d4d8'; $event.currentTarget.style.background = '#fff'; }"
            @mouseleave="if (primary !== b.id) { $event.currentTarget.style.borderColor = '#f4f4f5'; $event.currentTarget.style.background = '#f4f4f5'; }">
            <span v-if="primary === b.id" class="wx-welcome-ssomodal-8"><IconCheck :size="13" /></span>
            <span class="wx-welcome-ssomodal-9">
              <img v-if="b.logoBlack || b.logoInk" :src="b.logoBlack || b.logoInk" :alt="b.name" :style="{ height: '22px' }" class="wx-brand-glyph-1" />
              <span v-else :style="{ fontSize: Math.round(22 * 0.62) + 'px', fontWeight: 800 }" class="wx-brand-glyph-2">{{ b.wordmark || b.name }}</span>
            </span>
            <span class="wx-welcome-ssomodal-10">{{ b.name }}</span>
          </button>
        </div>
        <p class="wx-welcome-ssomodal-11">You can change your primary brand anytime from My Account.</p>
      </div>
      <div v-else class="wx-create-group-modal-4">
        <div class="wx-welcome-ssomodal-12">Your Primary Brand</div>
        <div class="wx-welcome-ssomodal-13">
          <span class="wx-welcome-ssomodal-9">
            <img v-if="origin.logoBlack || origin.logoInk" :src="origin.logoBlack || origin.logoInk" :alt="origin.name" :style="{ height: '24px' }" class="wx-brand-glyph-1" />
            <span v-else :style="{ fontSize: Math.round(24 * 0.62) + 'px', fontWeight: 800 }" class="wx-brand-glyph-2">{{ origin.wordmark || origin.name }}</span>
          </span>
          <span class="wx-team-stores-header-3" />
          <span class="wx-welcome-ssomodal-14">{{ origin.name }}</span>
          <span class="wx-welcome-ssomodal-15"><IconCircleCheck :size="15" /> Primary</span>
        </div>
      </div>

      <!-- CTA -->
      <div class="wx-welcome-ssomodal-16">
        <button @click="onConfirm(primary)" class="wx-welcome-ssomodal-17"
          @mouseenter="$event.currentTarget.style.background = '#dc2626'"
          @mouseleave="$event.currentTarget.style.background = '#09090b'">
          {{ isMulti ? "Confirm & Enter" : "Continue to Workspace" }} <IconArrowRight :size="17" />
        </button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of WelcomeSSOModal (workspace asset 28) — auto-sign-in
// Welcome & Primary Brand modal. The inline brandGlyph helper is expanded per
// call site.
import Modal from "../Modal.vue";
import { IconCircleCheck, IconCheck, IconArrowRight, CUSTOMIZER_BRANDS } from "../icons.js";
import { ACCESSIBLE_CUSTOMIZERS } from "../dashboard/ChooseCustomizerModal.vue";

export default {
  name: "WxWelcomeSSOModal",
  components: { Modal, IconCircleCheck, IconCheck, IconArrowRight },
  props: { open: {}, originId: { default: "prolook" }, accessibleIds: { default: () => ACCESSIBLE_CUSTOMIZERS }, multiBrand: { default: true }, onConfirm: Function },
  data() {
    return { primary: this.originId };
  },
  computed: {
    origin() { return CUSTOMIZER_BRANDS[this.originId] || CUSTOMIZER_BRANDS.prolook; },
    brands() { return (this.multiBrand ? this.accessibleIds : [this.originId]).map((id) => ({ id, ...CUSTOMIZER_BRANDS[id] })).filter((b) => b.name); },
    isMulti() { return this.multiBrand && this.brands.length > 1; },
  },
  watch: {
    open() { this.seed(); },
    originId() { this.seed(); },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() { if (this.open) this.primary = this.originId; },
  },
};
</script>
