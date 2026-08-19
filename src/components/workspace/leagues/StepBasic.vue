<template>
  <div>
    <FieldLabel>League Name</FieldLabel>
    <input
      ref="nameInput"
      :value="name"
      @input="setName($event.target.value)"
      placeholder="e.g. Cougars Athletic Association"
      :style="{ borderRadius: '6px', border: `1.5px solid ${name ? LEAGUE_GREEN : '#d4d4d8'}`, boxShadow: name ? `0 0 0 3px ${LEAGUE_GREEN_SOFT}` : 'none' }" class="wx-step-basic-1"
      @focus="(e) => { e.target.style.borderColor = LEAGUE_GREEN; e.target.style.boxShadow = `0 0 0 3px ${LEAGUE_GREEN_SOFT}`; }"
      @blur="(e) => { if (!name) { e.target.style.borderColor = '#d4d4d8'; e.target.style.boxShadow = 'none'; } }">

    <HelpText>This is how your league appears across all dashboards.</HelpText>

    <FieldLabel :style="{ marginTop: '24px' }">League Logo</FieldLabel>
    <input ref="file" type="file" accept="image/*" class="wx-step-basic-2"
      @change="(e) => onFile(e.target.files?.[0])">
    <div
      @click="$refs.file && $refs.file.click()"
      @dragover="(e) => { e.preventDefault(); drag = true; }"
      @dragleave="drag = false"
      @drop="(e) => { e.preventDefault(); drag = false; onFile(e.dataTransfer.files?.[0]); }"
      :style="{ border: `1.5px dashed ${drag ? LEAGUE_GREEN : '#d4d4d8'}`, borderRadius: '8px', background: drag ? LEAGUE_GREEN_SOFT : '#fafafb' }" class="wx-step-basic-3">
      <div v-if="logo" class="wx-step-basic-4">
        <img :src="logo.url" alt="" class="wx-step-basic-5">
        <div class="wx-step-basic-6">{{ logo.name }}</div>
        <button @click="(e) => { e.stopPropagation(); setLogo(null); }" class="wx-step-basic-7"><IconTrash :size="14" /> Remove</button>
      </div>
      <template v-else>
        <div class="wx-step-basic-8">
          <IconUpload :size="22" />
        </div>
        <div class="wx-step-basic-9">Drop your logo here, or click to browse</div>
        <div class="wx-step-basic-10">PNG, JPG or SVG — recommended 512×512px</div>
      </template>
    </div>
  </div>
</template>

<script>
// Vue conversion of StepBasic (workspace asset 9) — Create League step 1.
// The original received a parent-created fileRef; here the file input is a
// local template ref (only this component ever used it). autoFocus on the
// name input → mounted focus.
import { LEAGUE_GREEN, LEAGUE_GREEN_SOFT } from "./constants.js";
import { IconTrash, IconUpload } from "../icons.js";
import FieldLabel from "./FieldLabel.vue";
import HelpText from "./HelpText.vue";

export default {
  name: "WxStepBasic",
  components: { IconTrash, IconUpload, FieldLabel, HelpText },
  props: { name: {}, setName: Function, logo: {}, onFile: Function, setLogo: Function },
  data() {
    return { drag: false, LEAGUE_GREEN, LEAGUE_GREEN_SOFT };
  },
  mounted() {
    this.$refs.nameInput.focus();
  },
};
</script>
