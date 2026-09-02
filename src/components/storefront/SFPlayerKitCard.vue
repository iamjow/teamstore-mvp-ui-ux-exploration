<template>
  <div :style="{ border: `1px solid ${included ? (open ? SF.ink : SF.line) : SF.line}`, borderRadius: '14px', opacity: included ? 1 : 0.62 }" class="sfx-player-kit-card-1">
    <!-- header -->
    <div class="sfx-window-banner-4">
      <SFCheckCircle v-if="canExclude" :on="included" :on-click="onToggleInclude" />
      <div v-if="!self" class="sfx-player-kit-card-2">
        <span class="sf-display sfx-player-kit-card-3">{{ num }}</span>
      </div>
      <button class="sf-tap sfx-player-kit-card-4" @click="included ? onToggleOpen() : onToggleInclude()">
        <div class="sfx-cart-modal-9">
          <div v-if="!self" class="sf-mono sf-up sfx-player-kit-card-5">Player {{ index + 1 }}</div>
          <div class="sf-display sfx-player-kit-card-6" :style="{ fontSize: self ? '15px' : '16px', fontWeight: 800, marginTop: self ? '0' : '1px' }">{{ fullName }}</div>
        </div>
        <span v-if="included" class="sfx-player-kit-card-7">
          <span v-if="ready" class="sf-mono sfx-player-kit-card-8"><IconCheck :size="12" :stroke="3" /> Ready</span>
          <span v-else class="sf-mono sfx-player-kit-card-9">{{ done }} / {{ total }} sizes</span>
          <IconChevron :size="18" :style="{ color: SF.muted, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .15s' }" />
        </span>
        <span v-else class="sf-mono sfx-player-kit-card-10">Skipped</span>
      </button>
    </div>

    <!-- collapsed summary strip -->
    <button v-if="included && !open" class="sf-tap sfx-player-kit-card-11" @click="onToggleOpen">
      <span class="sf-mono sfx-player-kit-card-12">{{ summaryBits.join("  ·  ") }}</span>
    </button>

    <!-- excluded note -->
    <button v-if="!included" class="sf-tap sfx-player-kit-card-13" @click="onToggleInclude">
      Not ordering this kit — tap to include
    </button>

    <!-- expanded body -->
    <div v-if="included && open" class="sfx-player-kit-card-14">
      <button v-if="!self && copyFrom" class="sf-tap sfx-player-kit-card-15" @click="onCopySizes">
        <IconLayers :size="13" /> Copy sizes from {{ copyFrom }}
      </button>
      <div v-for="(it, n) in items" :key="it.id" :style="{ paddingTop: n ? '14px' : '0', borderTop: n ? `1px solid ${SF.line2}` : '0' }">
        <div class="sfx-menu-drawer-5">
          <SFProductImg :src="it.img" :tone="it.tone" :label="it.name" ratio="1 / 1" :radius="9" pad="9%" :style="{ width: '52px', height: '52px', flexShrink: 0 }" />
          <div class="sfx-cart-modal-9">
            <div class="sf-display sfx-player-kit-card-16">{{ it.name }}</div>
            <div class="sfx-player-kit-card-17">{{ it.sub }}</div>
          </div>
          <span v-if="cfg[it.id].size" class="sf-mono sfx-player-kit-card-18">SIZE {{ cfg[it.id].size }}</span>
          <SFPrice v-else :value="covered ? 0 : it.retail" :covered="covered" :size="13" align="right" />
        </div>
        <div v-if="it.personalize && !self" class="sfx-player-kit-card-19">
          <SFPersonalize :name="cfg[it.id].name" :number="cfg[it.id].number" :on-name="(v) => setItem(it.id, { name: v })" :on-number="(v) => setItem(it.id, { number: v })" :roster="{ name: player.nameOnJersey, number: player.number }" :taken="taken" />
        </div>
        <div class="sfx-player-kit-card-19">
          <span class="sf-label">Select a Size</span>
          <SFSizeGrid :sizes="it.sizes" :value="cfg[it.id].size" :on-change="(s) => setItem(it.id, { size: s })" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFPlayerKitCard (storefront asset 11) — per-player kit
// accordion. #3: numbers assigned to OTHER rostered players collide-check.
import { SF } from "./sf-shared.js";
import { rosterTakenNumbers } from "./sf-data.js";
import { shortItemName } from "./sf-pdp-shared.js";
import { IconCheck, IconChevron, IconLayers } from "./sf-icons.js";
import SFCheckCircle from "./SFCheckCircle.vue";
import SFProductImg from "./SFProductImg.vue";
import SFPrice from "./SFPrice.vue";
import SFPersonalize from "./SFPersonalize.vue";
import SFSizeGrid from "./SFSizeGrid.vue";

export default {
  name: "SFPlayerKitCard",
  components: { IconCheck, IconChevron, IconLayers, SFCheckCircle, SFProductImg, SFPrice, SFPersonalize, SFSizeGrid },
  props: { player: {}, index: {}, items: {}, cfg: {}, setItem: Function, covered: {}, open: {}, onToggleOpen: Function, included: {}, onToggleInclude: Function, canExclude: {}, copyFrom: {}, onCopySizes: Function, desktop: {} },
  data() {
    return { SF };
  },
  computed: {
    self() { return !!this.player.self; },
    taken() { return this.self ? [] : rosterTakenNumbers(this.player.id); },
    total() { return this.items.length; },
    done() { return this.items.filter((it) => this.cfg[it.id].size).length; },
    ready() { return this.done === this.total; },
    num() { return this.self ? null : String(this.player.number); },
    fullName() { return this.self ? "Your sizes" : `${this.player.first} ${this.player.last}`; },
    summaryBits() {
      const personItem = this.items.find((it) => it.personalize);
      const pCfg = personItem ? this.cfg[personItem.id] : null;
      const bits = [];
      if (pCfg && pCfg.name) bits.push(`${pCfg.name}${pCfg.number ? " #" + pCfg.number : ""}`);
      this.items.forEach((it) => bits.push(`${shortItemName(it.name)} ${this.cfg[it.id].size || "—"}`));
      return bits;
    },
  },
};
</script>
