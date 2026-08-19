<template>
  <Modal :open="open" :on-close="onClose" :width="620">
    <!-- Header & context -->
    <div class="wx-share-roster-template-modal-1">
      <div class="wx-share-roster-template-modal-2">
        <h2 class="wx-roster-group-modal-2">Share Roster Template</h2>
        <button @click="onClose" aria-label="Close" class="wx-share-roster-template-modal-3">
          <IconX :size="22" :style="{ strokeWidth: 2 }" />
        </button>
      </div>
      <p class="wx-share-roster-template-modal-4">
        Send a blank roster template to your team managers. They can fill out their players' information and return it to you for rapid roster import.
      </p>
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
          <span v-if="overflow > 0" class="wx-share-roster-template-modal-5">
            {{ overflow }}+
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
          class="wx-share-team-store-modal-7" />
      </div>

      <!-- Message -->
      <div>
        <div class="wx-step1-basics-8">Message</div>
        <textarea
          :value="message"
          @input="message = $event.target.value"
          rows="9"
          class="wx-share-team-store-modal-8" />
      </div>
    </div>

    <!-- Footer action bar: attachment (left) + Send (right) -->
    <div class="wx-share-roster-template-modal-6">
      <div class="wx-share-roster-template-modal-7">
        <IconPaperclip :size="16" :style="{ strokeWidth: 2, color: '#6b6b72', flexShrink: 0 }" />
        <span class="wx-share-roster-template-modal-8">
          {{ TEMPLATE_FILE_NAME }}
        </span>
      </div>
      <button @click="onSend" :disabled="!canSend" :style="{ background: canSend ? '#0e0e10' : '#cfcfd4', cursor: canSend ? 'pointer' : 'not-allowed' }" class="wx-share-roster-template-modal-9">
        Send
      </button>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of ShareRosterTemplateModal (workspace asset 19) —
// standalone workflow: emails a blank roster template to team managers so
// they can fill in player details and return it for import. The [Rep Name]
// signature is pulled from the active logged-in platform user shown in the
// header.
import Modal from "../Modal.vue";
import { IconX, IconPaperclip } from "../icons.js";

const REP_NAME = "George";
const TEMPLATE_FILE_NAME = "prolook_roster_template.csv";
const TEMPLATE_DEFAULT_SUBJECT = "Action Required: Roster Template for Team Store Setup";
const TEMPLATE_DEFAULT_MESSAGE =
`Hi Team Manager,

Attached is the roster template file for your upcoming team store.

Please open the attached template and fill in your players' details (Names, Jersey Numbers, and Contact Info). Once completed, please reply directly to this email or send the finalized file back to me so I can import your roster and launch your store.

Let me know if you have any questions!

Best regards,
${REP_NAME}`;

export default {
  name: "WxShareRosterTemplateModal",
  components: { Modal, IconX, IconPaperclip },
  props: { open: {}, store: {}, onClose: Function, onSend: Function },
  data() {
    return { chips: [], overflow: 0, draft: "", subject: TEMPLATE_DEFAULT_SUBJECT, message: TEMPLATE_DEFAULT_MESSAGE, TEMPLATE_FILE_NAME };
  },
  computed: {
    canSend() { return this.chips.length > 0 || this.overflow > 0; },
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
        // Seed with dummy recipient chips + a "3+" overflow counter for multi-recipient styling.
        this.chips = ["susanQuinones@gmail.com", "marcusReed@outlook.com"];
        this.overflow = 3;
        this.draft = "";
        this.subject = TEMPLATE_DEFAULT_SUBJECT;
        this.message = TEMPLATE_DEFAULT_MESSAGE;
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
