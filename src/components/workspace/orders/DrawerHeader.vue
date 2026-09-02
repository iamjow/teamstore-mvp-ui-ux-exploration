<template>
  <div class="wx-drawer-header-1">
    <button @click="onClose" class="wx-drawer-header-2" title="Close (Esc)">
      <IconX :size="22" />
    </button>
    <div class="wx-step-stores-11">
      <div class="wx-drawer-header-3">
        Web Order #:{{ " " }}<a href="#" @click.prevent class="wx-drawer-header-4">{{ order.webOrderNum }}</a>
      </div>
      <div class="wx-drawer-header-5">
        Factory Order #:{{ " " }}<a href="#" @click.prevent class="wx-drawer-header-4">{{ order.factoryOrderNum }}</a>
      </div>
      <div class="wx-drawer-header-6">{{ order.organization }}</div>
      <div class="wx-cross-store-pending-18">
        <span class="wx-summary-row-2">Cart Name:</span> {{ order.cartName }}
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of DrawerHeader (workspace asset 22).
import { IconX } from "../icons.js";

export default {
  name: "WxDrawerHeader",
  components: { IconX },
  props: { order: {}, onClose: Function },
};
</script>
