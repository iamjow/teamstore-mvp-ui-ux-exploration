<template>
  <!-- Empty (pre-first-store) dashboard -->
  <div v-if="isEmpty" class="wx-overview-dashboard-1">
    <div class="wx-overview-dashboard-2">
      <div>
        <h1 :style="{ color: OV_INK }" :class="INT ? 'wx-overview-dashboard-83' : 'wx-overview-dashboard-3'">Overview</h1>
        <div :style="{ color: OV_MUTED }" class="wx-overview-dashboard-4">Launch your first store to start tracking performance</div>
      </div>
      <div class="wx-empty-state-7">
        <button @click="onAdd" :style="{ background: OV_INK }" class="wx-overview-dashboard-5">
          <IconPlus :size="16" :style="{ strokeWidth: 2.4 }" /> Add Store
        </button>
        <button disabled class="wx-overview-dashboard-6">
          <IconStore :size="16" /> All Stores <IconChevron :size="15" />
        </button>
      </div>
    </div>
    <div class="wx-overview-dashboard-7">
      <div v-for="c in GHOST_KPI" :key="c.label" :style="{ border: `1px solid ${OV_LINE}`, borderRadius: '12px' }" class="wx-overview-dashboard-8">
        <div class="wx-stat-card-2">
          <span class="wx-overview-dashboard-9">{{ c.label }}</span>
          <span class="wx-overview-dashboard-10"><component :is="c.icon" :size="18" /></span>
        </div>
        <div class="wx-overview-dashboard-11">—</div>
        <div class="wx-overview-dashboard-12">{{ c.hint }}</div>
      </div>
    </div>
    <div :style="{ border: `1px solid ${OV_LINE}`, borderRadius: '12px' }" class="wx-overview-dashboard-13">
      <div class="wx-feature-gate-7">
        <div class="wx-overview-dashboard-14">
          <IconStore :size="22" :style="{ color: OV_RED }" />
        </div>
        <div>
          <div :style="{ color: OV_INK }" class="wx-overview-dashboard-15">Your dashboard is ready — no stores are live yet</div>
          <div :style="{ color: OV_MUTED }" class="wx-overview-dashboard-16">Revenue, orders, and analytics populate the moment a store goes live and receives its first order.</div>
        </div>
      </div>
      <button @click="onGoStores" :style="{ background: OV_INK }" class="wx-overview-dashboard-17">
        Create a Store →
      </button>
    </div>
    <div class="wx-overview-dashboard-18">
      <div class="wx-overview-dashboard-19">
        <Panel title="Profit">
          <div class="wx-overview-dashboard-20">
            <div class="wx-overview-dashboard-21">
              <div v-for="i in [0, 1, 2, 3, 4]" :key="i" class="wx-overview-dashboard-22" />
            </div>
            <div :style="{ borderLeft: `1px solid ${OV_LINE}`, borderBottom: `1px solid ${OV_LINE}` }" class="wx-revenue-chart-3">
              <div v-for="i in [0, 1, 2, 3]" :key="i" :style="{ top: `${(i / 4) * 100}%` }" class="wx-revenue-chart-4" />
              <div class="wx-overview-dashboard-23">
                <div v-for="(h, i) in GHOST_BARS" :key="i" class="wx-overview-dashboard-24">
                  <div :style="{ height: `${h}%` }" class="wx-overview-dashboard-25" />
                  <span class="wx-overview-dashboard-26">{{ GHOST_MONTHS[i] }}</span>
                </div>
              </div>
              <div class="wx-overview-dashboard-27">
                <div class="wx-overview-dashboard-28">
                  <IconTrendUp :size="20" :style="{ color: '#c4c4c8' }" />
                </div>
                <div class="wx-overview-dashboard-29">
                  <div :style="{ color: OV_INK }" class="wx-overview-dashboard-30">Performance Charting</div>
                  <div :style="{ color: OV_MUTED }" class="wx-overview-dashboard-31">This space will evolve into a dynamic snapshot of your monthly team store profit margins as orders roll in.</div>
                </div>
              </div>
            </div>
          </div>
        </Panel>
        <Panel title="Top Performing Stores" action="All stores →" :on-action="onGoStores">
          <div>
            <div :style="{ borderBottom: `1px solid ${OV_LINE}` }" class="wx-overview-dashboard-32">
              <span>Store</span><span class="wx-league-settings-20">Orders</span><span class="wx-league-settings-20">Revenue</span><span class="wx-league-settings-20">Trend</span>
            </div>
            <div v-for="(w, i) in [80, 65, 55, 45, 35]" :key="i" class="wx-overview-dashboard-33">
              <div class="wx-tsp-eyebrow-1">
                <div class="wx-overview-dashboard-34" />
                <div class="wx-overview-dashboard-35">
                  <div :style="{ width: w + 'px' }" class="wx-overview-dashboard-36" />
                  <div :style="{ width: Math.round(w * 0.6) + 'px' }" class="wx-overview-dashboard-37" />
                </div>
              </div>
              <div class="wx-overview-dashboard-38"><div class="wx-overview-dashboard-22" /></div>
              <div class="wx-overview-dashboard-38"><div class="wx-overview-dashboard-39" /></div>
              <div class="wx-overview-dashboard-38"><div class="wx-overview-dashboard-40" /></div>
            </div>
            <div class="wx-overview-dashboard-41">
              <div :style="{ color: OV_MUTED }" class="wx-overview-dashboard-42">Store rankings will appear once sales begin</div>
              <button @click="onGoStores" :style="{ border: `1px solid ${OV_LINE}`, borderRadius: '7px', color: OV_INK }" class="wx-overview-dashboard-43">Create a Store →</button>
            </div>
          </div>
        </Panel>
      </div>
      <div class="wx-access-apply-form-10">
        <Panel title="Active Ordering Windows">
          <div v-for="i in [0, 1, 2]" :key="i" :style="{ borderBottom: `1px solid ${OV_LINE}` }" class="wx-overview-dashboard-44">
            <div class="wx-archive-store-modal-2">
              <div class="wx-overview-dashboard-34" />
              <div class="wx-overview-dashboard-45">
                <div class="wx-overview-dashboard-46" />
                <div class="wx-overview-dashboard-47" />
              </div>
              <div class="wx-overview-dashboard-48" />
            </div>
            <div class="wx-overview-dashboard-49" />
          </div>
          <div :style="{ color: OV_MUTED }" class="wx-overview-dashboard-50">Active ordering window cutoffs will organize and countdown automatically here once your stores go live.</div>
        </Panel>
        <Panel title="Roster Bank">
          <div v-for="i in [0, 1]" :key="i" :style="{ borderBottom: `1px solid ${OV_LINE}` }" class="wx-overview-dashboard-51">
            <div class="wx-overview-dashboard-34" />
            <div class="wx-overview-dashboard-45">
              <div class="wx-overview-dashboard-52" />
              <div class="wx-overview-dashboard-53" />
            </div>
            <div class="wx-overview-dashboard-54" />
          </div>
          <div :style="{ color: OV_MUTED }" class="wx-overview-dashboard-50">Team-gear checkout captures will queue here as proposed players once buyers opt in — commit them to rosters in one click.</div>
        </Panel>
        <Panel title="Payouts">
          <div class="wx-overview-dashboard-55">
            <div>
              <div class="wx-overview-dashboard-56">$—</div>
              <div class="wx-overview-dashboard-57">Available to pay out</div>
            </div>
            <div class="wx-overview-dashboard-58" />
          </div>
          <div v-for="label in ['Pending clearance', 'Paid this season']" :key="label" class="wx-overview-dashboard-59">
            <span class="wx-overview-dashboard-60">
              <span class="wx-overview-dashboard-61" /> {{ label }}
            </span>
            <span class="wx-overview-dashboard-62">$—</span>
          </div>
          <div :style="{ borderTop: `1px solid ${OV_LINE}` }" class="wx-overview-dashboard-63">Payout status, pending banking clearances, and active ordering window cutoffs will organize themselves automatically right here.</div>
        </Panel>
      </div>
    </div>
  </div>

  <!-- Live dashboard -->
  <div v-else class="wx-overview-dashboard-64">
    <!-- Page heading -->
    <div class="wx-overview-dashboard-2">
      <div>
        <h1 :style="{ color: OV_INK }" class="wx-overview-dashboard-65">Overview</h1>
        <div :style="{ color: OV_MUTED }" class="wx-overview-dashboard-66">Your stores at a glance: activity, performance, and what needs attention.</div>
      </div>
      <div class="wx-empty-state-7">
        <button @click="onAdd" :style="{ background: OV_INK }" class="wx-overview-dashboard-5">
          <IconPlus :size="16" :style="{ strokeWidth: 2.4 }" /> Add Store
        </button>
        <StoreScopeSelector :stores="stores" :scope="scope" :on-change="(v) => (scope = v)" />
        <div class="wx-list-toolbar-1">
          <input :value="search" @input="search = $event.target.value" placeholder="Search Team Stores" class="wx-list-toolbar-2">
          <IconSearch :size="16" :style="{ position: 'absolute', right: '12px', color: '#9a9aa1' }" />
        </div>
      </div>
    </div>

    <!-- Quick access — frequently visited stores -->
    <FrequentlyVisitedShelf :stores="stores" :on-manage-store="onManageStore" :on-go-stores="onGoStores" />

    <!-- KPI row -->
    <div class="wx-overview-dashboard-67">
      <span :style="{ color: OV_MUTED }" class="wx-frequently-visited-shelf-4">Performance summary</span>
      <span class="wx-frequently-visited-shelf-5">
        {{ scope.size
          ? `Performance across ${scope.size} selected store${scope.size > 1 ? "s" : ""}`
          : `Performance across ${stores.length} stores${leagues.length ? ` and ${leagues.length} league${leagues.length > 1 ? "s" : ""}` : ""}` }}
      </span>
    </div>
    <div class="wx-overview-dashboard-7">
      <StatCard label="Total Revenue" :value="ovFmt(totalRevenue)" delta="12.4%" delta-dir="up" sub="vs last month">
        <template #icon><IconDollar :size="18" /></template>
      </StatCard>
      <StatCard label="Orders" :value="orders.toLocaleString()" delta="8.1%" delta-dir="up" sub="vs last month" :on-click="onViewOrders">
        <template #icon><IconReceipt :size="18" /></template>
      </StatCard>
      <StatCard label="Active Stores" :value="String(liveCount)" :sub="`${stores.length} total`">
        <template #icon><IconStore :size="18" /></template>
      </StatCard>
      <StatCard label="Avg. Order Value" :value="ovFmt(aov)" delta="3.2%" delta-dir="down" sub="vs last month">
        <template #icon><IconWallet :size="18" /></template>
      </StatCard>
    </div>

    <!-- Main content — full-width stacked panels -->
    <div class="wx-overview-dashboard-19">
      <Panel title="Profit" subtitle="Gross revenue minus manufacturing cost (COGS), platform fee, sales tax, and team fundraising.">
        <template #right><RevenueScaleToggle :scale="profitScale" :on-change="(v) => (profitScale = v)" /></template>
        <RevenueChart :total-revenue="totalProfit" :scale="profitScale" />
      </Panel>

      <Panel title="Top Performing Stores" action="All stores →" :on-action="onGoStores">
        <div>
          <!-- head -->
          <div :style="{ borderBottom: `1px solid ${OV_LINE}`, color: OV_MUTED }" class="wx-overview-dashboard-68">
            <TopSortHead label="Store" sort-key="name" :sort="topSort" :on-sort="toggleTopSort" />
            <TopSortHead label="Store Created" sort-key="created" :sort="topSort" :on-sort="toggleTopSort" />
            <TopSortHead label="Orders" sort-key="orders" :sort="topSort" :on-sort="toggleTopSort" align="right" :pad="24" />
            <TopSortHead label="Revenue" sort-key="revenue" :sort="topSort" :on-sort="toggleTopSort" align="right" :pad="24" />
            <TopSortHead label="Avg. Order Value" sort-key="aov" :sort="topSort" :on-sort="toggleTopSort" align="right" :pad="24" />
            <TopSortHead label="% of Total Rev." sort-key="pctOfTotal" :sort="topSort" :on-sort="toggleTopSort" align="right" />
            <TopSortHead label="Completion" sort-key="completion" :sort="topSort" :on-sort="toggleTopSort" align="right" />
            <TopSortHead label="Trend" sort-key="trend" :sort="topSort" :on-sort="toggleTopSort" align="right" />
          </div>
          <button v-for="s in sortedTop" :key="s.id" @click="onManageStore && onManageStore(s.id)" class="wx-overview-dashboard-69"
            @mouseenter="(e) => (e.currentTarget.style.background = '#fafafb')"
            @mouseleave="(e) => (e.currentTarget.style.background = 'transparent')">
            <span class="wx-overview-dashboard-70">
              <span :style="{ background: s.color }" class="wx-roster-bank-row-2">{{ s.mono }}</span>
              <span class="wx-store-select-row-3">
                <span :style="{ color: OV_INK }" class="wx-roster-bank-row-3">{{ s.name }}</span>
                <span :style="{ color: OV_MUTED }" class="wx-overview-dashboard-71">{{ s.sport }}</span>
              </span>
            </span>
            <span :style="{ color: OV_MUTED }" class="wx-overview-dashboard-72">{{ s.created }}</span>
            <span :style="{ color: OV_INK }" class="wx-overview-dashboard-73">{{ s.orders }}</span>
            <span :style="{ color: OV_INK }" class="wx-overview-dashboard-74">{{ ovFmt(s.revenue) }}</span>
            <span :style="{ color: OV_INK }" class="wx-overview-dashboard-73">{{ ovFmt(s.aov) }}</span>
            <span class="wx-overview-dashboard-75">
              <span :style="{ color: OV_INK }" class="wx-overview-dashboard-72">{{ s.pctOfTotal.toFixed(1) }}%</span>
              <span class="wx-overview-dashboard-76">
                <span :style="{ width: `${Math.min(s.pctOfTotal, 100)}%`, background: OV_INK }" class="wx-overview-dashboard-77" />
              </span>
            </span>
            <span class="wx-overview-dashboard-75">
              <span :style="{ color: OV_INK }" class="wx-overview-dashboard-72">
                {{ s.completion }}% <span :style="{ color: OV_MUTED }" class="wx-overview-dashboard-78">· {{ s.rosterOrdered }}/{{ s.rosterSize }}</span>
              </span>
              <span class="wx-overview-dashboard-76">
                <span :style="{ width: `${Math.min(s.completion, 100)}%`, background: s.completion >= 80 ? OV_GREEN : '#e0a92b' }" class="wx-overview-dashboard-77" />
              </span>
            </span>
            <span :style="{ color: s.trend >= 0 ? OV_GREEN : OV_RED }" class="wx-overview-dashboard-79">
              <IconTrendUp v-if="s.trend >= 0" :size="14" /><IconTrendDown v-else :size="14" />{{ Math.abs(s.trend) }}%
            </span>
          </button>
          <div v-if="top.length === 0" :style="{ color: OV_MUTED }" class="wx-overview-dashboard-80">No stores yet.</div>
        </div>
      </Panel>

      <Panel title="Active Ordering Windows">
        <template v-if="windows.length">
          <OrderingWindowRow v-for="w in windows" :key="w.id" v-bind="w" />
        </template>
        <div v-else :style="{ color: OV_MUTED }" class="wx-overview-dashboard-81">No open windows.</div>
        <div :style="{ color: OV_MUTED }" class="wx-overview-dashboard-82">
          <IconClock :size="14" /> {{ windows.length }} window{{ windows.length === 1 ? "" : "s" }} open now
        </div>
      </Panel>

      <Panel title="Roster Bank" subtitle="Checkout captures awaiting roster review" :style="{ marginTop: '16px' }">
        <template v-if="bankRows.length">
          <RosterBankRow v-for="b in bankRows" :key="b.id" v-bind="b" :on-review="() => onManageStore && onManageStore(b.id, 'roster')" />
        </template>
        <div v-else :style="{ color: OV_MUTED }" class="wx-overview-dashboard-81">No captures waiting — team-gear orders with roster opt-in land here.</div>
        <div :style="{ color: OV_MUTED }" class="wx-overview-dashboard-82">
          <IconBankInbox :size="14" /> {{ bankTotal }} proposed player{{ bankTotal === 1 ? "" : "s" }} across {{ bankRows.length }} store{{ bankRows.length === 1 ? "" : "s" }} — commit them in My Teams
        </div>
      </Panel>
    </div>
  </div>
