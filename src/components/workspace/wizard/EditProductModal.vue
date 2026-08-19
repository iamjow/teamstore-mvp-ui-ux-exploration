<template>
  <Modal v-if="open && target" :open="open" :on-close="onClose" :width="920">
    <div class="wx-edit-product-modal-1">
      <!-- Header -->
      <div class="wx-edit-product-modal-2">
        <h3 class="wx-edit-product-modal-3">Edit Product</h3>
        <button @click="onClose" class="wx-edit-product-modal-4"><IconX :size="20" /></button>
      </div>

      <!-- Body -->
      <div class="wx-my-logos-modal-8">
        <!-- Left sidebar -->
        <div class="wx-edit-product-modal-5">
          <div class="wx-edit-product-modal-6">
            <img v-if="target.photo" :src="'assets/products/' + target.photo + '.png'" :alt="target.title" class="wx-edit-product-modal-7">
            <div v-else class="wx-edit-product-modal-8">No preview</div>
          </div>
          <div class="wx-edit-product-modal-9">{{ target.title }}</div>
          <div v-if="target.sport" class="wx-store-select-row-5">{{ target.sport }} · {{ target.category }}</div>
          <button type="button" class="wx-edit-product-modal-10">
            <IconEdit :size="14" :style="{ strokeWidth: 2.2 }" /> Customize
          </button>
        </div>

        <!-- Right scrollable content -->
        <div class="wx-edit-product-modal-11">
          <!-- Product Settings -->
          <div class="wx-edit-product-modal-12">
            <div class="wx-edit-product-modal-13">Product Settings</div>
            <div class="wx-template-workspace-13">
              <div @click="teamRequired = !teamRequired" :style="{ background: teamRequired ? '#0e0e10' : '#d4d4d8' }" class="wx-toggle-1">
                <div :style="{ left: teamRequired ? '21px' : '3px' }" class="wx-toggle-2" />
              </div>
              <span class="wx-toggle-3">Team Required</span>
              <span class="wx-info-dot-1">i</span>
            </div>
            <div class="wx-template-workspace-13">
              <div @click="teamSupplied = !teamSupplied" :style="{ background: teamSupplied ? '#0e0e10' : '#d4d4d8' }" class="wx-toggle-1">
                <div :style="{ left: teamSupplied ? '21px' : '3px' }" class="wx-toggle-2" />
              </div>
              <span class="wx-toggle-3">Team Supplied</span>
              <span class="wx-info-dot-1">i</span>
            </div>
          </div>

          <!-- Assign to Teams — league stores only -->
          <div v-if="isLeague" class="wx-edit-product-modal-12">
            <div class="wx-edit-product-modal-14">Assign to Teams</div>
            <div class="wx-edit-product-modal-15">
              Choose which teams wear this product. Leave empty to make it a <strong class="wx-create-group-modal-12">league-wide item</strong> — available to every shopper on the storefront when published.
            </div>
            <RosterAssignField variant="dropdown" direction="down" :value="rosters" :on-change="(v) => (rosters = v)" :accent="accent" />
          </div>

          <!-- Price Settings -->
          <div class="wx-edit-product-modal-12">
            <div class="wx-edit-product-modal-16">Price Settings</div>
            <div v-for="(row, i) in pricingRows" :key="row.size" :style="{ marginBottom: i < pricingRows.length - 1 ? '22px' : 0 }">
              <div class="wx-edit-product-modal-17">
                <div v-for="h in ['SIZE', 'BASE COST', 'DEALER PROFIT', 'TEAM PROFIT', 'RETAIL']" :key="h" class="wx-edit-product-modal-18">{{ h }}</div>
              </div>
              <div class="wx-edit-product-modal-19">
                <div class="wx-edit-product-modal-20">{{ row.size }}</div>
                <div class="wx-edit-product-modal-21">${{ parseFloat(row.base).toFixed(2) }}</div>
                <div class="wx-team-database-modal-22">
                  <div class="wx-unit-toggle-1">
                    <button type="button" @click="updateRow(i, 'dealerUnit', '$')" :style="{ background: row.dealerUnit === '$' ? '#0e0e10' : '#fff', color: row.dealerUnit === '$' ? '#fff' : '#0e0e10' }" class="wx-unit-btn-1">$</button>
                    <button type="button" @click="updateRow(i, 'dealerUnit', '%')" :style="{ background: row.dealerUnit === '%' ? '#0e0e10' : '#fff', color: row.dealerUnit === '%' ? '#fff' : '#0e0e10' }" class="wx-unit-btn-1">%</button>
                  </div>
                  <input type="number" :value="row.dealer" @input="updateRow(i, 'dealer', $event.target.value)" class="wx-edit-product-modal-22">
                </div>
                <div class="wx-team-database-modal-22">
                  <div class="wx-unit-toggle-1">
                    <button type="button" @click="updateRow(i, 'teamUnit', '$')" :style="{ background: row.teamUnit === '$' ? '#0e0e10' : '#fff', color: row.teamUnit === '$' ? '#fff' : '#0e0e10' }" class="wx-unit-btn-1">$</button>
                    <button type="button" @click="updateRow(i, 'teamUnit', '%')" :style="{ background: row.teamUnit === '%' ? '#0e0e10' : '#fff', color: row.teamUnit === '%' ? '#fff' : '#0e0e10' }" class="wx-unit-btn-1">%</button>
                  </div>
                  <input type="number" :value="row.team" @input="updateRow(i, 'team', $event.target.value)" class="wx-edit-product-modal-22">
                </div>
                <div class="wx-edit-product-modal-23">${{ calcRetail(row) }}</div>
              </div>
            </div>
            <div class="wx-edit-product-modal-24">
              <span class="wx-store-select-row-5">Retail price visible to customers</span>
              <span class="wx-edit-product-modal-25">YOUTH <strong class="wx-tpl-product-card-15">${{ calcRetail(pricingRows[0]) }}</strong>&nbsp;&nbsp;ADULT <strong class="wx-tpl-product-card-15">${{ calcRetail(pricingRows[1]) }}</strong></span>
            </div>
          </div>

          <!-- Confirm Application Sizes -->
          <div class="wx-edit-product-modal-12">
            <div class="wx-edit-product-modal-13">Confirm Application Sizes</div>
            <div class="wx-edit-product-modal-26">
              <div v-for="h in ['TYPE', 'DETAILS', 'COLORS', 'SELECT SIZES', 'NOTES']" :key="h" class="wx-edit-product-modal-18">{{ h }}</div>
            </div>
            <div v-for="(row, ri) in APP_ROWS" :key="ri" class="wx-edit-product-modal-27">
              <div class="wx-saved-asset-card-15">{{ row.type }}</div>
              <div class="wx-cross-store-pending-20">{{ row.detail }}</div>
              <div class="wx-template-repository-4">
                <span v-for="(c, ci) in row.colors" :key="ci" :style="{ borderRadius: '50%', background: c, border: c === '#ffffff' ? '1px solid #d4d4d8' : 'none' }" class="wx-edit-product-modal-28" />
              </div>
              <select class="wx-edit-product-modal-29">
                <option>As Shown</option><option>XS – XL</option><option>S – 2XL</option>
              </select>
              <input placeholder="Optional" class="wx-edit-product-modal-30">
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="wx-edit-product-modal-31">
        <button type="button" @click="onRemove" class="wx-edit-product-modal-32"
          @mouseenter="(e) => e.currentTarget.style.background = '#fff3f2'"
          @mouseleave="(e) => e.currentTarget.style.background = '#fff'">
          <IconTrash :size="15" :style="{ strokeWidth: 2.2 }" /> Remove From Store
        </button>
        <div class="wx-edit-product-modal-33">
          <button type="button" @click="onClose" class="wx-edit-product-modal-34">Cancel</button>
          <button type="button" @click="handleSave" class="wx-edit-product-modal-35">Save Changes</button>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of EditProductModal (workspace asset 15). The inline Toggle/
