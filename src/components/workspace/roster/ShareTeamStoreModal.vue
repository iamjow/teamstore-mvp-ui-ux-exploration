<template>
  <Modal :open="open" :on-close="onClose" :width="620">
    <div class="wx-share-team-store-modal-1">
      <h2 class="wx-roster-group-modal-2">Share Team Store Link</h2>
      <button @click="onClose" aria-label="Close" class="wx-player-drawer-4">
        <IconX :size="22" :style="{ strokeWidth: 2 }" />
      </button>
    </div>

    <div class="wx-share-team-store-modal-2">
      <!-- Associated Emails -->
      <div>
        <div class="wx-step1-basics-8">
          Associated Emails <span class="wx-share-team-store-modal-3">*</span>
        </div>
        <div class="wx-share-team-store-modal-4">
          <span v-for="em in chips" :key="em" class="wx-share-team-store-modal-5">
            {{ em }}
            <button @click="removeChip(em)" :aria-label="`Remove ${em}`" class="wx-player-drawer-14">
              <IconX :size="10" :style="{ strokeWidth: 3 }" />
            </button>
          </span>
          <input
            :value="draft"
            @input="draft = $event.target.value"
            @keydown="onDraftKey"
            @blur="addDraft"
            :placeholder="chips.length ? '' : 'Add email and press Enter'"
            class="wx-share-team-store-modal-6" />
        </div>
      </div>

      <!-- Subject -->
      <div>
        <div class="wx-step1-basics-8">Subject</div>
        <input
          :value="subject"
          @input="subject = $event.target.value"
          placeholder="Ready to gear up for the [Team Name] season? 🏆"
          class="wx-share-team-store-modal-7" />
      </div>

      <!-- Message -->
      <div>
        <div class="wx-step1-basics-8">Message</div>
        <textarea
          :value="message"
          @input="message = $event.target.value"
          rows="6"
          class="wx-share-team-store-modal-8" />
      </div>
    </div>

    <div class="wx-share-team-store-modal-9">
      <button @click="onSend" :disabled="!canSend" :style="{ background: canSend ? '#0e0e10' : '#cfcfd4', cursor: canSend ? 'pointer' : 'not-allowed' }" class="wx-share-team-store-modal-10">
        Send
      </button>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of ShareTeamStoreModal (workspace asset 19) — email chips +
// subject/message, seeded from the selected players' emails. `count` is
// declared but unused in the original — kept declared.
import Modal from "../Modal.vue";
import { IconX } from "../icons.js";

const SHARE_DEFAULT_MESSAGE =
"Hi Team,\n\nIt's that time of year! Our official team store is now open and ready for orders. We've made it easy to get everything you need for the upcoming season in one place. Whether you're picking up required uniforms or grabbing some new fan gear to wear in the stands, just follow the link below to get started.";

export default {
  name: "WxShareTeamStoreModal",
  components: { Modal, IconX },
  props: { open: {}, count: {}, emails: {}, onClose: Function, onSend: Function },
  data() {
    return { chips: [], draft: "", subject: "", message: SHARE_DEFAULT_MESSAGE };
  },
  computed: {
    canSend() { return this.chips.length > 0; },
  },
  watch: {
    open() { this.seed(); },
  },
  mounted() {
    this.seed();
  },
  methods: {
    seed() {
      if (this.open) {
        this.chips = this.emails && this.emails.length ? this.emails : [];
        this.draft = "";
        this.subject = "";
        this.message = SHARE_DEFAULT_MESSAGE;
      }
    },
    addDraft() {
      const v = this.draft.trim().replace(/,$/, "");
      if (v && !this.chips.includes(v)) this.chips = [...this.chips, v];
      this.draft = "";
    },
    onDraftKey(e) {
      if (e.key === "Enter" || e.key === ",") { e.preventDefault(); this.addDraft(); }
      if (e.key === "Backspace" && !this.draft && this.chips.length) this.chips = this.chips.slice(0, -1);
    },
    removeChip(em) { this.chips = this.chips.filter((x) => x !== em); },
  },
};
</script>