</template>

<script>
// Vue conversion of OverviewDashboard (workspace asset 13) — aggregate
// executive dashboard across every store & league, plus the pre-first-store
// ghost variant. The multi-select store scope (empty = all stores) recomputes
// every KPI/panel against just the selected stores.
import { OV_INK, OV_MUTED, OV_LINE, OV_RED, OV_GREEN, ovFmt } from "../../components/workspace/overview/ov.js";
import { WASATCH_BANK_SEED, BAYSHORE_BANK_SEED, bankSeedCounts } from "../../components/workspace/roster-bank-seeds.js";
import { IconPlus, IconStore, IconChevron, IconSearch, IconDollar, IconReceipt, IconWallet, IconClock, IconTrendUp, IconTrendDown, IconBankInbox } from "../../components/workspace/icons.js";
import Panel from "../../components/workspace/overview/Panel.vue";
import StatCard from "../../components/workspace/overview/StatCard.vue";
import RevenueScaleToggle from "../../components/workspace/overview/RevenueScaleToggle.vue";
import RevenueChart from "../../components/workspace/overview/RevenueChart.vue";
import OrderingWindowRow from "../../components/workspace/overview/OrderingWindowRow.vue";
import TopSortHead from "../../components/workspace/overview/TopSortHead.vue";
import RosterBankRow from "../../components/workspace/overview/RosterBankRow.vue";
import { INTEGRATION } from "../../components/workspace/integration.js";
import StoreScopeSelector from "../../components/workspace/overview/StoreScopeSelector.vue";
import FrequentlyVisitedShelf from "../../components/workspace/overview/FrequentlyVisitedShelf.vue";

