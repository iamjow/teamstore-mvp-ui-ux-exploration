<template>
  <div>
    <FieldLabel>Invite League Managers</FieldLabel>
    <textarea
      :value="invites"
      @input="setInvites($event.target.value)"
      placeholder="jane@example.com, john@example.com"
      rows="3"
      class="wx-step-access-1" />

    <HelpText>Separate multiple emails with commas. Invitations are sent immediately.</HelpText>

    <FieldLabel :style="{ marginTop: '24px' }">Default Role for Invitees</FieldLabel>
    <div class="wx-store-switcher-1">
      <select :value="role" @change="setRole($event.target.value)" class="wx-step-access-2">
        <option value="manager">{{ roleLabel.manager }}</option>
        <option value="admin">{{ roleLabel.admin }}</option>
        <option value="viewer">{{ roleLabel.viewer }}</option>
      </select>
      <IconChevron :size="18" :style="{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b6b72', pointerEvents: 'none' }" />
    </div>
    <HelpText>You can change individual roles later in League Settings.</HelpText>

    <!-- Summary -->
    <div class="wx-step-access-3">
      <div class="wx-step-access-4">
        <IconTrophy :size="17" :style="{ color: LEAGUE_GREEN }" /> Summary
      </div>
      <SummaryRow label="League:" :value="summary.name" />
      <SummaryRow label="Team stores:" :value="summary.stores" />
      <SummaryRow label="Groups:" :value="summary.groups" />
    </div>
  </div>
</template>

<script>
// Vue conversion of StepAccess (workspace asset 9) — Create League step 3.
import { LEAGUE_GREEN } from "./constants.js";
import { IconChevron, IconTrophy } from "../icons.js";
import FieldLabel from "./FieldLabel.vue";
import HelpText from "./HelpText.vue";
import SummaryRow from "./SummaryRow.vue";

export default {
  name: "WxStepAccess",
  components: { IconChevron, IconTrophy, FieldLabel, HelpText, SummaryRow },
  props: { invites: {}, setInvites: Function, role: {}, setRole: Function, roleLabel: Object, summary: Object },
  data() {
    return { LEAGUE_GREEN };
  },
};
</script>
