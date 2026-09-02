<template>
  <div v-if="open && groups.length" class="wx-submit-order-modal-1" @click="onClose">
    <div @click.stop class="wx-submit-order-modal-2">
      <!-- Header -->
      <div class="wx-submit-order-modal-3">
        <div class="wx-submit-order-modal-4">
          <h2 class="wx-submit-order-modal-5">
            Submit {{ groups.length > 1 ? "Orders" : "Order" }}
          </h2>
          <span class="wx-edit-product-modal-21">
            {{ itemCount }} {{ itemCount === 1 ? "item" : "items" }} · {{ groups.length }} shipping {{ groups.length === 1 ? "group" : "groups" }}
          </span>
        </div>
        <button @click="onClose" aria-label="Close" class="wx-submit-order-modal-6"
          @mouseenter="$event.currentTarget.style.background = '#f4f4f6'"
          @mouseleave="$event.currentTarget.style.background = 'transparent'">
          <IconX :size="20" />
        </button>
      </div>

      <!-- Body -->
      <div class="wx-submit-order-modal-7">
        <!-- Left rail — shipping / payment / billing -->
        <div class="wx-submit-order-modal-8">
          <div :style="{ ...label, marginBottom: '16px' }">Shipping Details</div>
          <div class="wx-submit-order-modal-9">
            <div class="wx-submit-order-modal-10">
              {{ shipName }}<br />
              <span class="wx-roster-player-table-16">101760 Beatle Dr.</span><br />
              <span class="wx-roster-player-table-16">Bakersfield, CA 90564</span>
            </div>
            <button aria-label="Edit shipping" class="wx-submit-order-modal-11"
              @mouseenter="$event.currentTarget.style.color = '#0e0e10'"
              @mouseleave="$event.currentTarget.style.color = '#9a9aa1'">
              <IconEdit :size="15" />
            </button>
          </div>

          <div :style="{ ...label, marginBottom: '12px' }">Payment Method</div>
          <label class="wx-submit-order-modal-12">PO Number</label>
          <input :value="po" @input="po = $event.target.value" class="wx-submit-order-modal-13"
            @focus="$event.currentTarget.style.borderColor = '#0e0e10'"
            @blur="$event.currentTarget.style.borderColor = '#d4d4d8'" />

          <div :style="{ ...label, marginBottom: '12px' }">Billing Address</div>
          <div class="wx-store-point-of-contact-2">
            Same as shipping address
          </div>
        </div>

        <!-- Right rail — summary + grouped details -->
        <div class="wx-submit-order-modal-14">
          <div class="wx-submit-order-modal-15">
            <div :style="{ ...label, marginBottom: '16px' }">Order Summary</div>
            <div class="wx-step-stores-11">
              <SummaryLine label="Subtotal" :value="fmt(subtotal)" />
              <SummaryLine v-if="feeTotal > 0" label="Minimum Quantity Fee" :value="fmt(feeTotal)" accent />
              <div class="wx-submit-order-modal-16" />
              <div class="wx-submit-order-modal-17">
                <span class="wx-team-canvas-view-26">TOTAL</span>
                <span class="wx-submit-order-modal-18">{{ fmt(total) }}</span>
              </div>
            </div>
          </div>

          <div class="wx-submit-order-modal-19">
            <div :style="{ ...label, marginBottom: '16px' }">Order Details</div>
            <div class="wx-access-apply-form-10">
              <div v-for="g in groups" :key="g.shippingGroup" class="wx-review-products-3">
                <div class="wx-submit-order-modal-20">
                  <div>
                    <div class="wx-submit-order-modal-sub-label">Shipping Group</div>
                    <div class="wx-submit-order-modal-21">{{ g.title || g.shippingGroup }}</div>
                  </div>
                  <div v-if="g.fee > 0" class="wx-league-settings-20">
                    <span class="wx-submit-order-modal-22">Minimum Quantity Fee</span>
                    <span class="wx-submit-order-modal-23">{{ fmt(g.fee) }}</span>
                  </div>
                </div>
                <div>
                  <div v-for="(r, i) in g.rows" :key="r.id || i" :style="{ borderTop: i === 0 ? 'none' : '1px solid #f3f3f4' }" class="wx-submit-order-modal-24">
                    <div class="wx-confirm-sizes-modal-7">
                      <OrderThumb :product="r.product" :store="store" />
                      <div class="wx-submit-order-modal-25">
                        {{ (r.product?.title || "Item").toUpperCase() }}
                      </div>
                    </div>
                    <div class="wx-submit-order-modal-26">{{ r.size || "—" }}</div>
                    <div class="wx-submit-order-modal-27">{{ r.qty || 1 }}</div>
                    <div class="wx-submit-order-modal-28">
                      {{ fmt(SUBMIT_UNIT_PRICE(r.product) * (r.qty || 1)) }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="wx-submit-order-modal-29">
        <button @click="onClose" class="wx-submit-order-modal-30">Cancel</button>
        <button @click="onConfirm && onConfirm({ po, total, itemCount, groups })" class="wx-submit-order-modal-31"
          @mouseenter="$event.currentTarget.style.background = '#26262b'"
          @mouseleave="$event.currentTarget.style.background = '#0e0e10'">
          Confirm · {{ fmt(total) }}
        </button>
      </div>
      <component :is="'style'">{{ modalCss }}</component>
    </div>
  </div>
</template>

<script>
// Vue conversion of SubmitOrderModal (workspace asset 22) — scalable
// order-review modal shown when a Rep submits one pending order or all of
// them. `groups` is an array of { shippingGroup, fee, rows:[{product,size,qty}] }.
// The original's unused `subLabel` style const is not carried (the
// wx-submit-order-modal-sub-label class carries it).
import { IconX, IconEdit } from "../icons.js";
import OrderThumb from "./OrderThumb.vue";
import SummaryLine from "./SummaryLine.vue";

export const SUBMIT_UNIT_PRICE = (p) =>
  p?.kind === "jersey" ? 48.95 :
  p?.kind === "shorts" ? 32.00 :
  p?.kind === "backpack" ? 40.00 : 45.00;

export default {
  name: "WxSubmitOrderModal",
  components: { IconX, IconEdit, OrderThumb, SummaryLine },
  props: { open: {}, groups: { default: () => [] }, store: {}, onClose: Function, onConfirm: {} },
  data() {
    return {
      po: "8084640218",
      label: { fontSize: "12px", fontWeight: 800, letterSpacing: ".10em", color: "#0e0e10", textTransform: "uppercase" },
      modalCss: `
          @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
          @keyframes popIn { from { opacity:0; transform: translateY(12px) scale(.98) } to { opacity:1; transform: translateY(0) scale(1) } }
        `,
    };
  },
  computed: {
    subtotal() { return this.groups.reduce((s, g) => s + this.groupSubtotal(g), 0); },
    feeTotal() { return this.groups.reduce((s, g) => s + (g.fee || 0), 0); },
    total() { return this.subtotal + this.feeTotal; },
    itemCount() { return this.groups.reduce((s, g) => s + g.rows.reduce((n, r) => n + (r.qty || 1), 0), 0); },
    shipName() { return this.store?.contactName || "George Harrison"; },
  },
  methods: {
    SUBMIT_UNIT_PRICE,
    groupSubtotal(g) { return g.rows.reduce((s, r) => s + SUBMIT_UNIT_PRICE(r.product) * (r.qty || 1), 0); },
    fmt(n) { return `$${n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`; },
  },
};
</script>
