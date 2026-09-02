<template>
  <div v-if="order" class="wx-order-detail-drawer-1" @click="onClose">
    <div @click.stop :class="INT ? 'wx-order-detail-drawer-3' : 'wx-order-detail-drawer-2'">
      <DrawerHeader :order="order" :on-close="onClose" />
      <DrawerCrumbs :view="view" :on-view="(v) => (view = v)" />
      <DrawerOrderView v-if="view === 'order'" :order="order" :items="items" :store="store" :on-open-item="(it) => { activeItem = it; view = 'item'; }" />
      <DrawerBody v-else :order="activeItem || order" :store="store" />
      <DrawerActions :order="order" />
    </div>
    <component :is="'style'">{{ drawerCss }}</component>
  </div>
</template>

<script>
// Vue conversion of OrderDetailDrawer (workspace asset 22) — order detail
// drawer. View/active item re-sync when a different order is opened (new
// object each time the drawer opens).
import DrawerHeader from "./DrawerHeader.vue";
import DrawerCrumbs from "./DrawerCrumbs.vue";
import DrawerOrderView from "./DrawerOrderView.vue";
import DrawerBody from "./DrawerBody.vue";
import DrawerActions from "./DrawerActions.vue";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxOrderDetailDrawer",
  components: { DrawerHeader, DrawerCrumbs, DrawerOrderView, DrawerBody, DrawerActions },
  props: { order: {}, store: {}, onClose: Function },
  data() {
    return {
      INT: INTEGRATION.on,
      view: this.order?.__initialView || "item", // 'order' or 'item'
      activeItem: this.order,
      drawerCss: `
        @keyframes drawerFade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes drawerSlide { from { transform: translateX(40px); opacity: .4 } to { transform: translateX(0); opacity: 1 } }
      `,
    };
  },
  computed: {
    items() { return this.order.__siblings && this.order.__siblings.length ? this.order.__siblings : [this.activeItem]; },
  },
  watch: {
    order(order) {
      this.view = order?.__initialView || "item";
      this.activeItem = order;
    },
  },
};
</script>