export default {
  name: "WxOverviewDashboard",
  components: {
    IconPlus, IconStore, IconChevron, IconSearch, IconDollar, IconReceipt, IconWallet, IconClock, IconTrendUp, IconTrendDown, IconBankInbox,
    Panel, StatCard, RevenueScaleToggle, RevenueChart, OrderingWindowRow, TopSortHead, RosterBankRow, StoreScopeSelector, FrequentlyVisitedShelf,
  },
  props: {
    stores: { type: Array, default: () => [] },
    leagues: { type: Array, default: () => [] },
    onManageStore: Function, onGoStores: Function, onViewOrders: Function, onAdd: Function,
    isEmpty: { type: Boolean, default: false },
  },
  data() {
    return {
      INT: INTEGRATION.on,
      search: "",
      scope: new Set(),
      profitScale: "month",
      topSort: { key: "revenue", dir: "desc" },
      OV_INK, OV_MUTED, OV_LINE, OV_RED, OV_GREEN,
      GHOST_BARS: [32, 48, 68, 42, 58, 78, 88, 92, 55],
      GHOST_MONTHS: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      GHOST_KPI: [
        { label: "Total Revenue", icon: IconDollar, hint: "Your total cumulative payout revenue and performance trends will track here in real time." },
        { label: "Orders", icon: IconReceipt, hint: "Order volume across all active stores will accumulate and display here as your athletes shop." },
        { label: "Active Stores", icon: IconStore, hint: "The count of live, order-accepting stores in your portfolio will reflect here automatically." },
        { label: "Avg. Order Value", icon: IconWallet, hint: "Average dollars spent per order — a key indicator of athlete basket size — will populate here." },
      ],
    };
  },
  computed: {
    scoped() {
      return this.scope.size ? this.stores.filter((s) => this.scope.has(s.id)) : this.stores;
    },
    totalRevenue() {
      return this.scoped.reduce((s, x) => s + (x.revenue || 0), 0) || 18420;
    },
    // Profit = gross revenue minus COGS, platform fee, sales tax, and team
    // fundraising (when applicable). Modeled here at a blended ~34% net margin.
    totalProfit() {
      return Math.round(this.totalRevenue * 0.34);
    },
    liveCount() {
      return this.scoped.filter((s) => s.live || s.status === "active").length || this.scoped.length;
    },
    orders() {
      return Math.max(Math.round(this.totalRevenue / 46), this.scoped.length * 8);
    },
    aov() {
      return this.orders ? this.totalRevenue / this.orders : 0;
    },
    // Active ordering windows (set-window stores not yet closed).
    windows() {
      const today = new Date("2026-06-04");
      // Staggered seed windows — distinct start dates per team, spans of 30 / 60 / 90 days.
      const seedWinStart = ["2026-05-20", "2026-05-01", "2026-04-10", "2026-05-25"];
      const seedWinSpan = [30, 60, 90, 60];
      return this.scoped
        .map((s, i) => {
          const startISO = s.storeOpenStart || seedWinStart[i % 4];
          const start = new Date(startISO);
          const end = s.storeOpenEnd
            ? new Date(s.storeOpenEnd)
            : new Date(new Date(startISO).getTime() + seedWinSpan[i % 4] * 86400000);
          const total = Math.max((end - start) / 86400000, 1);
          const elapsed = Math.min(Math.max((today - start) / 86400000, 0), total);
          const daysLeft = Math.max(Math.round((end - today) / 86400000), 0);
          return {
            id: s.id,
            name: s.teamName || s.storeTitle,
            color: s.teamColors?.[0] || "#1d3a8a",
            mono: (s.teamName || s.storeTitle || "T").slice(0, 2).toUpperCase(),
            pct: Math.round((elapsed / total) * 100),
            daysLeft,
            raised: s.revenue || 0,
            startDate: start,
            endDate: end,
          };
        })
        .sort((a, b) => a.daysLeft - b.daysLeft)
        .slice(0, 4);
    },
    // Roster Bank rollup — proposed players waiting in each store's bank zone
    // (seeded captures + live storefront captures from the consent-gated gate).
    bankRows() {
      let liveCaps = 0;
      try { liveCaps = (JSON.parse(localStorage.getItem("prolook_bank_captures_v1") || "[]") || []).length; } catch (e) {}
      return this.scoped.map((s) => {
        const prof = s.rosterProfile;
        const bulk = prof === "teams-only" ? { ...bankSeedCounts(WASATCH_BANK_SEED), team: "18 teams mapped · no rosters yet · " + (s.sport || "—") }
          : prof === "unstructured" ? { ...bankSeedCounts(BAYSHORE_BANK_SEED), team: "No teams set up · store-wide backlog" } : null;
        return {
          id: s.id,
          name: s.teamName || s.storeTitle,
          color: s.teamColors?.[0] || "#1d3a8a",
          mono: (s.teamName || s.storeTitle || "T").slice(0, 2).toUpperCase(),
          team: bulk ? bulk.team : ((s.storeType || "league") === "league" ? "Lone Peak 8U" : (s.teamName || "Team Roster")) + " · " + (s.sport || "—"),
          proposed: bulk ? bulk.proposed : 4 + liveCaps,
          captures: bulk ? bulk.captures : 6 + liveCaps,
        };
      }).sort((a, b) => b.proposed - a.proposed).slice(0, 4);
    },
    bankTotal() {
      return this.bankRows.reduce((n, b) => n + b.proposed, 0);
    },
    // Top stores leaderboard
    top() {
      return [...this.scoped]
        .sort((a, b) => (b.revenue || 0) - (a.revenue || 0))
        .slice(0, 5)
        .map((s, i) => {
          const rev = s.revenue || 0;
          const ords = Math.round(rev / 44) + 6;
          const rosterSize = [58, 55, 62, 48, 40][i] ?? 50;
          const ordered = [92, 85, 78, 71, 64][i] ?? 60;
          const seedCreated = ["2026-01-14", "2026-02-03", "2026-02-27", "2026-03-19", "2026-04-08"];
          const createdISO = s.createdDate || s.storeOpenStart || seedCreated[i % 5];
          const created = new Date(createdISO).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
          const createdTs = new Date(createdISO).getTime();
          return {
            id: s.id,
            name: s.teamName || s.storeTitle,
            color: s.teamColors?.[0] || "#1d3a8a",
            mono: (s.teamName || s.storeTitle || "T").slice(0, 2).toUpperCase(),
            sport: s.sport || "—",
            created,
            createdTs,
            orders: ords,
            revenue: rev,
            aov: ords ? rev / ords : 0,
            pctOfTotal: this.totalRevenue ? (rev / this.totalRevenue) * 100 : 0,
            rosterSize,
            rosterOrdered: Math.round((ordered / 100) * rosterSize),
            completion: ordered,
            trend: [12.4, 8.1, -3.2, 5.6, 2.1][i] ?? 1.0,
          };
        });
    },
    sortedTop() {
      const { key, dir } = this.topSort;
      const mul = dir === "asc" ? 1 : -1;
      return [...this.top].sort((a, b) => {
        if (key === "name") return a.name.localeCompare(b.name) * mul;
        const ka = key === "created" ? a.createdTs : a[key];
        const kb = key === "created" ? b.createdTs : b[key];
        return ((ka || 0) - (kb || 0)) * mul;
      });
    },
  },
  methods: {
    ovFmt,
    toggleTopSort(key) {
      const s = this.topSort;
      this.topSort = s.key === key ? { key, dir: s.dir === "desc" ? "asc" : "desc" } : { key, dir: "desc" };
    },
  },
};
</script>
