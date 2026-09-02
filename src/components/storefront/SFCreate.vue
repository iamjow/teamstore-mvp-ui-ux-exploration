<template>
  <div class="sf-fade sfx-create-1">
    <SFOnbHeader title="Create Account" :on-back="() => S.resetTo('invite')" />
    <div :style="{ padding: S.mode === 'mobile' ? '22px 22px 30px' : '26px 48px 44px' }" class="sfx-create-2">
      <p class="sfx-create-3">{{ isFan ? "Create your account to get started." : "We matched your invite to the roster. Confirm your details to get started." }}</p>

      <div v-if="!isFan" class="sfx-cart-modal-14">
        <div class="sfx-create-4">
          <span class="sf-label sfx-create-5">Your Players</span>
          <span class="sf-mono sfx-create-6">From team roster</span>
        </div>
        <SFRosterPlayer v-for="p in players" :key="p.id" :p="p" :on-remove="() => (players = players.filter((x) => x.id !== p.id))" />
        <SFAddPlayer v-if="adding" :on-cancel="() => (adding = false)" :on-add="(np) => { players = [...players, np]; adding = false; }" />
        <button v-else type="button" class="sf-tap sfx-create-7" @click="adding = true"><IconPlus :size="16" /> Add a player</button>
      </div>

      <div class="sfx-add-player-3">
        <SFField label="First Name"><SFInput :value="f.first" @input="setF('first', $event)" /></SFField>
        <SFField label="Last Name"><SFInput :value="f.last" @input="setF('last', $event)" /></SFField>
      </div>
      <SFField label="Email">
        <SFInput v-if="isFan" type="email" placeholder="you@example.com" :value="f.email === 'jhurts.parent@grizzlies.team' ? '' : f.email" @input="setF('email', $event)" />
        <div v-else class="sfx-bottom-nav-3">
          <SFInput type="email" :value="f.email" readonly disabled :style="{ background: SF.soft, color: SF.muted, paddingRight: '40px', cursor: 'not-allowed' }" />
          <span class="sfx-create-8"><IconLock :size="15" /></span>
        </div>
        <span v-if="!isFan" class="sfx-create-9">Matched from your team roster invite.</span>
      </SFField>
      <SFField label="Phone Number (optional)"><SFInput type="tel" placeholder="(555) 555-5555" :value="f.phone" @input="setF('phone', $event)" /></SFField>
      <SFField v-if="!S.bypassPassword" label="Password">
        <SFInput type="password" placeholder="Create a password" :value="f.pass" @input="setF('pass', $event)" :style="passErr ? { borderColor: '#d9534f' } : {}" />
        <span v-if="passErr" class="sfx-create-10">{{ passErr }}</span>
        <span v-else class="sfx-create-9">8+ characters, one capital letter, one number or symbol.</span>
      </SFField>
      <SFField v-if="!S.bypassPassword" label="Confirm Password">
        <SFInput type="password" placeholder="Re-enter your password" :value="f.confirm" @input="setF('confirm', $event)" :style="confirmErr ? { borderColor: '#d9534f' } : {}" />
        <span v-if="confirmErr" class="sfx-create-10">{{ confirmErr }}</span>
      </SFField>
      <SFButton variant="primary" full size="lg" :on-click="submit" :style="{ marginTop: '4px' }">Create Account</SFButton>
      <div class="sfx-create-11">
        <span class="sfx-create-12">Already registered? </span>
        <button class="sf-link sf-tap sfx-create-13" @click="S.go('signin')">Sign In</button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFCreate (storefront asset 8) — create account, with
// roster-matched players (parent sees both, player sees their own).
import { SF } from "./sf-shared.js";
import { PLAYERS } from "./sf-data.js";
import { IconPlus, IconLock } from "./sf-icons.js";
import SFOnbHeader from "./SFOnbHeader.vue";
import SFRosterPlayer from "./SFRosterPlayer.vue";
import SFAddPlayer from "./SFAddPlayer.vue";
import SFField from "./SFField.vue";
import SFInput from "./SFInput.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFCreate",
  components: { IconPlus, IconLock, SFOnbHeader, SFRosterPlayer, SFAddPlayer, SFField, SFInput, SFButton },
  inject: { S: "sfStore" },
  data() {
    return {
      SF,
      f: { first: "", last: "", email: "jhurts.parent@grizzlies.team", phone: "", pass: "", confirm: "" },
      submitted: false,
      // players matched to this email from the team roster
      players: this.S.viewer === "parent" ? PLAYERS : [PLAYERS[0]],
      adding: false,
    };
  },
  computed: {
    isFan() { return this.S.viewer === "fan"; },
    passValid() { const f = this.f; return this.S.bypassPassword || (/[A-Z]/.test(f.pass) && /[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(f.pass) && f.pass.length >= 8); },
    confirmValid() { const f = this.f; return this.S.bypassPassword || (f.confirm === f.pass && f.confirm.length > 0); },
    passErr() {
      if (this.S.bypassPassword) return null;
      return this.submitted && this.f.pass.length === 0 ? "Password is required." : this.submitted && !this.passValid ? "Must be 8+ characters with a capital letter and a number or symbol." : null;
    },
    confirmErr() {
      if (this.S.bypassPassword) return null;
      return this.submitted && !this.confirmValid ? (this.f.confirm.length === 0 ? "Please confirm your password." : "Passwords do not match.") : null;
    },
  },
  methods: {
    setF(k, e) { this.f = { ...this.f, [k]: e.target ? e.target.value : e }; },
    submit() { this.submitted = true; if (this.passValid && this.confirmValid) this.S.go("success"); },
  },
};
</script>
