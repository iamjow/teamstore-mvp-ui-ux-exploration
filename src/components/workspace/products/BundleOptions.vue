<template>
  <div :style="{ border: '1px solid ' + (locked ? '#0e0e10' : '#ececf0'), borderRadius: '8px' }" class="wx-edit-product-drawer-22">
    <span v-if="locked" class="wx-edit-product-drawer-23">STILL EDITABLE</span>
    <div class="wx-edit-product-drawer-16">Bundle Options</div>
    <div class="wx-bundle-options-1">
      How this bundle shows up on the storefront, and how it ships.
    </div>

    <div :style="rowStyle(0)">
      <div class="wx-manage-store-workspace-4">
        <div class="wx-edit-product-drawer-19">Storefront visibility</div>
        <div class="wx-bundle-options-2">
          {{ hidden
            ? "Hidden — shoppers won’t see this bundle in the catalog."
            : "Visible — shoppers see this bundle in the catalog while the store is live." }}
        </div>
      </div>
      <button
        @click="onHidden(!hidden)"
        :title="hidden ? 'Hidden from the storefront — click to show' : 'Visible on the storefront — click to hide'"
        class="wx-bundle-options-3">
        <span :style="{ background: hidden ? '#d4d4d8' : '#1f8a55' }" class="wx-bundle-options-4">
          <span :style="{ left: hidden ? '2px' : '17px' }" class="wx-bundle-options-5" />
        </span>
        <span :style="{ color: hidden ? '#71717a' : '#1f8a55' }" class="wx-bundle-options-6">
          {{ hidden ? "Hidden" : "Visible" }}
        </span>
      </button>
    </div>

    <div :style="rowStyle(1)">
      <div class="wx-manage-store-workspace-4">
        <div class="wx-edit-product-drawer-19">Hide retail price</div>
        <div class="wx-bundle-options-2">
          The catalog card and product page won’t show a price. Shoppers still pay the configured price at checkout — this hides the number, it doesn’t zero it.
        </div>
      </div>
      <BundleToggle :on="hideRetail" :on-change="onHideRetail" />
    </div>

    <div :style="rowStyle(2)">
      <div :style="locked ? { opacity: 0.5 } : {}" class="wx-manage-store-workspace-4">
        <div class="wx-bundle-options-7">
          Free shipping for the bundle<BundleLockChip v-if="locked" />
        </div>
        <div class="wx-bundle-options-2">
          Waives shipping on the whole bundle order line at checkout — not on the rest of the cart.
        </div>
      </div>
      <span :style="locked ? { pointerEvents: 'none', opacity: 0.5, display: 'inline-flex' } : { display: 'inline-flex' }">
        <BundleToggle :on="freeShipping" :on-change="onFreeShipping" />
      </span>
    </div>
  </div>
</template>

<script>
// Vue conversion of BundleOptions (workspace asset 21) — storefront +
// shipping flags. Visibility reuses the one storefront Visible/Hidden control
// every catalog product carries (product.hidden). Display flags stay editable
// in every lock state; free shipping changes order economics, so it locks
// with the commercial fields.
import BundleToggle from "../product-config/BundleToggle.vue";
import BundleLockChip from "./BundleLockChip.vue";

export default {
  name: "WxBundleOptions",
  components: { BundleToggle, BundleLockChip },
  props: { hidden: {}, onHidden: Function, hideRetail: {}, onHideRetail: Function, freeShipping: {}, onFreeShipping: Function, locked: {} },
  methods: {
    rowStyle(i) {
      return {
        display: "flex", alignItems: "center", gap: "20px", padding: "14px 0",
        borderTop: i > 0 ? "1px solid #f1f1f3" : "0",
      };
    },
  },
};
</script>
