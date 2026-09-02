<template>
  <div class="wx-all-orders-pager-1">
    <div class="wx-all-orders-pager-2">
      <span>Rows per page</span>
      <select @change="onPageSize(Number($event.target.value))" class="wx-all-orders-pager-3">
        <option v-for="n in [10, 25, 50, 100]" :key="n" :value="n" :selected="n === pageSize">{{ n }}</option>
      </select>
      <span class="wx-roster-manager-strip-5">{{ from }}–{{ to }} of {{ total }}</span>
    </div>
    <div class="wx-color-picker-popup-5">
      <button :style="{ ...navBtn, opacity: page === 0 ? .4 : 1 }" :disabled="page === 0" @click="onPage(page - 1)"><IconChevronLeft :size="16" /></button>
      <template v-for="(n, i) in nums" :key="n === '…' ? 'e' + i : n">
        <span v-if="n === '…'" class="wx-all-orders-pager-4">…</span>
        <button v-else @click="onPage(n)" :style="{
          ...navBtn, background: n === page ? '#18181b' : '#fff', color: n === page ? '#fff' : '#18181b',
          fontWeight: n === page ? 700 : 500, borderColor: n === page ? '#18181b' : '#e4e4e7'
        }">{{ n + 1 }}</button>
      </template>
      <button :style="{ ...navBtn, opacity: page >= pageCount - 1 ? .4 : 1 }" :disabled="page >= pageCount - 1" @click="onPage(page + 1)"><IconChevronRight :size="16" /></button>
    </div>
  </div>
</template>

<script>
// Vue conversion of AllOrdersPager (workspace asset 22) — rows-per-page +
// pagination footer.
import { IconChevronLeft, IconChevronRight } from "../icons.js";

export default {
  name: "WxAllOrdersPager",
  components: { IconChevronLeft, IconChevronRight },
  props: { total: {}, page: {}, pageSize: {}, onPage: Function, onPageSize: Function },
  data() {
    return { navBtn: { width: "32px", height: "32px", borderRadius: "8px", border: "1px solid #e4e4e7", background: "#fff", fontSize: "13px", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#18181b" } };
  },
  computed: {
    pageCount() { return Math.max(1, Math.ceil(this.total / this.pageSize)); },
    from() { return this.total === 0 ? 0 : this.page * this.pageSize + 1; },
    to() { return Math.min(this.total, (this.page + 1) * this.pageSize); },
    nums() {
      const nums = [];
      for (let i = 0; i < this.pageCount; i++) {
        if (i === 0 || i === this.pageCount - 1 || Math.abs(i - this.page) <= 1) nums.push(i);
        else if (nums[nums.length - 1] !== "…") nums.push("…");
      }
      return nums;
    },
  },
};
</script>
