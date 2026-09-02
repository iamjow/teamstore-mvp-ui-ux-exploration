<template>
  <div class="sf-fade sfx-product-detail-10">
    <SFSheetHeader :title="b.name" :on-close="() => S.back()" />
    <div class="sf-pdp-scroll sfx-product-detail-11">
      <div :style="{ maxWidth: desktop ? '760px' : 'none', padding: desktop ? '30px 40px 40px' : '16px 20px 24px' }" class="sfx-pad-1">
        <!-- hero -->
        <div :style="{ gridTemplateColumns: b.items.length === 2 ? '1fr 1fr' : '1fr' }" class="sfx-bundle-detail-1">
          <SFProductImg v-for="it in b.items" :key="it.id" :src="it.img" :tone="it.tone" :label="it.name" ratio="1 / 1" :radius="14" pad="9%" />
          <div class="sfx-product-card-2"><SFBadge :kind="b.teamSetting === 'supplied' ? 'supplied' : 'required'" /></div>
        </div>

        <!-- coverage / savings callout -->
        <div :style="{ background: b.covered ? SF.coveredBg : SF.navySoft }" class="sfx-bundle-detail-2">
          <span :style="{ color: b.covered ? SF.covered : SF.navy }" class="sfx-bundle-detail-3"><IconShield v-if="b.covered" :size="20" /><IconLayers v-else :size="20" /></span>
          <div class="sfx-team-gear-card-11">
            <div class="sf-display sfx-player-kit-card-16" :style="{ color: b.covered ? SF.covered : SF.navy }">{{ b.covered ? "Covered by your team" : "Bundle & save" }}</div>
            <div class="sfx-bundle-detail-4">{{ b.covered ? "Your team fee covers this required kit — you pay $0 per player. Just confirm sizes." : "Buying the kit saves vs. buying each piece on its own." }}</div>
          </div>
          <SFPrice :value="pr.value" :msrp="pr.msrp" :covered="pr.covered" :size="17" align="right" />
        </div>

        <!-- per-player config -->
        <div class="sfx-bundle-detail-5">
          <SFSectionTitle>{{ sectionTitle }}</SFSectionTitle>
          <p v-if="hasPlayers && players.length > 1" class="sfx-bundle-detail-6">
            Both of your rostered players need this kit. Confirm each one below — names and numbers are pre-filled from the team roster.
          </p>
          <div class="sfx-cart-modal-14">
            <SFPlayerKitCard
              v-for="(pl, i) in players"
              :key="pl.id" :player="pl" :index="i" :items="b.items" :covered="b.covered"
              :cfg="cfg[pl.id]" :set-item="(iid, patch) => setItem(pl.id, iid, patch)"
              :open="isOpen(pl.id)" :on-toggle-open="() => toggleOpen(pl.id)"
              :included="included[pl.id]" :on-toggle-include="() => toggleInclude(pl.id)" :can-exclude="canExclude"
              :copy-from="i > 0 ? players[0].first : null" :on-copy-sizes="() => copySizes(pl.id, players[0].id)"
              :desktop="desktop"
            />
          </div>
        </div>
      </div>
    </div>
    <SFAddBar>
      <div v-if="hasPlayers && players.length > 1 && !closed" class="sfx-product-detail-7">
        <span class="sf-mono sf-up sfx-bundle-detail-7">{{ incPlayers.length }} {{ incPlayers.length === 1 ? "kit" : "kits" }} · {{ incPlayers.length * b.items.length }} items</span>
        <span class="sf-display sfx-bundle-detail-8" :style="{ color: b.covered ? SF.covered : SF.ink }">{{ b.covered ? "$0.00" : `$${grandTotal.toFixed(2)}` }}</span>
      </div>
      <SFButton v-if="closed" full size="lg" disabled>Ordering Closed</SFButton>
      <SFButton v-else full size="lg" :on-click="add" :disabled="!allReady">{{ btnLabel }}</SFButton>
    </SFAddBar>
  </div>
</template>

