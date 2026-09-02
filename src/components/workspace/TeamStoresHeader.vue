<template>
  <header class="wx-team-stores-header-1">
    <!-- Left — brand mark + wordmark → landing -->
    <a href="#" @click="goLanding" title="Team Stores home" class="wx-team-stores-header-2">
      <BrandMark variant="ink" :height="38" />
      <span class="wx-team-stores-header-3" />
      <span class="wx-team-stores-header-4">TEAM STORES</span>
    </a>

    <!-- Center — section nav -->
    <NavTabs :tabs="tabs" :active="active" :on-change="onChange" />

    <!-- Right — account -->
    <a href="#" @click.prevent="onAccount && onAccount()" title="My account" :style="{ color: active === 'account' ? '#e1251b' : '#0e0e10' }" class="wx-team-stores-header-5">
      <span class="wx-team-stores-header-6">{{ accountName || "MY ACCOUNT" }}</span>
      <IconUser :size="22" :stroke="1.7" />
    </a>
  </header>
</template>

<script>
// Vue conversion of the Team Stores workspace header (workspace asset 3) —
// single unified bar: brand mark + "TEAM STORES" wordmark (→ landing page),
// centered OVERVIEW / STORES nav, and a MY ACCOUNT affordance on the right.
import { BrandMark, IconUser } from "./icons.js";
import NavTabs from "./NavTabs.vue";
import { INTEGRATION } from "./integration.js";

export default {
  name: "WxTeamStoresHeader",
  components: { BrandMark, IconUser, NavTabs },
  props: {
    active: { type: String, default: "overview" },
    onChange: Function,
    onGoLanding: Function,
    onAccount: Function,
    accountName: {},
  },
  data() {
    // The integrated fork adds the PRODUCT VAULT tab between STORES and SETTINGS.
    return {
      tabs: INTEGRATION.on
        ? [
          { id: "overview", label: "OVERVIEW" },
          { id: "stores", label: "STORES" },
          { id: "vault", label: "PRODUCT VAULT" },
          { id: "wsettings", label: "SETTINGS" },
        ]
        : [
          { id: "overview", label: "OVERVIEW" },
          { id: "stores", label: "STORES" },
          { id: "wsettings", label: "SETTINGS" },
        ],
    };
  },
  methods: {
    goLanding(e) {
      e && e.preventDefault();
      this.onGoLanding && this.onGoLanding();
    },
  },
};
</script>
