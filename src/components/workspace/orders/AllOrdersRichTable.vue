<template>
  <div class="wx-all-orders-rich-table-1">
    <div v-if="allColumns" class="wx-all-orders-rich-table-2">
      <ColumnOrganizer :columns="allColumns" :hidden="hidden" :on-toggle="onToggleCol" :on-restore="onRestoreCols" />
    </div>
    <div :style="{ minWidth: ALL_ORDERS_RICH_MIN_WIDTH + 'px' }">
      <div :style="{ gridTemplateColumns: gridTemplate }" :class="INT ? 'wx-all-orders-rich-table-16' : 'wx-all-orders-rich-table-3'">
        <div class="wx-all-orders-rich-table-4">
          <span @click.stop="onToggleAll()" :style="{ borderRadius: '4px', border: `1.5px solid ${allSelected || someSelected ? '#18181b' : '#c4c4cb'}`, background: allSelected || someSelected ? '#18181b' : '#fff' }" class="wx-cbox-1"><IconCheck v-if="allSelected" :size="12" /><span v-else-if="!allSelected && someSelected" class="wx-cbox-2" /></span>
        </div>
        <template v-for="c in columns" :key="c.key">
          <div v-if="c.key === 'status'" :style="{ textAlign: c.align || 'left' }" class="wx-all-orders-rich-table-5">
            {{ c.label }}
            <button @click="statusInfoOpen = true" title="What do these statuses mean?" aria-label="Status definitions" class="wx-all-orders-rich-table-6">
              <IconInfo :size="14" />
            </button>
          </div>
          <div v-else :style="{ textAlign: c.align || 'left' }">{{ c.label }}</div>
        </template>
      </div>
      <div :class="INT ? 'wx-all-orders-rich-table-17' : 'wx-all-orders-rich-table-7'">
        <div v-for="o in rows" :key="keyFor(o)" @click="onOpen && onOpen(o)" :style="{ gridTemplateColumns: gridTemplate, background: rowBg(o), boxShadow: selected[keyFor(o)] ? 'inset 0 0 0 1px #b9d0fb' : o.status === 'on-hold' ? 'inset 0 0 0 1px #f6c9c4' : 'none' }" :class="INT ? 'wx-all-orders-rich-table-18' : 'wx-all-orders-rich-table-8'"
          @mouseenter="if (!selected[keyFor(o)] && o.status !== 'on-hold') $event.currentTarget.style.background = '#fafafb';"
          @mouseleave="if (!selected[keyFor(o)] && o.status !== 'on-hold') $event.currentTarget.style.background = o.highlight ? '#fcecec' : '#fff';">
          <div class="wx-all-orders-rich-table-4">
            <span @click.stop="onToggleRow(keyFor(o))" :style="{ borderRadius: '4px', border: `1.5px solid ${selected[keyFor(o)] ? '#18181b' : '#c4c4cb'}`, background: selected[keyFor(o)] ? '#18181b' : '#fff' }" class="wx-cbox-1"><IconCheck v-if="selected[keyFor(o)]" :size="12" /></span>
          </div>
          <div v-for="c in columns" :key="c.key" :style="{ textAlign: c.align || 'left', overflow: c.noClip ? 'visible' : 'hidden', textOverflow: 'ellipsis', whiteSpace: c.wrap ? 'normal' : 'nowrap' }" class="wx-all-orders-rich-table-9">
            <a v-if="c.key === 'factoryOrderNum'" href="#" title="Open order view" @click.prevent.stop="onOpenOrderView && onOpenOrderView(o)"
              class="wx-all-orders-rich-table-10">{{ o.factoryOrderNum }}</a>
            <RenderCell v-else-if="c.render" :render="c.render" :o="o" :store="store" />
            <template v-else>{{ o[c.key] ?? "—" }}</template>
          </div>
        </div>
      </div>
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
// Vue conversion of AllOrdersRichTable (workspace asset 22) — rich table for
// the All Orders surfaces: leading checkbox column, colored row states, plain
// header. The inline Cbox helper is expanded per call site.
import Modal from "../Modal.vue";
import { IconCheck, IconInfo } from "../icons.js";
import ColumnOrganizer from "./ColumnOrganizer.vue";
import { RenderCell } from "./orders-columns.js";
import { STATUS_STYLES, STATUS_DEFINITIONS } from "./status-styles.js";
import { ALL_ORDERS_RICH_MIN_WIDTH } from "./orders-shared.js";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxAllOrdersRichTable",
  components: { Modal, IconCheck, IconInfo, ColumnOrganizer, RenderCell },
  props: { columns: {}, rows: {}, keyFor: Function, store: {}, onOpen: {}, onOpenOrderView: {}, selected: {}, onToggleRow: Function, onToggleAll: Function, allColumns: {}, hidden: {}, onToggleCol: Function, onRestoreCols: Function },
  data() {
    return {
      INT: INTEGRATION.on, statusInfoOpen: false, STATUS_STYLES, STATUS_DEFINITIONS, ALL_ORDERS_RICH_MIN_WIDTH };
  },
  computed: {
    allSelected() { return this.rows.length > 0 && this.rows.every((r) => this.selected[this.keyFor(r)]); },
    someSelected() { return this.rows.some((r) => this.selected[this.keyFor(r)]); },
    gridTemplate() { return "40px " + this.columns.map((c) => c.w || "1fr").join(" "); },
  },
  methods: {
    rowBg(o) {
      const isSel = !!this.selected[this.keyFor(o)];
      const isIssue = o.status === "on-hold";
      return isSel ? "#e8f0fe" : isIssue ? "#fdecea" : o.highlight ? "#fcecec" : "#fff";
    },
  },
};
</script>
