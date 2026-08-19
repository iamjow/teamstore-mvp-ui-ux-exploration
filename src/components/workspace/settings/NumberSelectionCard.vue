<template>
  <div class="wx-fundraising-report-1">
    <DetailCard title="Jersey number selection" desc="Decide who chooses jersey numbers for numbered team gear.">
      <button v-for="o in opts" :key="o.key" type="button" @click="onUpdateStore && onUpdateStore({ numberSelection: o.key }); onToast && onToast('Number selection updated');" :style="{ border: '1px solid ' + (mode === o.key ? '#0e0e10' : '#ececf0'), borderRadius: '8px' }" class="wx-number-selection-card-1">
        <span :style="{ width: '16px', height: '16px', borderRadius: '999px', border: '2px solid ' + (mode === o.key ? '#e1251b' : '#d4d4d8'), background: mode === o.key ? '#e1251b' : '#fff', boxShadow: 'inset 0 0 0 3px #fff', flexShrink: 0, marginTop: '2px' }" />
        <span><strong class="wx-phone-field-6">{{ o.title }}</strong><span class="wx-number-selection-card-2">{{ o.desc }}</span></span>
      </button>
      <div class="wx-number-selection-card-3">
        {{ mode === "manager" ? "Number entry lives on the roster (My Team tab). Duplicate-number rules from Roster Rules still apply." : "Number entry appears on the buyer product page. Duplicate-number rules from Roster Rules still apply." }}
      </div>
    </DetailCard>
  </div>
</template>

<script>
// Vue conversion of NumberSelectionCard (workspace asset 28 leaf, pulled
// forward for phase 8b) — 3.4 jersey number selection. The inline `radio`
// style helper is expanded at its call site.
import DetailCard from "./DetailCard.vue";

const OPTS = [
  { key: "manager", title: "Team manager chooses on behalf of players", desc: "The manager assigns each player's jersey number on the roster. Buyers see their assigned number on the product page — no number entry at checkout." },
  { key: "player", title: "Players choose their own numbers", desc: "Buyers enter a jersey number on the product page when ordering numbered gear. The roster fills in as orders come through." },
];

export default {
  name: "WxNumberSelectionCard",
  components: { DetailCard },
  props: { store: {}, onUpdateStore: {}, onToast: {} },
  data() {
    return { opts: OPTS };
  },
  computed: {
    mode() { return this.store.numberSelection || "manager"; },
  },
};
</script>
