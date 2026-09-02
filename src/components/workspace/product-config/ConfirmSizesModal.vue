<template>
  <Modal :open="open" :on-close="onClose" :width="1080">
    <div class="wx-confirm-sizes-modal-1">
      <!-- Header -->
      <div class="wx-roster-assign-field-8">
        <div class="wx-empty-state-7">
          <div class="wx-confirm-sizes-modal-2">
            <div class="wx-confirm-sizes-modal-3">
              <DefaultProductThumb :store="store" :product="product" />
            </div>
          </div>
          <div class="wx-confirm-sizes-modal-4">{{ product.title || "[Product name]" }}</div>
        </div>
        <button @click="onClose" class="wx-step3-products-13">
          <IconX :size="20" />
        </button>
      </div>

      <h3 class="wx-confirm-sizes-modal-5">Configure &amp; Add to Store</h3>

      <div v-if="multi" class="wx-confirm-sizes-modal-6">
        <div class="wx-confirm-sizes-modal-7">
          <span class="wx-confirm-sizes-modal-8">ITEM {{ activeIndex + 1 }} OF {{ items.length }}</span>
          <span class="wx-confirm-sizes-modal-9">{{ items[activeIndex]?.title }}</span>
        </div>
        <div class="wx-confirm-sizes-modal-10">
          <button @click="onActiveIndexChange(Math.max(0, activeIndex - 1))" :disabled="activeIndex === 0" :style="{ cursor: activeIndex === 0 ? 'default' : 'pointer', color: activeIndex === 0 ? '#cfcfd5' : '#0e0e10' }" class="wx-confirm-sizes-modal-11"><IconChevronLeft :size="16" /></button>
          <button @click="onActiveIndexChange(Math.min(items.length - 1, activeIndex + 1))" :disabled="activeIndex === items.length - 1" :style="{ cursor: activeIndex === items.length - 1 ? 'default' : 'pointer', color: activeIndex === items.length - 1 ? '#cfcfd5' : '#0e0e10' }" class="wx-confirm-sizes-modal-11"><IconChevronRight :size="16" /></button>
        </div>
      </div>

      <div :style="{ maxHeight: rich ? '64vh' : 'none', overflowY: rich ? 'auto' : 'visible', margin: rich ? '0 -2px' : 0, paddingRight: rich ? '4px' : 0 }">
        <ModalConfigSections v-if="rich" :config="productConfig" :on-change="onConfigChange" :store="store" :allow-roster-assign="allowRosterAssign" :product="product" />
        <div :style="{ marginTop: rich ? '16px' : 0 }" class="wx-edit-product-modal-12">
          <div class="wx-group-card-6">Confirm Application Sizes</div>
          <!-- Column headers -->
          <div class="wx-confirm-sizes-modal-12">
            <div>TYPE</div>
            <div>DETAILS</div>
            <div>COLORS</div>
            <div>SELECT SIZES</div>
            <div>NOTES</div>
          </div>

          <!-- Rows -->
          <div :style="{ maxHeight: rich ? 'none' : '55vh', overflowY: rich ? 'visible' : 'auto' }">
            <div v-for="row in rows" :key="row.id" class="wx-confirm-sizes-modal-13">
              <!-- Type -->
              <div>
                <div class="wx-confirm-sizes-modal-14">{{ row.type }}</div>
                <div class="wx-confirm-sizes-modal-15">( {{ row.placement }} )</div>
              </div>

              <!-- Details -->
              <div class="wx-row-2">
                <div class="wx-confirm-sizes-modal-16">
                  {{ row.iconKind === "hash" ? "#" : "T" }}
                </div>
                <div class="wx-confirm-sizes-modal-17">
                  <div v-for="(v, k) in row.details" :key="k">
                    <span class="wx-new-roster-modal-1">{{ k }}</span>
                    <span class="wx-team-database-modal-12"> : </span>
                    <span>{{ v }}</span>
                  </div>
                </div>
              </div>

              <!-- Colors -->
              <div class="wx-loading-overlay-2">
                <div v-for="(c, i) in row.colors" :key="i" :style="{ borderRadius: '4px', background: c, border: c?.toLowerCase() === '#ffffff' ? '1px solid #d4d4d8' : 'none' }" class="wx-confirm-sizes-modal-18">B</div>
              </div>

              <!-- Select sizes -->
              <div class="wx-step-stores-11">
                <SizeRow label="ADULT" :value="row.adultSize" :options="sizeOptions" :on-change="(v) => updateRow(row.id, { adultSize: v })" />
                <SizeRow label="YOUTH" :value="row.youthSize" :options="sizeOptions" :on-change="(v) => updateRow(row.id, { youthSize: v })" />
              </div>

              <!-- Notes -->
              <div>
                <textarea
                  placeholder="Notes Here"
                  :value="row.notes"
                  @input="updateRow(row.id, { notes: $event.target.value })"
                  class="wx-confirm-sizes-modal-19" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer actions -->
      <div :style="{ justifyContent: multi ? 'space-between' : 'flex-end' }" class="wx-confirm-sizes-modal-20">
        <span v-if="multi" class="wx-confirm-sizes-modal-21">
          Product {{ activeIndex + 1 }} of {{ items.length }}
        </span>
        <div class="wx-edit-product-modal-33">
          <button v-if="multi && activeIndex > 0" @click="onActiveIndexChange(activeIndex - 1)" class="wx-confirm-sizes-modal-22">Back</button>
          <button @click="onClose" class="wx-confirm-sizes-modal-22">Cancel</button>
          <button v-if="multi && activeIndex < items.length - 1" @click="onActiveIndexChange(activeIndex + 1)" class="wx-confirm-sizes-modal-23">Confirm &amp; Next Product <IconChevronRight :size="16" /></button>
          <button v-else data-tour="sizes-modal-confirm" @click="confirmClick" class="wx-confirm-sizes-modal-24">{{ confirmLabel || "Confirm" }}</button>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of ConfirmSizesModal (workspace asset 20; converted early
// for the wizard) — per-item application-sizes + product/price configuration.
import Modal from "../Modal.vue";
import { IconX, IconChevronLeft, IconChevronRight } from "../icons.js";
import DefaultProductThumb from "./DefaultProductThumb.vue";
import ModalConfigSections from "./ModalConfigSections.vue";
import SizeRow from "./SizeRow.vue";

export default {
  name: "WxConfirmSizesModal",
  components: { Modal, IconX, IconChevronLeft, IconChevronRight, DefaultProductThumb, ModalConfigSections, SizeRow },
  props: {
    open: Boolean, product: {}, store: {}, rows: Array, onChange: Function, onClose: Function, onConfirm: Function,
    productConfig: {}, onConfigChange: Function, items: {}, activeIndex: {}, onActiveIndexChange: Function,
    confirmLabel: {}, allowRosterAssign: Boolean,
  },
  data() {
    return { sizeOptions: ["AS SHOWN", "XS", "S", "M", "L", "XL", "XXL"] };
  },
  computed: {
    multi() {
      return this.items && this.items.length > 1;
    },
    rich() {
      return !!this.productConfig;
    },
  },
  methods: {
    updateRow(id, patch) {
      this.onChange(this.rows.map((r) => r.id === id ? { ...r, ...patch } : r));
    },
    confirmClick() {
      // 2.4 / 3.1 — category (or TR/TS) required before the item commits.
      if (this.rich && this.productConfig) {
        const tOn2 = this.productConfig.teamSetting === "team-required" || this.productConfig.teamSetting === "team-supplied";
        if (!tOn2 && !this.productConfig.storeCategory) { this.onConfigChange && this.onConfigChange({ ...this.productConfig, catError: true }); return; }
      }
      this.onConfirm();
    },
  },
};
</script>
