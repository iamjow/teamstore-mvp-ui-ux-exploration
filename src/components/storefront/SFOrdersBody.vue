<template>
  <div>
    <div class="sfx-orders-body-1">
      <div class="sfx-collection-3">
        <IconSearch :size="18" :stroke="1.8" :style="{ color: SF.muted }" />
        <input :value="q" @input="q = $event.target.value" placeholder="Search orders" class="sfx-orders-body-2" />
      </div>
      <div class="sfx-bottom-nav-3">
        <button class="sf-tap sfx-orders-body-3" @click="sortOpen = !sortOpen" aria-label="Sort"><IconSort :size="17" /><template v-if="desktop">{{ sort }}</template></button>
        <div v-if="sortOpen" class="sfx-orders-body-4">
          <button v-for="o in SORTS" :key="o" class="sf-tap sfx-collection-6" @click="sort = o; sortOpen = false;" :style="{ background: o === sort ? SF.soft : '#fff' }">{{ o }}</button>
        </div>
      </div>
    </div>
    <div :style="{ gridTemplateColumns: desktop ? '1fr 1fr' : '1fr' }" class="sfx-profile-body-1">
      <SFOrderCard v-for="o in list" :key="o.id" :o="o" :on-open="() => S.go('orderDetail', { id: o.id })" :on-cancel="() => onCancel(o)" />
    </div>
  </div>
</template>

<script>
// Vue conversion of SFOrdersBody (storefront asset 14).
import { SF } from "./sf-shared.js";
import { IconSearch, IconSort } from "./sf-icons.js";
import SFOrderCard from "./SFOrderCard.vue";

export default {
  name: "SFOrdersBody",
  components: { IconSearch, IconSort, SFOrderCard },
  inject: { S: "sfStore" },
  props: { onCancel: Function },
  data() {
    return { SF, q: "", sort: "Newest First", sortOpen: false, SORTS: ["Newest First", "Oldest First", "Highest Total", "Lowest Total", "Status"] };
  },
  computed: {
    desktop() { return this.S.mode === "desktop"; },
    list() {
      const q = this.q;
      let list = this.S.orders.filter((o) => !q || `#${o.num} ${o.items.map((i) => i.name).join(" ")}`.toLowerCase().includes(q.toLowerCase()));
      if (this.sort === "Highest Total") list = [...list].sort((a, b) => b.total - a.total);
      if (this.sort === "Lowest Total") list = [...list].sort((a, b) => a.total - b.total);
      return list;
    },
  },
};
</script>