// UnitToggle/InfoDot helpers are expanded in place; state re-seeds from the
// target's curated config whenever the modal opens or the target id changes.
import Modal from "../Modal.vue";
import { IconX, IconEdit, IconTrash } from "../icons.js";
import RosterAssignField from "./RosterAssignField.vue";

const APP_ROWS = [
  { type: "FRONT NUMBER", detail: "Font: 45", colors: ["#0e0e10", "#e1251b"] },
  { type: "BACK NUMBER", detail: "Font: 45", colors: ["#0e0e10", "#e1251b"] },
  { type: "TEAM NAME", detail: "Font: Arch", colors: ["#ffffff"] },
];

export default {
  name: "WxEditProductModal",
  components: { Modal, IconX, IconEdit, IconTrash, RosterAssignField },
  props: { open: Boolean, target: {}, accent: {}, isLeague: Boolean, assigned: {}, onClose: Function, onSave: Function, onRemove: Function },
  data() {
    return {
      teamRequired: true,
      teamSupplied: false,
      rosters: [],
      pricingRows: [
        { size: "YOUTH", base: 43.13, dealer: 10.00, dealerUnit: "$", team: 5.00, teamUnit: "$" },
        { size: "ADULT", base: 50.41, dealer: 10.00, dealerUnit: "$", team: 5.00, teamUnit: "$" },
      ],
      APP_ROWS,
    };
  },
  computed: {
    seedKey() {
      return [this.open, this.target ? this.target.id : null];
    },
  },
  watch: {
    seedKey: {
      immediate: true,
      handler() {
        if (!this.open || !this.target) return;
        const c = this.target.curated || {};
        this.teamRequired = c.teamSetting !== "team-supplied";
        this.teamSupplied = c.teamSetting === "team-supplied";
        this.rosters = c.rosters || this.assigned || [];
        if (c.pricing) {
          const ay = c.pricing.youth || {};
          const aa = c.pricing.adult || {};
          this.pricingRows = [
            { size: "YOUTH", base: parseFloat(ay.base) || 43.13, dealer: parseFloat(ay.dealer) || 10, dealerUnit: ay.dealerUnit || "$", team: parseFloat(ay.team) || 5, teamUnit: ay.teamUnit || "$" },
            { size: "ADULT", base: parseFloat(aa.base) || 50.41, dealer: parseFloat(aa.dealer) || 10, dealerUnit: aa.dealerUnit || "$", team: parseFloat(aa.team) || 5, teamUnit: aa.teamUnit || "$" },
          ];
        } else {
          this.pricingRows = [
            { size: "YOUTH", base: parseFloat(c.youth) || 43.13, dealer: 10, dealerUnit: "$", team: 5, teamUnit: "$" },
            { size: "ADULT", base: parseFloat(c.adult) || 50.41, dealer: 10, dealerUnit: "$", team: 5, teamUnit: "$" },
          ];
        }
      },
    },
  },
  methods: {
    calcRetail(row) {
      const b = parseFloat(row.base) || 0;
      const d = row.dealerUnit === "$" ? (parseFloat(row.dealer) || 0) : b * (parseFloat(row.dealer) || 0) / 100;
      const t = row.teamUnit === "$" ? (parseFloat(row.team) || 0) : b * (parseFloat(row.team) || 0) / 100;
      return (b + d + t).toFixed(2);
    },
    updateRow(idx, field, val) {
      this.pricingRows = this.pricingRows.map((r, i) => i === idx ? { ...r, [field]: val } : r);
    },
    handleSave() {
      const youth = this.pricingRows[0], adult = this.pricingRows[1];
      const pricing = {
        youth: { base: String(youth.base), dealer: String(youth.dealer), dealerUnit: youth.dealerUnit, team: String(youth.team), teamUnit: youth.teamUnit, retail: this.calcRetail(youth) },
        adult: { base: String(adult.base), dealer: String(adult.dealer), dealerUnit: adult.dealerUnit, team: String(adult.team), teamUnit: adult.teamUnit, retail: this.calcRetail(adult) },
      };
      this.onSave({ teamSetting: this.teamRequired ? "team-required" : this.teamSupplied ? "team-supplied" : "fan-gear", pricing, rosters: this.rosters, youth: this.calcRetail(youth), adult: this.calcRetail(adult) });
    },
  },
};
</script>
