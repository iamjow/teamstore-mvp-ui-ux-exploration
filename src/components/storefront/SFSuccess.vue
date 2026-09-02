<template>
  <div class="sf-fade sfx-success-1" :style="{ padding: S.mode === 'mobile' ? '40px 24px' : '48px' }">
    <div class="sfx-success-2">
      <div class="sfx-invite-3">
        <span class="sfx-success-3"><IconCheck :size="38" :stroke="2.6" /></span>
      </div>
      <h1 class="sf-display sfx-success-4">You're all set!</h1>
      <p class="sfx-success-5">Your account is connected to your team. Here's what we linked up.</p>

      <div class="sfx-success-6">
        <div class="sf-label sfx-success-7">Connected Team</div>
        <div class="sfx-success-8">
          <SFCrest :size="46" />
          <div>
            <div class="sf-display sfx-success-9">{{ TEAM.name }}</div>
            <div class="sf-mono sfx-success-10">{{ TEAM.season }}</div>
          </div>
        </div>
        <div v-if="S.viewer !== 'fan'" class="sfx-success-11">
          <div class="sf-label sfx-success-7">{{ S.viewer === "parent" ? "Your Players" : "Your Player" }}</div>
          <div class="sfx-success-12">
            <div v-for="p in (S.viewer === 'parent' ? PLAYERS : [PLAYERS[0]])" :key="p.id" class="sfx-success-13">
              <span class="sf-display sfx-success-14">{{ p.number }}</span>
              <span class="sfx-success-15">{{ p.first }} {{ p.last }}</span>
            </div>
          </div>
        </div>
      </div>
      <SFButton variant="primary" full size="lg" :on-click="() => S.resetTo('home')" :style="{ marginTop: '24px' }">Start Shopping <IconArrowRight :size="18" /></SFButton>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFSuccess (storefront asset 8) — account success.
import { TEAM, PLAYERS } from "./sf-data.js";
import { IconCheck, IconArrowRight } from "./sf-icons.js";
import SFCrest from "./SFCrest.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFSuccess",
  components: { IconCheck, IconArrowRight, SFCrest, SFButton },
  inject: { S: "sfStore" },
  data() {
    return { TEAM, PLAYERS };
  },
};
</script>
