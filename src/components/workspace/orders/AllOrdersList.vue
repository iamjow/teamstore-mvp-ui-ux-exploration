<template>
  <OrdersTable :columns="cols">
    <OrdersRow v-for="o in orders" :key="o.id" :columns="cols" :order="o" :store="store" :on-open="onOpen" :accent="o.highlight ? 'highlight' : undefined" />
  </OrdersTable>
</template>

<script>
// Vue conversion of AllOrdersList (workspace asset 22).
import OrdersTable from "./OrdersTable.vue";
import OrdersRow from "./OrdersRow.vue";
import { makeAllOrdersColumns } from "./orders-columns.js";

export default {
  name: "WxAllOrdersList",
  components: { OrdersTable, OrdersRow },
  props: { orders: {}, store: {}, onOpen: {} },
  computed: {
    cols() { return makeAllOrdersColumns(); },
  },
};
</script>
