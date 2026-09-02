<template>
  <div v-if="!rep" />
  <div v-else>
    <div class="wx-rep-block-1">Rep/Dealership</div>
    <div class="wx-delivery-block-4">
      <div class="wx-roster-player-table-16">{{ rep.name }}</div>
      <div><a href="#" @click.prevent class="wx-drawer-header-4">{{ rep.email }}</a></div>
      <div class="wx-roster-group-modal-12">{{ rep.dealership }}</div>
      <div>{{ rep.phone }}</div>
    </div>
  </div>
</template>

<script>
// Vue conversion of RepBlock (workspace asset 22).
export default {
  name: "WxRepBlock",
  props: { rep: {} },
};
</script>
