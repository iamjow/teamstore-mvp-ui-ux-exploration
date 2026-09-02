<template>
  <div :style="{ gridTemplateColumns: desktop ? '1fr 1fr' : '1fr' }" class="sfx-profile-body-1">
    <!-- identity -->
    <SFCard :style="{ gridColumn: desktop ? '1 / -1' : 'auto' }">
      <div class="sfx-profile-body-2">
        <SFCrest :size="52" />
        <div class="sfx-team-gear-card-11">
          <div class="sf-mono sf-up sfx-profile-body-3">{{ TEAM.name }}</div>
          <div class="sf-display sfx-profile-body-4">{{ isFan ? "Jordan Lee" : "Jalen Hurts" }}</div>
          <div class="sf-mono sf-up sfx-profile-body-5">{{ isFan ? "Fan" : S.viewer === "parent" ? "Parent / Guardian" : "Player · #15" }}</div>
        </div>
      </div>
      <div v-if="players.length > 0" class="sfx-product-detail-15">
        <div class="sf-label sfx-profile-body-6">{{ S.viewer === "parent" ? "Players" : "Your Player" }}</div>
        <div class="sfx-profile-body-7">
          <div v-for="p in players" :key="p.id" class="sfx-profile-body-8">
            <span class="sf-display sfx-profile-body-9">{{ p.number }}</span>
            <span class="sfx-desktop-header-11">{{ p.first }} {{ p.last }}</span>
          </div>
        </div>
      </div>
    </SFCard>

    <SFCard title="Account Details" :on-edit="() => {}">
      <div class="sfx-profile-body-10">
        <SFInfoRow label="First Name" :value="isFan ? 'Jordan' : 'Jalen'" />
        <SFInfoRow label="Last Name" :value="isFan ? 'Lee' : 'Hurts'" />
      </div>
      <SFInfoRow label="Phone Number" value="(602) 555-0148" />
      <SFInfoRow label="Contact Email" :value="isFan ? 'jordan.lee@example.com' : 'jalen.hurts@example.com'" />
    </SFCard>

    <SFCard title="Shipping Address" :on-edit="() => {}">
      <div v-for="a in ADDRESSES" :key="a.id" :style="{ borderTop: a.id !== ADDRESSES[0].id ? `1px solid ${SF.line2}` : '0' }" class="sfx-profile-body-11">
        <IconPin :size="18" :style="{ color: SF.muted, marginTop: '2px', flexShrink: 0 }" />
        <div class="sfx-profile-body-12">
          <span class="sfx-checkout-17">{{ a.name }}{{ a.default ? "" : "" }}</span><br />
          <span class="sfx-profile-body-13">{{ a.line1 }}{{ a.line2 ? `, ${a.line2}` : "" }}, {{ a.city }}, {{ a.state }} {{ a.zip }}</span>
        </div>
      </div>
    </SFCard>

    <SFCard title="Preferences" :style="{ gridColumn: desktop ? '1 / -1' : 'auto' }">
      <div v-for="([k, label, sub], n) in prefRows" :key="k" :style="{ borderTop: n ? `1px solid ${SF.line2}` : '0' }" class="sfx-checkout-15">
        <div class="sfx-team-gear-card-11">
          <div class="sfx-success-15">{{ label }}</div>
          <div class="sfx-window-banner-3">{{ sub }}</div>
        </div>
        <SFToggle :on="prefs[k]" :on-change="(v) => (prefs = { ...prefs, [k]: v })" />
      </div>
    </SFCard>
  </div>
</template>

<script>
// Vue conversion of SFProfileBody (storefront asset 14).
import { SF } from "./sf-shared.js";
import { TEAM, PLAYERS, ADDRESSES } from "./sf-data.js";
import { IconPin } from "./sf-icons.js";
import SFCard from "./SFCard.vue";
import SFCrest from "./SFCrest.vue";
import SFInfoRow from "./SFInfoRow.vue";
import SFToggle from "./SFToggle.vue";

export default {
  name: "SFProfileBody",
  components: { IconPin, SFCard, SFCrest, SFInfoRow, SFToggle },
  inject: { S: "sfStore" },
  data() {
    return {
      SF, TEAM, ADDRESSES,
      prefs: { email: true, orders: true, store: false },
      prefRows: [["email", "Email notifications", "News and announcements from your team"], ["orders", "Order updates", "Status changes and shipping alerts"], ["store", "Store updates", "New products and store reminders"]],
    };
  },
  computed: {
    desktop() { return this.S.mode === "desktop"; },
    isFan() { return this.S.viewer === "fan"; },
    players() { return this.S.viewer === "parent" ? PLAYERS : this.S.viewer === "player" ? [PLAYERS[0]] : []; },
  },
};
</script>
