<template>
  <div class="wx-step-stores-1">
    <!-- Left: stores -->
    <div>
      <SectionHead title="Add Team Stores" sub="Select stores to include in this league." />
      <div class="wx-step-stores-2">
        <IconSearch :size="16" :style="{ position: 'absolute', left: '12px', color: '#9a9aa1' }" />
        <input :value="query" @input="setQuery($event.target.value)" placeholder="Search stores..." class="wx-step-stores-3">
      </div>
      <div class="wx-step-stores-4">
        <div v-if="filteredStores.length === 0" class="wx-step-stores-5">No stores match your search.</div>
        <StoreSelectRow v-else v-for="s in filteredStores" :key="s.id" :store="s" :checked="!!selected[s.id]" :on-toggle="() => onToggle(s.id)" />
      </div>
      <div class="wx-step-stores-6">{{ selectedCount }} selected</div>
    </div>

    <!-- Right: groups -->
    <div>
      <SectionHead title="Create Groups" sub="Organize stores by sport or season. Optional." />
      <div class="wx-step-stores-7">
        <input
          :value="groupDraft"
          @input="setGroupDraft($event.target.value)"
          @keydown="(e) => { if (e.key === 'Enter') { e.preventDefault(); addGroup(); } }"
          placeholder="e.g. Boys Basketball"
          class="wx-step-stores-8">

        <button @click="addGroup" class="wx-step-stores-9"><IconPlus :size="15" /> Add</button>
      </div>
      <div v-if="groups.length === 0" class="wx-step-stores-10">No groups yet — they're optional.</div>
      <div v-else class="wx-step-stores-11">
        <div v-for="(g, i) in groups" :key="i" class="wx-step-stores-12">
          <span class="wx-step-stores-13">
            <IconLayers :size="15" :style="{ color: LEAGUE_GREEN }" /> {{ g }}
          </span>
          <button @click="setGroups((arr) => arr.filter((_, idx) => idx !== i))" class="wx-step-stores-14"><IconX :size="15" /></button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of StepStores (workspace asset 9) — Create League step 2.
// setGroups keeps the React updater-function call contract.
import { LEAGUE_GREEN } from "./constants.js";
import { IconSearch, IconPlus, IconLayers, IconX } from "../icons.js";
import SectionHead from "./SectionHead.vue";
import StoreSelectRow from "./StoreSelectRow.vue";

export default {
  name: "WxStepStores",
  components: { IconSearch, IconPlus, IconLayers, IconX, SectionHead, StoreSelectRow },
  props: {
    query: {}, setQuery: Function, filteredStores: Array, selected: Object, onToggle: Function,
    selectedCount: {}, groups: Array, setGroups: Function, groupDraft: {}, setGroupDraft: Function, addGroup: Function,
  },
  data() {
    return { LEAGUE_GREEN };
  },
};
</script>