<script>
// Vue conversion of SFBundleDetail (storefront asset 11) — bundle PDP
// (multi-player aware). #3: buyer-entered jersey numbers are rejected when
// they collide with the roster; #5: buyer-assigned numbers/names write back.
import { SF } from "./sf-shared.js";
import { getProduct, PLAYERS, rosterTakenNumbers, numberConflict, rosterWriteBack } from "./sf-data.js";
import { cardPrice } from "./sf-cards-shared.js";
import { uid } from "./sf-pdp-shared.js";
import { IconShield, IconLayers } from "./sf-icons.js";
import SFSheetHeader from "./SFSheetHeader.vue";
import SFProductImg from "./SFProductImg.vue";
import SFBadge from "./SFBadge.vue";
import SFPrice from "./SFPrice.vue";
import SFSectionTitle from "./SFSectionTitle.vue";
import SFPlayerKitCard from "./SFPlayerKitCard.vue";
import SFAddBar from "./SFAddBar.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFBundleDetail",
  components: { IconShield, IconLayers, SFSheetHeader, SFProductImg, SFBadge, SFPrice, SFSectionTitle, SFPlayerKitCard, SFAddBar, SFButton },
  inject: { S: "sfStore" },
  data() {
    const b = getProduct(this.S.route.params.id);
    const viewer = this.S.viewer;
    const players = viewer === "fan" ? [{ id: "self", self: true }] : viewer === "player" ? [PLAYERS[0]] : PLAYERS;
    return {
      SF,
      // cfg[playerId][itemId] = { size, qty, name, number }
      cfg: Object.fromEntries(players.map((pl) => [pl.id, Object.fromEntries(b.items.map((it) => [it.id, {
        size: null, qty: 1,
        name: it.personalize && !pl.self ? (pl.nameOnJersey || "").toUpperCase() : "",
        number: it.personalize && !pl.self ? String(pl.number || "") : "",
      }]))])),
      included: Object.fromEntries(players.map((pl) => [pl.id, true])),
      openSet: players.map((pl) => pl.id),
    };
  },
  computed: {
    b() { return getProduct(this.S.route.params.id); },
    desktop() { return this.S.mode === "desktop"; },
    closed() { return this.S.windowState === "closed"; },
    pr() { return cardPrice(this.b, this.S.viewer); },
    players() {
      const viewer = this.S.viewer;
      if (viewer === "fan") return [{ id: "self", self: true }];
      if (viewer === "player") return [PLAYERS[0]];
      return PLAYERS;
    },
    hasPlayers() { return !this.players[0].self; },
    canExclude() { return this.players.length > 1; },
    incPlayers() { return this.players.filter((pl) => this.included[pl.id]); },
    allReady() { return this.incPlayers.length > 0 && this.incPlayers.every((pl) => this.playerReady(pl)); },
    perKit() { return this.b.items.reduce((n, it) => n + (this.b.covered ? 0 : it.retail), 0); },
    grandTotal() { return this.incPlayers.length * this.perKit; },
    btnLabel() {
      if (!this.incPlayers.length) return "Select a player to continue";
      if (!this.allReady) return "Select all sizes to continue";
      const n = this.incPlayers.length;
      const noun = this.players[0].self ? "Add Bundle to Cart" : n === 1 ? "Add Kit to Cart" : n === 2 ? "Add Both Kits to Cart" : `Add ${n} Kits to Cart`;
      return this.b.covered ? noun : `${noun} · $${this.grandTotal.toFixed(2)}`;
    },
    sectionTitle() { return this.hasPlayers ? (this.players.length > 1 ? "Configure for Each Player" : "Configure Your Kit") : "Configure Each Item"; },
  },
  methods: {
    playerReady(pl) { return this.b.items.every((it) => this.cfg[pl.id][it.id].size); },
    setItem(pid, iid, patch) { this.cfg = { ...this.cfg, [pid]: { ...this.cfg[pid], [iid]: { ...this.cfg[pid][iid], ...patch } } }; },
    copySizes(pid, fromId) { this.cfg = { ...this.cfg, [pid]: Object.fromEntries(this.b.items.map((it) => [it.id, { ...this.cfg[pid][it.id], size: this.cfg[fromId][it.id].size }])) }; },
    isOpen(id) { return this.openSet.includes(id); },
    toggleOpen(id) { this.openSet = this.openSet.includes(id) ? this.openSet.filter((x) => x !== id) : [...this.openSet, id]; },
    toggleInclude(id) { this.included = { ...this.included, [id]: !this.included[id] }; },
    add() {
      const b = this.b;
      if (!this.incPlayers.length) { this.S.toast("Select at least one player"); return; }
      if (!this.allReady) { this.S.toast("Select a size for each item"); return; }
      // #3 — reject any buyer-entered jersey number that collides with the roster.
      for (const pl of this.incPlayers) {
        if (pl.self) continue;
        const taken = rosterTakenNumbers(pl.id);
        for (const it of b.items) {
          if (!it.personalize) continue;
          if (String(pl.number || "").trim()) continue; // roster-locked numbers can't conflict
          const conflict = numberConflict(this.cfg[pl.id][it.id].number, taken);
          if (conflict) { this.S.toast(`#${conflict.number} (${pl.first}) is taken by ${conflict.who}`); return; }
        }
      }
      // #5 — write buyer-assigned numbers/names back to the roster.
      this.incPlayers.forEach((pl) => {
        if (pl.self) return;
        const first = b.items.find((it) => it.personalize);
        if (first) rosterWriteBack(pl.id, { number: this.cfg[pl.id][first.id].number, nameOnJersey: this.cfg[pl.id][first.id].name });
      });
      const items = [];
      this.incPlayers.forEach((pl) => {
        b.items.forEach((it) => {
          const c = this.cfg[pl.id][it.id];
          const covered = b.covered;
          items.push({
            uid: uid(), pid: it.id,
            bundleId: pl.self ? b.id : `${b.id}:${pl.id}`,
            bundleLabel: pl.self ? b.name : `${b.name} · ${pl.first} ${pl.last}`,
            playerLabel: pl.self ? null : `${pl.first} ${pl.last}`,
            name: it.name, sub: it.sub, img: it.img, tone: it.tone, size: c.size, qty: c.qty,
            personalization: { name: c.name, number: c.number }, badge: b.teamSetting,
            price: covered ? 0 : it.retail, covered, msrp: it.msrp,
          });
        });
      });
      this.S.addToCart(items, b.name);
    },
  },
};
</script>
