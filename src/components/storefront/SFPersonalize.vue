<template>
  <div>
    <div class="sfx-search-bar-1">
      <div class="sfx-cart-modal-9">
        <div v-if="roster" class="sfx-label-row-1">
          <span class="sf-label sfx-label-row-2">Name on Jersey</span>
          <button v-if="nameDirty" class="sf-tap sfx-label-row-3" @click="onName(rName)"><IconRepeat :size="11" /> Reset</button>
          <span v-else class="sf-mono sfx-label-row-4"><IconCheck :size="11" :stroke="3" /> From roster</span>
        </div>
        <span v-else class="sf-label">Name on Jersey</span>
        <div :style="{ border: fieldBorder(nameDirty), borderRadius: '4px' }" class="sfx-personalize-2">
          <IconShirt :size="18" :style="{ color: SF.muted, flexShrink: 0 }" />
          <input :value="name" @input="onName($event.target.value.toUpperCase())" placeholder="LAST NAME" maxlength="14" class="sfx-personalize-3" />
        </div>
      </div>
      <div class="sfx-personalize-4">
        <div class="sfx-label-row-1">
          <span class="sf-label sfx-label-row-2">{{ roster ? "Number" : "Player Number" }}</span>
          <span v-if="numLocked" class="sf-mono sfx-personalize-1"><IconLock :size="10" /> Locked</span>
        </div>
        <div :style="{ border: numBorder, borderRadius: '4px', background: numLocked ? SF.soft : '#fff' }" class="sfx-personalize-5">
          <IconHash :size="16" :style="{ color: SF.muted, flexShrink: 0 }" />
          <input :value="number" :disabled="numLocked" @input="onNumber($event.target.value.replace(/\D/g, '').slice(0, 2))" placeholder="00" inputmode="numeric" :style="{ color: numLocked ? SF.muted : SF.ink, cursor: numLocked ? 'not-allowed' : 'text' }" class="sfx-personalize-6" />
        </div>
      </div>
    </div>
    <div v-if="conflict" class="sf-mono sfx-personalize-7">
      <IconAlert :size="12" /> Number {{ conflict.number }} is taken by {{ conflict.who }}
    </div>
  </div>
</template>

<script>
// Vue conversion of SFPersonalize (storefront asset 11) — personalization
// inputs, optionally pre-populated from roster data. The inline labelRow
// helper is expanded per call site. #4: a roster-carried number is pre-filled
// and locked; #3: buyer-entered numbers collide-check against the roster.
import { SF } from "./sf-shared.js";
import { numberConflict } from "./sf-data.js";
import { IconRepeat, IconCheck, IconShirt, IconLock, IconHash, IconAlert } from "./sf-icons.js";

export default {
  name: "SFPersonalize",
  components: { IconRepeat, IconCheck, IconShirt, IconLock, IconHash, IconAlert },
  props: { name: {}, number: {}, onName: Function, onNumber: Function, roster: {}, taken: {} },
  data() {
    return { SF };
  },
  computed: {
    rName() { return this.roster ? (this.roster.name || "").toUpperCase() : null; },
    rNum() { return this.roster ? String(this.roster.number || "") : null; },
    nameDirty() { return this.roster && this.name !== this.rName; },
    numDirty() { return this.roster && this.number !== this.rNum; },
    numLocked() { return !!(this.roster && this.rNum); },
    conflict() { return this.numLocked ? null : numberConflict(this.number, this.taken); },
    numBorder() {
      return this.conflict
        ? `1px solid ${SF.cancel}`
        : this.numLocked
          ? `1px solid ${SF.line}`
          : this.fieldBorder(this.numDirty);
    },
  },
  methods: {
    fieldBorder(dirty) { return `1px solid ${this.roster && !dirty ? "#bfe0cc" : SF.field}`; },
  },
};
</script>
