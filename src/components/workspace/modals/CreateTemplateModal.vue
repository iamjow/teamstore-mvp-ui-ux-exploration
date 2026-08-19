<template>
  <Modal :open="open" :on-close="onClose" :width="620">
    <!-- Header -->
    <div class="wx-create-template-modal-1">
      <div class="wx-create-template-modal-2">
        <span :style="{ background: accent }" class="wx-create-template-modal-3"><IconTemplateGrid :size="20" /></span>
        <h2 class="wx-create-template-modal-4">Create Store Template</h2>
      </div>
      <p class="wx-create-template-modal-5">
        Confirm the base products and inherited properties that will compose this reusable template configuration.
      </p>
    </div>

    <!-- Body -->
    <div class="wx-create-template-modal-6">
      <div class="wx-create-template-modal-7">
        <span class="wx-create-template-modal-8">Agnostic Product Blocks</span>
        <span class="wx-create-template-modal-9">{{ total }} product{{ total === 1 ? "" : "s" }}</span>
      </div>
      <AgnosticBlockList :blocks="blocks" :max-height="196" editable :on-set-count="setBlockCount" :on-remove="removeBlock" />
      <div class="wx-create-template-modal-10">
        <IconInfo :size="14" :style="{ flexShrink: 0, marginTop: '1px' }" />
        <span>Team branding, custom colors, the store name, and all roster data are stripped. Customized products revert to these baseline blocks.</span>
      </div>

      <!-- Settings verification matrix -->
      <div class="wx-create-template-modal-11">
        <span class="wx-create-template-modal-8">Inherited Configuration</span>
        <div class="wx-create-template-modal-12">
          <SelectField label="Store Type" :value="storeType" :on-change="(v) => (storeType = v)"
            :options="[{ value: 'league', label: 'League Store · Multi-Team Hub' }, { value: 'single', label: 'Individual Team Store · Single-Team Locker' }]" />
          <SelectField label="Distribution Model" :value="distribution" :on-change="(v) => (distribution = v)"
            :options="[{ value: 'coach', label: 'Ship to Team Manager' }, { value: 'home', label: 'Direct-To-Home Residential Delivery' }]" />
          <SelectField label="Team Fundraising" :value="fundraising ? 'on' : 'off'" :on-change="(v) => (fundraising = v === 'on')"
            :options="[{ value: 'on', label: 'Enabled' }, { value: 'off', label: 'Disabled' }]" />
        </div>
      </div>
    </div>

    <!-- Footer action ribbon -->
    <div class="wx-create-template-modal-13">
      <Button variant="secondary" @click="onClose">Cancel</Button>
      <Button variant="primary" @click="save"><IconCheck :size="16" :style="{ strokeWidth: 3 }" /> Save Template</Button>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of CreateTemplateModal (workspace asset 14) — turns a live
// store into a brand-agnostic reusable template. Config + blocks re-seed on
// (re)open, matching the original effects.
import Modal from "../Modal.vue";
import Button from "../Button.vue";
import SelectField from "../SelectField.vue";
import { IconInfo, IconCheck } from "../icons.js";
import IconTemplateGrid from "../create-store/IconTemplateGrid.vue";
import AgnosticBlockList from "../create-store/AgnosticBlockList.vue";
import { agnostifyProducts } from "../create-store/template-shared.js";

export default {
  name: "WxCreateTemplateModal",
  components: { Modal, Button, SelectField, IconInfo, IconCheck, IconTemplateGrid, AgnosticBlockList },
  props: { open: Boolean, store: {}, onClose: Function, onSave: Function, accent: { default: "#e1251b" } },
  data() {
    return { storeType: "league", distribution: "coach", fundraising: true, blocks: [] };
  },
  computed: {
    src() {
      return this.store || {};
    },
    total() {
      return this.blocks.reduce((n, b) => n + b.count, 0);
    },
    seedKey() {
      return [this.open, this.src.storeType, this.src.distributionModel, this.src.fundraisingEnabled];
    },
  },
  watch: {
    seedKey: {
      handler() {
        if (this.open) {
          this.storeType = this.src.storeType || "league";
          this.distribution = this.src.distributionModel || "coach";
          this.fundraising = this.src.fundraisingEnabled !== false;
        }
      },
    },
    open(v) {
      if (v) this.blocks = agnostifyProducts(this.src);
    },
  },
  methods: {
    setBlockCount(key, count) {
      this.blocks = this.blocks.map((b) => b.key === key ? { ...b, count } : b);
    },
    removeBlock(key) {
      this.blocks = this.blocks.filter((b) => b.key !== key);
    },
    save() {
      this.onSave && this.onSave({
        id: "utpl-" + Date.now(),
        name: (this.src.teamName || this.src.storeTitle || "Untitled") + " Template",
        sourceName: this.src.teamName || this.src.storeTitle || "Store",
        sport: this.src.sport || "",
        storeType: this.storeType, distributionModel: this.distribution,
        fundraisingEnabled: this.fundraising,
        blocks: this.blocks, total: this.total,
        createdAt: Date.now(),
      });
    },
  },
};
</script>
