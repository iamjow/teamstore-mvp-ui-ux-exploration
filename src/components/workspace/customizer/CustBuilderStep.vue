<template>
  <div class="wx-cust-builder-step-1">
    <!-- Sidebar -->
    <div class="wx-cust-builder-step-2">
      <button v-for="item in sidebarItems" :key="item.key" @click="tab = item.key" :style="{ background: tab === item.key ? '#f1f1f3' : 'transparent', color: tab === item.key ? '#0e0e10' : '#9a9aa1' }" class="wx-cust-builder-step-3"
        @mouseenter="(e) => { e.currentTarget.style.background = tab === item.key ? '#f1f1f3' : '#fafafa'; e.currentTarget.style.color = '#0e0e10'; }"
        @mouseleave="(e) => { e.currentTarget.style.background = tab === item.key ? '#f1f1f3' : 'transparent'; e.currentTarget.style.color = tab === item.key ? '#0e0e10' : '#9a9aa1'; }"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" v-html="item.svg"></svg>
        <span :style="{ fontSize: '10.5px', fontWeight: tab === item.key ? 700 : 500 }" class="wx-store-side-nav-5">{{ item.label }}</span>
      </button>
    </div>

    <!-- Main -->
    <div class="wx-cust-builder-step-4">
      <!-- Builder toolbar -->
      <div class="wx-cust-builder-step-5">
        <button @click="onBack" class="wx-cust-product-picker-step-20">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg>
          Back to {{ sportLabel }}
        </button>
        <div class="wx-cust-builder-step-6">
          <button v-for="u in [{ label: 'Undo', d: 'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11' }, { label: 'Redo', d: 'M15 14l5-5-5-5M19 9H8.5a5.5 5.5 0 0 0 0 11H13' }]" :key="u.label" class="wx-cust-builder-step-7">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path :d="u.d"/></svg>
            <span class="wx-cust-builder-step-8">{{ u.label }}</span>
          </button>
          <button class="wx-cust-builder-step-7">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>
            <span class="wx-cust-builder-step-8">Help</span>
          </button>
        </div>
        <div class="wx-edit-product-modal-33">
          <button class="wx-cust-builder-step-9">Save</button>
          <button @click="onAddToStore()" class="wx-cust-builder-step-10">Add to Store</button>
        </div>
      </div>

      <!-- Builder body -->
      <div class="wx-cust-builder-step-11">
        <!-- Details panel -->
        <div class="wx-cust-builder-step-12">
          <div v-if="tab === 'details'">
            <div class="wx-cust-builder-step-13">BLB, Set-In, Full Button Jersey</div>
            <div v-for="[k, v] in detailRows" :key="k" class="wx-cust-builder-step-14">
              <span class="wx-cust-builder-step-15">{{ k }}</span>
              <span class="wx-cust-builder-step-16">{{ v }}</span>
            </div>
            <div class="wx-cust-builder-step-17">
              <span class="wx-cust-builder-step-18">Sizing Chart</span>
              <span class="wx-cust-builder-step-18">How to Measure</span>
            </div>
            <div class="wx-bulk-pricing-modal-6">Materials</div>
            <div v-for="(f, i) in fabrics" :key="i" class="wx-cust-builder-step-19">
              <div class="wx-cust-builder-step-20" />
              <div>
                <div class="wx-roster-group-modal-5">{{ f.label }} <span v-if="f.extra" class="wx-cust-builder-step-15">{{ f.extra }}</span></div>
                <div class="wx-cust-builder-step-21">{{ f.desc }}</div>
              </div>
            </div>
          </div>
          <div v-else class="wx-cust-builder-step-22">
            {{ (sidebarItems.find((s) => s.key === tab) || {}).label }} options
          </div>
        </div>

        <!-- Preview panel -->
        <div class="wx-cust-builder-step-23">
          <div class="wx-cust-builder-step-24">
            <img :src="thumbs[activeThumb]" :alt="product ? product.name : 'Jersey'" class="wx-cust-builder-step-25">
          </div>
          <div class="wx-cust-builder-step-26">
            <button v-for="(src, i) in thumbs" :key="i" @click="activeThumb = i" :style="{ borderRadius: '4px', border: activeThumb === i ? '2px solid #0e0e10' : '1px solid #e5e5e9' }" class="wx-cust-builder-step-27">
              <img :src="src" alt="" class="wx-edit-product-modal-7">
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of CustBuilderStep (workspace asset 23) — step 2 of the
// Customize-New-Product workflow. Sidebar icon markup is carried as inner-SVG
// strings rendered via v-html inside the same <svg> shell as the original.
export default {
  name: "WxCustBuilderStep",
  props: { sport: {}, product: {}, onBack: Function, onAddToStore: Function },
  data() {
    return {
      tab: "details",
      activeThumb: 0,
      sidebarItems: [
        { key: "details", label: "Details", svg: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="16" r=".6" fill="currentColor"/>' },
        { key: "options", label: "Options", svg: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.86H5v10h2v-5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v5h2V10h1.15a1 1 0 0 0 .99-.86l.58-3.57a2 2 0 0 0-1.34-2.23z"/>' },
        { key: "customize", label: "Customize", svg: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/>' },
        { key: "applications", label: "Applications", svg: '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>' },
        { key: "summary", label: "Summary", svg: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3" cy="6" r="1"/><circle cx="3" cy="12" r="1"/><circle cx="3" cy="18" r="1"/>' },
      ],
      fabrics: [
        { label: "Fabric Option 1 (Suggested)", extra: "", desc: "100% Polyester · 7.96 oz\nCircular knitted, midweight fabric with high stretch in all directions." },
        { label: "Fabric Option 2", extra: "+$2.00/item", desc: "100% Polyester · 7.96 oz\nCircular knitted, midweight fabric with advanced moisture management." },
      ],
    };
  },
  computed: {
    sportLabel() {
      return this.sport ? this.sport.label : "Basketball";
    },
    photo() {
      return this.product ? this.product.photo : "assets/products/jersey-warriors.png";
    },
    thumbs() {
      return [this.photo, this.photo, this.photo, this.photo];
    },
    detailRows() {
      return [["Price Item", "BSBQT2BJ"], ["Product Line", "Sublimated"], ["Block", "Set-In Full Button Jersey"], ["Style", "Astros"], ["Gender", this.sport && this.sport.gender === "women" ? "Women/Girls" : "Men/Boys"], ["Youth", "$76.67"], ["XS", "$76.67"], ["S – 3XL", "$79.00"], ["4XL – 5XL", "$80.34"]];
    },
  },
};
</script>
