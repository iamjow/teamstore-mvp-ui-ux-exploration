<template>
  <div class="wx-orders-table-1">
    <div :style="{ minWidth: ORDERS_TABLE_MIN_WIDTH + 'px' }">
      <!-- header -->
      <div :style="{ gridTemplateColumns: gridTemplate }" :class="INT ? 'wx-orders-table-4' : 'wx-orders-table-2'">
        <template v-for="c in columns" :key="c.key">
          <div v-if="c.key === 'status'" :style="{ textAlign: c.align || 'left' }" class="wx-all-orders-rich-table-5">
            {{ c.label }}
            <button @click="statusInfoOpen = true" title="What do these statuses mean?" aria-label="Status definitions" class="wx-all-orders-rich-table-6"
              @mouseenter="$event.currentTarget.style.color = '#0e0e10'"
              @mouseleave="$event.currentTarget.style.color = '#9a9aa1'">
              <IconInfo :size="14" />
            </button>
          </div>
          <div v-else :style="{ textAlign: c.align || 'left' }">{{ c.label }}</div>
        </template>
        <div class="wx-orders-table-3" title="Add column">
          <IconPlus :size="14" />
        </div>
      </div>
      <div :class="INT ? 'wx-all-orders-rich-table-17' : 'wx-all-orders-rich-table-7'">
        <slot />
      </div>
      <slot name="footer" />
    </div>
    <Modal :open="statusInfoOpen" :on-close="() => (statusInfoOpen = false)" :width="520">
      <div class="wx-add-manager-modal-1">
        <h2 class="wx-all-orders-rich-table-11">Order Status Guide</h2>
        <p class="wx-all-orders-rich-table-12">Each order moves through these stages from placement to delivery.</p>
        <div class="wx-access-apply-form-10">
          <div v-for="d in STATUS_DEFINITIONS" :key="d.key" class="wx-all-orders-rich-table-13">
            <span :style="{ background: STATUS_STYLES[d.key].bg, color: STATUS_STYLES[d.key].fg, border: `1px solid ${STATUS_STYLES[d.key].border}`, borderRadius: '999px' }" class="wx-all-orders-rich-table-14">{{ STATUS_STYLES[d.key].label }}</span>
            <span class="wx-all-orders-rich-table-15">{{ d.desc }}</span>
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script>
// Vue conversion of OrdersTable (workspace asset 22) — table primitive.
// React `children`/`footer` element props become the default and "footer"
// slots.
import Modal from "../Modal.vue";
import { IconInfo, IconPlus } from "../icons.js";
import { STATUS_STYLES, STATUS_DEFINITIONS } from "./status-styles.js";
import { ORDERS_TABLE_MIN_WIDTH } from "./orders-shared.js";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxOrdersTable",
  components: { Modal, IconInfo, IconPlus },
  props: { columns: {} },
  data() {
    return {
      INT: INTEGRATION.on, statusInfoOpen: false, STATUS_STYLES, STATUS_DEFINITIONS, ORDERS_TABLE_MIN_WIDTH };
  },
  computed: {
    gridTemplate() { return this.columns.map((c) => c.w || "1fr").join(" ") + " 36px"; },
  },
};
</script>
