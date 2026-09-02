<template>
  <div class="sf-fade sfx-invite-1">
    <!-- hero band -->
    <div :style="{ padding: S.mode === 'mobile' ? '64px 26px 34px' : '56px 48px 40px' }" class="sfx-invite-2">
      <div class="sfx-invite-3"><SFCrest :size="64" color="rgba(255,255,255,.14)" /></div>
      <div class="sf-mono sfx-invite-4">You're invited to the</div>
      <h1 class="sf-display sfx-invite-5" :style="{ fontSize: S.mode === 'mobile' ? '30px' : '38px', fontWeight: 900 }">{{ TEAM.name }}</h1>
      <div class="sf-display sf-up sfx-invite-6">Team Store · {{ TEAM.season }}</div>
      <p class="sfx-invite-7">
        The official store is open — shop as a guest, no account required. Team gear just needs your team code at checkout.
      </p>
    </div>
    <!-- Open access — one storefront, no roles, no account gate. The tiered
        gate appears at checkout only when the cart holds team gear. -->
    <div :style="{ padding: S.mode === 'mobile' ? '22px 22px 12px' : '26px 48px 20px' }" class="sfx-invite-8">
      <div class="sfx-invite-9">
        <div class="sf-display sfx-menu-drawer-6">Everyone shops the same store</div>
        <div class="sfx-invite-10">
          <div class="sfx-invite-11">
            <span class="sfx-invite-12"><IconBag :size="17" /></span>
            <span class="sfx-invite-13"><strong class="sfx-filter-drawer-15">Fan gear</strong> — open to everyone. No code, no account.</span>
          </div>
          <div class="sfx-invite-11">
            <span class="sfx-invite-14"><IconShirt :size="17" /></span>
            <span class="sfx-invite-13"><strong class="sfx-filter-drawer-15">Team required</strong> — enter your team code at checkout so the order reaches your team.</span>
          </div>
          <div class="sfx-invite-11">
            <span class="sfx-invite-15"><IconCheck :size="17" :stroke="2.6" /></span>
            <span class="sfx-invite-13"><strong class="sfx-filter-drawer-15">Team supplied</strong> — team code too; the club covers the cost.</span>
          </div>
        </div>
        <SFButton variant="primary" full size="lg" :on-click="() => S.go('home')">Shop the Store</SFButton>
      </div>
    </div>
    <div class="sfx-invite-16">
      <span class="sfx-invite-17">Every purchase gets a secure emailed link for tracking &amp; changes — no account needed. Have one anyway? </span>
      <button class="sf-link sf-tap sfx-invite-18" @click="S.go('signin')">Sign In</button>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFInvite (storefront asset 8) — invite landing.
import { TEAM } from "./sf-data.js";
import { IconBag, IconShirt, IconCheck } from "./sf-icons.js";
import SFCrest from "./SFCrest.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFInvite",
  components: { IconBag, IconShirt, IconCheck, SFCrest, SFButton },
  inject: { S: "sfStore" },
  data() {
    return { TEAM };
  },
};
</script>
