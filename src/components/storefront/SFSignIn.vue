<template>
  <div class="sf-fade sfx-create-1">
    <SFOnbHeader title="Sign In" :on-back="() => S.resetTo('invite')" />
    <div :style="{ padding: S.mode === 'mobile' ? '30px 24px' : '40px 48px' }" class="sfx-sign-in-1">
      <div class="sfx-sign-in-2"><SFCrest :size="56" /></div>
      <div class="sfx-sign-in-3">
        <div class="sf-display sfx-sign-in-4">Welcome back</div>
        <div class="sfx-sign-in-5">Sign in to the {{ TEAM.short }} Team Store</div>
      </div>
      <SFField label="Email"><SFInput type="email" :value="f.email" @input="f = { ...f, email: $event.target.value }" /></SFField>
      <SFField v-if="!S.bypassPassword" label="Password"><SFInput type="password" placeholder="Enter your password" :value="f.pass" @input="f = { ...f, pass: $event.target.value }" /></SFField>
      <div v-if="!S.bypassPassword" class="sfx-sign-in-6">
        <button class="sf-link sf-tap sfx-sign-in-7">Forgot password?</button>
      </div>
      <SFButton variant="primary" full size="lg" :on-click="() => S.resetTo('home')">Sign In</SFButton>
      <div class="sfx-create-11">
        <span class="sfx-create-12">New here? </span>
        <button class="sf-link sf-tap sfx-create-13" @click="S.go('create')">Create Account</button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFSignIn (storefront asset 8).
import { TEAM } from "./sf-data.js";
import SFOnbHeader from "./SFOnbHeader.vue";
import SFCrest from "./SFCrest.vue";
import SFField from "./SFField.vue";
import SFInput from "./SFInput.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFSignIn",
  components: { SFOnbHeader, SFCrest, SFField, SFInput, SFButton },
  inject: { S: "sfStore" },
  data() {
    return { TEAM, f: { email: "jalen@example.com", pass: "" } };
  },
};
</script>
