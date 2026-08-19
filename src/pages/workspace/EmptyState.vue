<template>
  <div class="wx-empty-state-1">
    <div class="wx-empty-state-2">
      <div>
        <h1 class="wx-empty-state-3">TEAM STORES</h1>
        <div class="wx-empty-state-4">
          <span class="wx-empty-state-5">
            <IconStore :size="16" /> 0 Stores
          </span>
          <span class="wx-empty-state-5">
            <IconDollar :size="16" :style="{ color: '#1f9d55' }" />
            <span class="wx-empty-state-6">$0.00</span>
          </span>
        </div>
      </div>
      <div class="wx-empty-state-7">
        <div class="wx-empty-state-8">
          <IconSearch :size="16" :style="{ position: 'absolute', left: '12px', color: '#9a9aa1' }" />
          <input placeholder="Search by name, email, or order number" class="wx-empty-state-9">
        </div>
        <button class="wx-empty-state-10">
          <IconSliders :size="18" />
        </button>
      </div>
    </div>

    <div class="wx-empty-state-11">
      <div class="wx-empty-state-12">
        There are currently no available team stores yet.
      </div>
      <div class="wx-empty-state-13">
        Get started by creating a new store!
      </div>
      <Button variant="primary" size="lg" @click="onCreate">Create Store</Button>
    </div>
  </div>
</template>

<script>
// Vue conversion of the empty state (workspace asset 7) — matches screenshot 1.
import { IconStore, IconDollar, IconSearch, IconSliders } from "../../components/workspace/icons.js";
import Button from "../../components/workspace/Button.vue";

export default {
  name: "WxEmptyState",
  components: { IconStore, IconDollar, IconSearch, IconSliders, Button },
  props: { onCreate: Function },
};
</script>
