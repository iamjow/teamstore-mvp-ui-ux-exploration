// Column definitions for the orders tables (workspace asset 22). The React
// column `render` functions return elements — here they return Vue vnodes via
// h(); consumers render them through the RenderCell functional component.
import { h } from "vue";
import ProductCell from "./ProductCell.vue";
import BlueLink from "./BlueLink.vue";
import DueDateCell from "./DueDateCell.vue";
import StatusBadge from "./StatusBadge.vue";

// Tiny functional component: renders a column's render(o, store) vnode inside
// a template.
export const RenderCell = (props) => props.render(props.o, props.store);
RenderCell.props = ["render", "o", "store"];

export function commonRightCols({ onOpen }) {
  return [
  { key: "sport", label: "Sport", w: ".9fr" },
  { key: "quantity", label: "Quantity", w: ".7fr", render: (o) => h("span", { class: "wx-orders-overview-1" }, o.quantity) },
  { key: "shippingGroup", label: "Shipping Group", w: ".9fr" },
  { key: "dueDate", label: "Due/Ship Date", w: "1.2fr", render: (o) => h(DueDateCell, { date: o.dueDate, status: o.status }) },
  { key: "status", label: "Status", w: "1.3fr", render: (o) => h(StatusBadge, { status: o.status, tracking: o.tracking }) }];
}

// "All Orders" merges rep-placed (My) and fan-placed (Fan) orders into one
// table. It carries both the Rep and Customer columns; rep-placed rows show
// "—" for Customer since there's no external buyer.
export function makeAllOrdersColumns() {
  return [
  { key: "product", label: "Product", w: "1.5fr", alwaysOn: true, render: (o, store) => h(ProductCell, { product: o.product, store }), csv: (o) => o.product?.title || "" },
  { key: "organization", label: "Organization", w: "1.1fr", render: (o) =>
    h("div", { class: "wx-overview-dashboard-35" }, [h("span", null, o.organization)]),
  },
  { key: "factoryOrderNum", label: "Factory Order #", w: "1fr", render: (o) => h(BlueLink, null, () => o.factoryOrderNum) },
  { key: "webOrderNum", label: "Web Order #", w: "1fr", render: (o) => h(BlueLink, null, () => o.webOrderNum) },
  { key: "cartName", label: "Cart Name", w: "1fr" },
  { key: "customer", label: "Customer", w: "1fr", render: (o) => o.customer || "—" },
  { key: "rep", label: "Rep", w: ".9fr" },
  ...commonRightCols({})];
}
