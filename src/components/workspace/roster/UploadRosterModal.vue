<template>
  <Modal :open="open" :on-close="onClose" :width="560">
    <!-- ── Header ── -->
    <div class="wx-upload-roster-modal-1">
      <div class="wx-stat-card-2">
        <h2 class="wx-archive-store-modal-4">Upload Roster</h2>
        <button @click="onClose" class="wx-upload-roster-modal-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>

    <!-- ── Body ── -->
    <div class="wx-upload-roster-modal-3">

      <!-- ── idle: drop zone ── -->
      <template v-if="phase === 'idle'">
        <div
          @click="$refs.fileInput?.click()"
          @dragover.prevent="dragOver = true"
          @dragleave="dragOver = false"
          @drop.prevent="dragOver = false; handleFile($event.dataTransfer.files?.[0])"
          :style="{ border: `1.5px dashed ${dragOver ? '#0e0e10' : '#d4d4d8'}`, borderRadius: '10px', background: dragOver ? '#f7f7f8' : '#fafafb' }" class="wx-upload-roster-modal-4">
          <div class="wx-upload-roster-modal-5">
            <IconUpload :size="20" :style="{ strokeWidth: 2 }" />
          </div>
          <div>
            <div class="wx-store-select-row-4">Drop CSV here or click to browse</div>
            <div class="wx-step-basic-10">CSV files only</div>
          </div>
          <input ref="fileInput" type="file" accept=".csv,text/csv" class="wx-step-basic-2"
            @change="handleFile($event.target.files?.[0])" />
        </div>
        <div class="wx-fundraising-report-1">
          <a :href="templateHref" download="roster-template.csv"
            class="wx-upload-roster-modal-6"
            @mouseenter="$event.currentTarget.style.color = '#e1251b'"
            @mouseleave="$event.currentTarget.style.color = '#0e0e10'">
            <IconDownload :size="14" :style="{ strokeWidth: 2 }" />
            <span class="wx-upload-roster-modal-7">Download CSV template</span>
          </a>
        </div>
      </template>

      <!-- ── uploading: progress ── -->
      <div v-if="phase === 'uploading'" class="wx-access-apply-form-10">
        <div class="wx-file-chip-1">
          <div class="wx-file-chip-2">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M2.5 1.5h7l3 3v9h-10v-12z" stroke="#0e0e10" stroke-width="1.3" fill="none" stroke-linejoin="round"/>
              <path d="M9.5 1.5v3h3" stroke="#0e0e10" stroke-width="1.3" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="wx-manage-store-workspace-4">
            <div class="wx-file-chip-3">{{ fileName }}</div>
          </div>
          <button @click="clearFile" class="wx-file-chip-5">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M10.5 3.5L3.5 10.5M3.5 3.5l7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </button>
        </div>
        <div>
          <div class="wx-roster-assign-field-8">
            <span class="wx-step-basic-6">Uploading…</span>
            <span class="wx-cross-store-pending-20">{{ Math.round(progress) }}%</span>
          </div>
          <div class="wx-upload-roster-modal-8">
            <div :style="{ width: `${progress}%` }" class="wx-upload-roster-modal-9"></div>
          </div>
        </div>
      </div>

      <!-- ── done: preview table + errors ── -->
      <div v-if="phase === 'done'" class="wx-access-apply-form-10">
        <div class="wx-file-chip-1">
          <div class="wx-file-chip-2">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M2.5 1.5h7l3 3v9h-10v-12z" stroke="#0e0e10" stroke-width="1.3" fill="none" stroke-linejoin="round"/>
              <path d="M9.5 1.5v3h3" stroke="#0e0e10" stroke-width="1.3" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="wx-manage-store-workspace-4">
            <div class="wx-file-chip-3">{{ fileName }}</div>
            <div class="wx-file-chip-4">
              {{ parsed.length }} row{{ parsed.length === 1 ? "" : "s" }} · {{ report.valid.length }} valid{{ report.errors.length > 0 ? ` · ${report.errors.length} skipped` : "" }}
            </div>
          </div>
          <button @click="clearFile" class="wx-file-chip-5">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M10.5 3.5L3.5 10.5M3.5 3.5l7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </button>
        </div>
        <div v-if="report.valid.length > 0" class="wx-upload-roster-modal-10">
          <div class="wx-upload-roster-modal-11">
            <table class="wx-upload-roster-modal-12">
              <thead>
                <tr class="wx-upload-roster-modal-13">
                  <th v-for="c in PREVIEW_COLS" :key="c.key" class="wx-upload-roster-modal-14">{{ c.label }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, i) in report.valid.slice(0, 8)" :key="i" :style="{ borderBottom: i < Math.min(report.valid.length, 8) - 1 ? '1px solid #f3f3f4' : 'none' }">
                  <td v-for="c in PREVIEW_COLS" :key="c.key" class="wx-upload-roster-modal-15">
                    <template v-if="row[c.key]">{{ row[c.key] }}</template>
                    <span v-else class="wx-upload-roster-modal-16">—</span>
                  </td>
                </tr>
                <tr v-if="report.valid.length > 8"><td :colspan="PREVIEW_COLS.length" class="wx-upload-roster-modal-17">+{{ report.valid.length - 8 }} more players</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div v-if="report.errors.length > 0" class="wx-upload-roster-modal-18">
          <div class="wx-upload-roster-modal-19">
            <IconAlert :size="14" :style="{ strokeWidth: 2.2 }" />
            {{ report.errors.length }} row{{ report.errors.length === 1 ? "" : "s" }} skipped — fix and re-upload
          </div>
          <div class="wx-upload-roster-modal-20">
            <div v-for="(e, i) in report.errors" :key="i" class="wx-upload-roster-modal-21">{{ e.msg }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Footer ── -->
    <div class="wx-upload-roster-modal-22">
      <Button variant="secondary" size="sm" @click="onClose">Cancel</Button>
      <Button v-if="phase === 'uploading'" variant="primary" size="sm" disabled>Uploading…</Button>
      <Button v-if="phase === 'done'" variant="primary" size="sm" :disabled="report.valid.length === 0"
        @click="onImport(report.valid)">
        Import {{ report.valid.length > 0 ? `${report.valid.length} player${report.valid.length === 1 ? "" : "s"}` : "" }}
      </Button>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of UploadRosterModal (workspace asset 19) — CSV drop zone →
// simulated upload progress → parsed preview + per-row validation errors.
// The inline FileChip helper is expanded per call site (uploading + done).
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import { IconUpload, IconDownload, IconAlert } from "../icons.js";
import { parseRosterCSV, validateRosterRows } from "./roster-csv.js";

const TEMPLATE_CSV =
  "First Name,Last Name,Jersey Number,Name on Jersey,Email,Phone Number\n" +
  "Jalen,Hurts,1,Hurtski,jalen@example.com,202-111-5555\n";

const PREVIEW_COLS = [
  { key: "first", label: "First" },
  { key: "last", label: "Last" },
  { key: "number", label: "#" },
  { key: "nameOnJersey", label: "Name on Jersey" },
  { key: "email", label: "Email" },
];

export default {
  name: "WxUploadRosterModal",
  components: { Modal, Button, IconUpload, IconDownload, IconAlert },
  props: { open: {}, onClose: Function, onImport: Function, store: {} },
  data() {
    return { phase: "idle", fileName: "", progress: 0, parsed: [], dragOver: false, PREVIEW_COLS };
  },
  computed: {
    report() { return validateRosterRows(this.parsed); },
    templateHref() { return "data:text/csv;charset=utf-8," + encodeURIComponent(TEMPLATE_CSV); },
  },
  watch: {
    open(v) {
      if (!v) {
        clearInterval(this._timer);
        this.phase = "idle"; this.fileName = ""; this.progress = 0; this.parsed = []; this.dragOver = false;
      }
    },
  },
  beforeUnmount() {
    clearInterval(this._timer);
  },
  methods: {
    handleFile(file) {
      if (!file) return;
      clearInterval(this._timer);
      this.fileName = file.name;
      this.phase = "uploading";
      this.progress = 0;
      let prog = 0;
      this._timer = setInterval(() => {
        prog += 10 + Math.random() * 20;
        if (prog >= 100) {
          prog = 100;
          clearInterval(this._timer);
          const reader = new FileReader();
          reader.onload = () => {
            const rows = parseRosterCSV(String(reader.result || ""));
            this.parsed = rows;
            setTimeout(() => (this.phase = "done"), 220);
          };
          reader.readAsText(file);
        }
        this.progress = Math.min(prog, 100);
      }, 110);
    },
    clearFile() {
      clearInterval(this._timer);
      this.phase = "idle"; this.fileName = ""; this.progress = 0; this.parsed = [];
    },
  },
};
</script>
