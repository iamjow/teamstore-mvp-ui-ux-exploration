<template>
  <div class="sfx-add-player-1">
    <div class="sf-display sf-up sfx-add-player-2">Add a Player</div>
    <div class="sfx-add-player-3">
      <SFField label="First Name"><SFInput :value="n.first" @input="n = { ...n, first: $event.target.value }" placeholder="First" /></SFField>
      <SFField label="Last Name"><SFInput :value="n.last" @input="n = { ...n, last: $event.target.value }" placeholder="Last" /></SFField>
    </div>
    <div class="sfx-add-player-4">
      <SFField label="Jersey #"><SFInput :value="n.number" @input="n = { ...n, number: $event.target.value }" inputmode="numeric" placeholder="00" maxlength="3" /></SFField>
      <SFField label="Name on Jersey"><SFInput :value="n.nameOnJersey" @input="n = { ...n, nameOnJersey: $event.target.value.toUpperCase() }" placeholder="LAST NAME" maxlength="14" /></SFField>
    </div>
    <div class="sfx-add-player-5">
      <SFButton variant="light" :on-click="onCancel" :style="{ flex: 1 }">Cancel</SFButton>
      <SFButton variant="primary" :disabled="!ready" :on-click="add" :style="{ flex: 1 }">Add Player</SFButton>
    </div>
  </div>
</template>

<script>
// Vue conversion of SFAddPlayer (storefront asset 8) — inline "add a player"
// form.
import SFField from "./SFField.vue";
import SFInput from "./SFInput.vue";
import SFButton from "./SFButton.vue";

export default {
  name: "SFAddPlayer",
  components: { SFField, SFInput, SFButton },
  props: { onAdd: Function, onCancel: Function },
  data() {
    return { n: { first: "", last: "", number: "", nameOnJersey: "" } };
  },
  computed: {
    ready() { const n = this.n; return n.first.trim() && n.last.trim() && n.number.trim() && n.nameOnJersey.trim(); },
  },
  methods: {
    add() {
      const n = this.n;
      if (this.ready) this.onAdd({ id: "np" + Date.now(), first: n.first.trim(), last: n.last.trim(), number: n.number.trim(), nameOnJersey: n.nameOnJersey.trim(), added: true });
    },
  },
};
</script>
