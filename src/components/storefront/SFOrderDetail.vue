<template>
  <div class="sf-fade sfx-product-detail-10">
    <div class="sfx-product-detail-11">
      <div :style="{ maxWidth: desktop ? '820px' : 'none', padding: desktop ? '32px 40px 50px' : '16px 20px 28px' }" class="sfx-pad-1">
        <div class="sfx-order-detail-1">
          <div>
            <h1 class="sf-display sfx-label-row-2" :style="{ fontSize: desktop ? '26px' : '22px', fontWeight: 900 }">Order #{{ o.num }}</h1>
            <div class="sf-mono sfx-order-detail-2">Placed {{ o.date }}</div>
          </div>
          <SFStatus :status="o.status" />
        </div>

        <!-- timeline -->
        <SFCard title="Production Timeline" :style="{ marginBottom: '16px' }">
          <div>
            <div v-for="(t, n) in o.timeline" :key="n" class="sfx-search-bar-1">
              <div class="sfx-order-detail-3">
                <span :style="{ background: t.done ? SF.covered : t.active ? SF.ink : SF.soft2, color: t.done || t.active ? '#fff' : SF.muted2 }" class="sfx-order-detail-4"><IconCheck v-if="t.done" :size="12" :stroke="3" /><span v-else-if="t.active" class="sfx-order-detail-5" /><template v-else></template></span>
                <span v-if="n !== o.timeline.length - 1" :style="{ background: t.done ? SF.covered : SF.line }" class="sfx-order-detail-6" />
              </div>
              <div :style="{ paddingBottom: n === o.timeline.length - 1 ? '0' : '12px' }">
                <div :style="{ fontSize: '14px', fontWeight: t.active ? 700 : 600, color: t.done || t.active ? SF.ink : SF.muted }">{{ t.k }}</div>
                <div class="sf-mono sfx-checkout-12">{{ t.d }}</div>
              </div>
            </div>
          </div>
          <div v-if="o.tracking" class="sfx-order-detail-7">
            <IconTruck :size="18" :style="{ color: SF.muted }" />
            <div class="sfx-team-gear-card-11"><div class="sf-mono sfx-order-detail-8">TRACKING</div><div class="sfx-order-detail-9">{{ o.tracking }}</div></div>
            <SFButton variant="light" size="sm" :on-click="() => S.toast('Opening carrier tracking…')">Track</SFButton>
          </div>
        </SFCard>

        <!-- items -->
        <SFCard title="Items" :style="{ marginBottom: '16px' }">
          <div v-for="(i, n) in o.items" :key="n" :style="{ borderTop: n ? `1px solid ${SF.line2}` : '0' }" class="sfx-checkout-15">
            <SFProductImg :src="i.img" :tone="i.tone" :label="i.name" ratio="1 / 1" :radius="9" pad="8%" :style="{ width: '56px', height: '56px', flexShrink: 0 }" />
            <div class="sfx-cart-modal-9">
              <div class="sfx-order-card-4"><span class="sf-display sfx-checkout-11">{{ i.name }}</span><SFBadge v-if="i.badge" :kind="i.badge" /></div>
              <div class="sf-mono sfx-order-detail-10">SIZE {{ i.size }} · QTY {{ i.qty }}{{ i.name2 ? ` · ${i.name2}` : "" }}</div>
            </div>
            <span class="sf-display sfx-player-kit-card-16" :style="{ color: i.covered ? SF.covered : SF.ink }">{{ i.covered ? "$0.00" : "$" + (i.price * i.qty).toFixed(2) }}</span>
          </div>
          <div class="sfx-order-detail-11">
            <SFSummaryRow label="Subtotal" :value="`$${subtotal.toFixed(2)}`" />
            <SFSummaryRow v-if="contributions > 0" label="Team Contributions" :value="`–$${contributions.toFixed(2)}`" accent />
            <SFSummaryRow label="Shipping" value="Free" />
            <SFSummaryRow label="Total" :value="`$${o.total.toFixed(2)}`" strong />
          </div>
        </SFCard>

        <div :style="{ gridTemplateColumns: desktop ? '1fr 1fr' : '1fr' }" class="sfx-profile-body-1">
          <SFCard title="Shipping">
            <div class="sfx-order-detail-12"><strong class="sfx-checkout-17">{{ o.ship.name }}</strong><br /><span class="sfx-profile-body-13">{{ o.ship.line1 }}{{ o.ship.line2 ? `, ${o.ship.line2}` : "" }}<br />{{ o.ship.city }}, {{ o.ship.state }} {{ o.ship.zip }}</span></div>
          </SFCard>
          <SFCard title="Actions">
            <div class="sfx-cart-modal-14">
              <SFButton variant="light" full size="sm" :on-click="() => S.toast('Items added to your cart')"><IconRepeat :size="15" /> Reorder Items</SFButton>
              <SFButton v-if="o.status === 'processing' && !o.cancelRequested" variant="ghost" full size="sm" :on-click="() => (cancelOrder = o)" :style="{ color: SF.cancel, border: `1.5px solid ${SF.line}` }">Request Cancellation</SFButton>
              <SFButton v-if="!(o.status === 'processing')" variant="ghost" full size="sm" :on-click="() => S.toast('Support request started')"><IconHeadset :size="15" /> Contact Support</SFButton>
            </div>
          </SFCard>
        </div>
      </div>
    </div>
    <SFCancelModal v-if="cancelOrder" :order="cancelOrder" :on-close="() => (cancelOrder = null)" />
  </div>
</template>

<script>
// Vue conversion of SFOrderDetail (storefront asset 14).
import { SF } from "./sf-shared.js";
import { IconCheck, IconTruck, IconRepeat, IconHeadset } from "./sf-icons.js";
import SFStatus from "./SFStatus.vue";
import SFCard from "./SFCard.vue";
import SFProductImg from "./SFProductImg.vue";
import SFBadge from "./SFBadge.vue";
import SFSummaryRow from "./SFSummaryRow.vue";
import SFButton from "./SFButton.vue";
import SFCancelModal from "./SFCancelModal.vue";

export default {
  name: "SFOrderDetail",
  components: { IconCheck, IconTruck, IconRepeat, IconHeadset, SFStatus, SFCard, SFProductImg, SFBadge, SFSummaryRow, SFButton, SFCancelModal },
  inject: { S: "sfStore" },
  data() {
    return { SF, cancelOrder: null };
  },
  computed: {
    o() { return this.S.orders.find((x) => x.id === this.S.route.params.id) || this.S.orders[0]; },
    desktop() { return this.S.mode === "desktop"; },
    subtotal() { return this.o.items.reduce((s, i) => s + (i.covered ? 0 : i.price * i.qty), 0); },
    contributions() { return this.o.items.reduce((s, i) => s + (i.covered ? (i.price || 0) : 0), 0); },
  },
};
</script>
