<template>
  <Modal v-if="open && league" :open="open" :on-close="onClose" :width="760">
    <div class="wx-create-league-modal-1">
      <!-- Header -->
      <div class="wx-create-group-modal-1">
        <button @click="onClose" class="wx-create-league-modal-3"
          @mouseenter="(e) => e.currentTarget.style.background = '#f1f1f3'"
          @mouseleave="(e) => e.currentTarget.style.background = 'transparent'">
          <IconX :size="18" />
        </button>
        <h2 class="wx-create-league-modal-4">Create New League Group</h2>
        <p class="wx-create-group-modal-2">
          Groups allow you to organize individual team stores by sport or season within your league.
        </p>
      </div>

      <!-- Body -->
      <div class="wx-create-group-modal-3">
        <FieldLabel>Group Name</FieldLabel>
        <input
          ref="nameInput"
          :value="name"
          @input="name = $event.target.value"
          placeholder="e.g. Boys Basketball"
          :style="{ borderRadius: '6px', border: `1.5px solid ${name ? LEAGUE_GREEN : '#d4d4d8'}`, boxShadow: name ? `0 0 0 3px ${LEAGUE_GREEN_SOFT}` : 'none' }" class="wx-step-basic-1"
          @focus="(e) => { e.target.style.borderColor = LEAGUE_GREEN; e.target.style.boxShadow = `0 0 0 3px ${LEAGUE_GREEN_SOFT}`; }"
          @blur="(e) => { if (!name) { e.target.style.borderColor = '#d4d4d8'; e.target.style.boxShadow = 'none'; } }">

        <div class="wx-create-group-modal-4">
          <div class="wx-create-group-modal-5">Add team stores</div>
          <div class="wx-create-group-modal-6">
            These stores are currently in <b class="wx-create-group-modal-7">{{ league.name }}</b> but not assigned to any group.
          </div>
        </div>

        <div class="wx-create-group-modal-8">
          <div v-if="available.length === 0" class="wx-create-group-modal-9">
            Every store in this league is already assigned to a group.
          </div>
          <GroupStoreSelectRow
            v-else v-for="s in available"
            :key="s.id"
            :store="s"
            :checked="!!selected[s.id]"
            :on-toggle="() => (selected = { ...selected, [s.id]: !selected[s.id] })"
          />
        </div>
      </div>

      <!-- Footer -->
      <div class="wx-create-group-modal-10">
        <div class="wx-create-group-modal-11">
          <b class="wx-create-group-modal-12">{{ count }}</b> selected
        </div>
        <button @click="submit" :disabled="!canCreate" :style="{ background: canCreate ? '#0e0e10' : '#e5e5e9', color: canCreate ? '#fff' : '#9a9aa1', cursor: canCreate ? 'pointer' : 'not-allowed' }" class="wx-create-group-modal-13">Create Group</button>
      </div>
    </div>
  </Modal>
</template>

<script>
// Vue conversion of CreateGroupModal (workspace asset 9) — opened from within
// a league tab. Lets the rep name a group and pick which of the league's
// still-ungrouped team stores belong to it. State resets when (re)opened;
// like the original's early return, nothing renders unless open && league.
import Modal from "../Modal.vue";
import { IconX } from "../icons.js";
import { LEAGUE_GREEN, LEAGUE_GREEN_SOFT } from "./constants.js";
import FieldLabel from "./FieldLabel.vue";
import GroupStoreSelectRow from "./GroupStoreSelectRow.vue";

export default {
  name: "WxCreateGroupModal",
  components: { Modal, IconX, FieldLabel, GroupStoreSelectRow },
  props: { open: Boolean, league: {}, stores: Array, onClose: Function, onCreate: Function },
  data() {
    return { name: "", selected: {}, LEAGUE_GREEN, LEAGUE_GREEN_SOFT };
  },
  watch: {
    open(v) {
      if (v) { this.name = ""; this.selected = {}; }
    },
  },
  computed: {
    available() {
      const assignedIds = new Set((this.league.groups || []).flatMap((g) => g.storeIds || []));
      return this.stores.filter((s) => this.league.storeIds.includes(s.id) && !assignedIds.has(s.id));
    },
    selectedIds() {
      return Object.keys(this.selected).filter((id) => this.selected[id]);
    },
    count() {
      return this.selectedIds.length;
    },
    canCreate() {
      return this.name.trim().length > 0 && this.count > 0;
    },
  },
  mounted() {
    // autoFocus on the name input applies whenever the modal content mounts
    if (this.$refs.nameInput) this.$refs.nameInput.focus();
  },
  methods: {
    submit() {
      if (!this.canCreate) return;
      this.onCreate(this.league.id, { id: "group-" + Date.now(), name: this.name.trim(), storeIds: this.selectedIds });
    },
  },
};
</script>
