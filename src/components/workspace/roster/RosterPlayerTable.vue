<template>
  <div class="wx-roster-player-table-1">
    <slot name="header" />
    <!-- Sort toolbar — shares the Stores/Leagues list toolbar component -->
    <div class="wx-roster-player-table-2">
      <div class="wx-roster-player-table-3">
        {{ players.length }} {{ players.length === 1 ? "Player" : "Players" }}
      </div>
      <div class="wx-bank-zone-placeholder-3">
        <button @click="uploadOpen = true" class="wx-roster-player-table-4">
          <IconUpload :size="14" :style="{ strokeWidth: 2.4 }" /> Upload Roster
        </button>
        <button :disabled="players.length === 0" @click="confirmClearOpen = true" :style="{ color: players.length === 0 ? '#a1a1aa' : '#0e0e10', cursor: players.length === 0 ? 'default' : 'pointer' }" class="wx-roster-player-table-5">
          Clear Roster
        </button>
        <button v-if="onDeleteRoster" @click="confirmRosterDeleteOpen = true" class="wx-roster-player-table-6">
          <IconTrash :size="14" :style="{ strokeWidth: 2.2 }" /> Delete Roster
        </button>
        <ListToolbar
          :show-search="false"
          :sort="{ value: sort, options: ROSTER_SORT_OPTIONS, onChange: (v) => (sort = v), width: 248 }" />
      </div>
    </div>
    <!-- Bulk selection bar — appears once one or more players are checked -->
    <div v-if="selected.size > 0" class="wx-roster-player-table-7">
      <span class="wx-section-head-2">
        {{ selected.size }} Selected
      </span>
      <div class="wx-empty-state-7">
        <button @click="confirmDeleteOpen = true" class="wx-roster-player-table-8">
          <IconTrash :size="15" :style="{ strokeWidth: 2 }" /> Delete
        </button>
        <button @click="shareOpen = true" class="wx-roster-player-table-9">
          Share Team Store Link
        </button>
        <button @click="clearSelection" aria-label="Clear selection" class="wx-roster-player-table-10">
          <IconX :size="20" :style="{ strokeWidth: 2 }" />
        </button>
      </div>
    </div>

    <div class="wx-roster-player-table-11">
      <!-- Header row -->
      <div :style="{ gridTemplateColumns: cols }" class="wx-roster-player-table-12">
        <RosterCheckbox :checked="allChecked" :indeterminate="someChecked" :on-change="toggleAll" />
        <div>Player Name</div>
        <div>Jersey Number</div>
        <div>Name on Jersey</div>
        <div>Email</div>
        <div>Phone Number</div>
        <div v-if="homeDelivery">Player Address</div>
        <div>Team Gear</div>
        <div></div>
      </div>

      <!-- Body -->
      <div class="wx-roster-player-table-13">
        <div v-if="players.length === 0 && !adding" class="wx-roster-player-table-14">
          No players yet — that's a normal state. Team-gear orders will fill this roster in, or add players below / upload a CSV.
        </div>
        <div v-for="p in sortedPlayers" :key="p.id" :style="{ gridTemplateColumns: cols }" class="wx-roster-player-table-15">
          <RosterCheckbox :checked="selected.has(p.id)" :on-change="() => toggleOne(p.id)" />
          <div class="wx-roster-player-table-16">{{ p.first }} {{ p.last }}</div>
          <div>{{ p.number || "—" }}</div>
          <div>{{ p.nameOnJersey || "—" }}</div>
          <div class="wx-team-database-modal-12">{{ p.email || "—" }}</div>
          <div>{{ p.phone || "—" }}</div>
          <div v-if="homeDelivery" class="wx-store-select-row-3">
            <template v-if="p.shippingAddress">
              <div class="wx-roster-player-table-17">{{ p.shippingAddress }}</div>
              <span v-if="p.addressFromCheckout" class="wx-roster-player-table-18">
                <IconCart :size="11" :style="{ strokeWidth: 2.2 }" /> From checkout
              </span>
            </template>
            <span v-else class="wx-roster-player-table-19">Awaiting checkout</span>
          </div>
          <div>
            <button @click="gearPlayer = p" class="wx-roster-player-table-20"
              @mouseenter="$event.currentTarget.style.textDecoration = 'underline'"
              @mouseleave="$event.currentTarget.style.textDecoration = 'none'">
              {{ playerTeamGear(p, store).orderedCount }}/{{ playerTeamGear(p, store).total }} team gear items
            </button>
          </div>
          <div class="wx-roster-player-table-21">
            <button @click.stop="openMenuId = openMenuId === p.id ? null : p.id"
              class="wx-loose-roster-row-5"
              title="Row actions">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.7" /><circle cx="12" cy="12" r="1.7" /><circle cx="19" cy="12" r="1.7" /></svg>
            </button>
            <RowMenu v-if="openMenuId === p.id"
              :on-edit="() => { editingPlayer = p; openMenuId = null; }"
              :on-share="() => { shareStoreLink(p); openMenuId = null; }"
              :on-delete="() => { deletePlayer(p.id); openMenuId = null; }"
              :on-close="() => (openMenuId = null)" />
          </div>
        </div>

        <PlayerEditRow v-if="adding" :existing="players" :cols="cols" :home-delivery="homeDelivery" :on-cancel="() => (adding = false)" :on-save="addPlayer" />
      </div>

      <!-- Inline Add Player -->
      <button data-tour="roster-add" @click="adding = true" :disabled="adding" :style="{ border: '0', color: adding ? '#9a9aa1' : '#0e0e10', cursor: adding ? 'not-allowed' : 'pointer', borderTop: players.length ? '1px solid #f3f3f4' : 'none' }" class="wx-roster-player-table-22">
      <span class="wx-roster-player-table-23">
        <IconPlus :size="12" :style="{ strokeWidth: 2.4 }" />
      </span>
      Add Player
    </button>
    </div>

    <RosterDangerConfirmModal
      :open="confirmClearOpen"
      title="Clear this roster?"
      :body="'All ' + players.length + (players.length === 1 ? ' player' : ' players') + ' will be removed from ' + (rosterName || 'this roster') + '. The roster itself is kept. This action can\'t be undone.'"
      confirm-label="Clear Roster"
      :on-close="() => (confirmClearOpen = false)"
      :on-confirm="() => { const n = players.length; players = []; selected = new Set(); confirmClearOpen = false; toast = 'Roster cleared — ' + n + (n === 1 ? ' player' : ' players') + ' removed'; }" />
    <RosterDangerConfirmModal
      :open="confirmRosterDeleteOpen"
      title="Delete this roster?"
      :body="(rosterName || 'This roster') + ' and its ' + players.length + (players.length === 1 ? ' player' : ' players') + ' will be permanently deleted. This action can\'t be undone.'"
      confirm-label="Delete Roster"
      :on-close="() => (confirmRosterDeleteOpen = false)"
      :on-confirm="() => { confirmRosterDeleteOpen = false; onDeleteRoster && onDeleteRoster(); }" />
    <UploadRosterModal :open="uploadOpen" :on-close="() => (uploadOpen = false)" :on-import="bulkAddPlayers" :store="store" />

    <ShareRosterTemplateModal
      :open="templateOpen"
      :store="store"
      :on-close="() => (templateOpen = false)"
      :on-send="() => { templateOpen = false; toast = 'Roster template sent to team managers'; }" />

    <ShareTeamStoreModal
      :open="shareOpen"
      :count="selected.size"
      :emails="sharePool"
      :on-close="() => (shareOpen = false)"
      :on-send="() => { shareOpen = false; toast = 'Team store link shared'; }" />

    <ConfirmDeleteModal
      :open="confirmDeleteOpen"
      :count="selected.size"
      :on-close="() => (confirmDeleteOpen = false)"
      :on-confirm="() => {
        const n = selected.size;
        removeSelected();
        confirmDeleteOpen = false;
        toast = `${n} player${n === 1 ? '' : 's'} removed`;
      }" />

    <PlayerDrawer
      :player="editingPlayer"
      :existing="players"
      :home-delivery="homeDelivery"
      :on-close="() => (editingPlayer = null)"
      :on-save="updatePlayer"
      :on-share="(p) => shareStoreLink(p)" />

    <TeamGearDrawer v-if="gearPlayer"
      :player="gearPlayer"
      :store="store"
      :on-close="() => (gearPlayer = null)"
      :on-send-reminder="(p) => { gearPlayer = null; toast = `Reminder sent to ${p.first} ${p.last}`; }" />

    <Toast :message="toast" :on-done="() => (toast = '')" />
  </div>
</template>

<script>
// Vue conversion of RosterPlayerTable (workspace asset 19) — the roster
// player table: seeded demo roster, sorting, bulk select, inline add row,
// CSV upload, share modals, Team Gear + Edit Player drawers. React's `header`
// element prop becomes the "header" slot.
import Toast from "../Toast.vue";
import ListToolbar from "../ListToolbar.vue";
import { IconUpload, IconTrash, IconX, IconPlus, IconCart } from "../icons.js";
import RosterCheckbox from "./RosterCheckbox.vue";
import RowMenu from "./RowMenu.vue";
import PlayerEditRow from "./PlayerEditRow.vue";
import PlayerDrawer from "./PlayerDrawer.vue";
import TeamGearDrawer from "./TeamGearDrawer.vue";
import ConfirmDeleteModal from "./ConfirmDeleteModal.vue";
import RosterDangerConfirmModal from "./RosterDangerConfirmModal.vue";
import ShareTeamStoreModal from "./ShareTeamStoreModal.vue";
import ShareRosterTemplateModal from "./ShareRosterTemplateModal.vue";
import UploadRosterModal from "./UploadRosterModal.vue";
import { ROSTER_COLS, ROSTER_COLS_HOME, ROSTER_SORT_OPTIONS, playerTeamGear } from "./team-gear.js";

export default {
  name: "WxRosterPlayerTable",
  components: { Toast, ListToolbar, IconUpload, IconTrash, IconX, IconPlus, IconCart, RosterCheckbox, RowMenu, PlayerEditRow, PlayerDrawer, TeamGearDrawer, ConfirmDeleteModal, RosterDangerConfirmModal, ShareTeamStoreModal, ShareRosterTemplateModal, UploadRosterModal },
  props: { startEmpty: {}, store: {}, injected: {}, onNumbers: {}, rosterName: {}, onDeleteRoster: {} },
  data() {
    return {
      players: this.startEmpty ? [] : [
        { id: 1, first: "Jalen", last: "Hurts", number: "1", nameOnJersey: "Hurtski", email: "name@example.com", phone: "202-111-5555", associatedEmails: ["susanQuinones@gmail.com"], shippingAddress: "2001 Lincoln Ave, Philadelphia, PA 19145" },
        { id: 2, first: "Omar", last: "Calzoni", number: "17", nameOnJersey: "Calzoni", email: "fwright@outlook.com", phone: "679-604-5561", associatedEmails: [] },
        { id: 3, first: "Abram", last: "Passaquindici Arcand", number: "11", nameOnJersey: "A. Passaquindici-Arcand", email: "igeorge@gmail.com", phone: "439-431-7751", associatedEmails: [], shippingAddress: "88 Maple Court, Austin, TX 78701", addressFromCheckout: true },
        { id: 4, first: "Cooper", last: "Curtis", number: "8", nameOnJersey: "Curtis", email: "khall@aol.com", phone: "297-362-8278", associatedEmails: [] },
        { id: 5, first: "Davis", last: "Aminoff", number: "2", nameOnJersey: "Aminoff", email: "abrown@hotmail.com", phone: "559-506-5875", associatedEmails: [] },
        { id: 6, first: "Lincoln", last: "Herwitz", number: "22", nameOnJersey: "Herwitz", email: "egarcia@yahoo.com", phone: "787-648-4307", associatedEmails: [] },
        { id: 7, first: "Ahmad", last: "Passaquindici Arcand", number: "23", nameOnJersey: "Passaquindici-Arcand", email: "emitchell@outlook.com", phone: "822-984-1775", associatedEmails: [] },
        { id: 8, first: "Corey", last: "Stanton", number: "0", nameOnJersey: "Stanton", email: "sjones@icloud.com", phone: "516-761-0087", associatedEmails: [] },
        { id: 9, first: "Jon", last: "Jones", number: "7", nameOnJersey: "Jones", email: "jonjones@icloud.com", phone: "111-761-0087", associatedEmails: [] }],
      adding: false,
      editingPlayer: null,
      openMenuId: null,
      selected: new Set(),
      sort: "Name (A-Z)",
      uploadOpen: false,
      shareOpen: false,
      templateOpen: false,
      confirmDeleteOpen: false,
      confirmClearOpen: false,
      confirmRosterDeleteOpen: false,
      gearPlayer: null,
      toast: "",
      ROSTER_SORT_OPTIONS,
    };
  },
  computed: {
    allChecked() { return this.players.length > 0 && this.selected.size === this.players.length; },
    someChecked() { return this.selected.size > 0 && this.selected.size < this.players.length; },
    // Epic 3 — Direct-to-Home Delivery stores collect a per-player shipping address.
    homeDelivery() { return (this.store?.distributionModel || "coach") === "home"; },
    cols() { return this.homeDelivery ? ROSTER_COLS_HOME : ROSTER_COLS; },
    // Players currently selected, and the de-duped pool of emails to pre-fill the share modal.
    selectedPlayers() { return this.players.filter((p) => this.selected.has(p.id)); },
    sharePool() {
      const set = new Set();
      this.selectedPlayers.forEach((p) => {
        if (p.email) set.add(p.email);
        (p.associatedEmails || []).forEach((e) => e && set.add(e));
      });
      return [...set];
    },
    // Sorted view of the roster (sorting never mutates the underlying list).
    sortedPlayers() {
      const arr = [...this.players];
      const name = (p) => `${p.first || ""} ${p.last || ""}`.trim().toLowerCase();
      const num = (p) => { const n = parseInt(p.number, 10); return isNaN(n) ? Infinity : n; };
      const sort = this.sort;
      if (sort === "Name (A-Z)") arr.sort((a, b) => name(a).localeCompare(name(b)));
      else if (sort === "Name (Z-A)") arr.sort((a, b) => name(b).localeCompare(name(a)));
      else if (sort === "Number (low to high)") arr.sort((a, b) => num(a) - num(b));
      else if (sort === "Number (high to low)") arr.sort((a, b) => num(b) - num(a));
      return arr;
    },
  },
  watch: {
    // Bank-zone commits flow into the table as committed roster records.
    injected() { this.mergeInjected(); },
    // Report claimed jersey numbers so the bank zone can flag conflicts
    // (uncommitted captures count against these, and vice versa).
    players() { this.reportNumbers(); },
  },
  mounted() {
    this.mergeInjected();
    this.reportNumbers();
  },
  methods: {
    playerTeamGear,
    mergeInjected() {
      if (!this.injected || !this.injected.length) return;
      const add = this.injected.filter((p) => !this.players.some((c) => c.id === p.id));
      if (add.length) this.players = [...this.players, ...add];
    },
    reportNumbers() {
      this.onNumbers && this.onNumbers(this.players.map((p) => String(p.number)));
    },
    toggleAll() {
      if (this.allChecked) this.selected = new Set();
      else this.selected = new Set(this.players.map((p) => p.id));
    },
    toggleOne(id) {
      const next = new Set(this.selected);
      if (next.has(id)) next.delete(id); else next.add(id);
      this.selected = next;
    },
    addPlayer(p) {
      this.players = [...this.players, { ...p, id: Date.now() }];
      this.adding = false;
      window.dispatchEvent(new CustomEvent("tour:roster-added"));
    },
    updatePlayer(p) {
      this.players = this.players.map((x) => x.id === p.id ? p : x);
      this.editingPlayer = null;
    },
    deletePlayer(id) {
      this.players = this.players.filter((x) => x.id !== id);
      const n = new Set(this.selected); n.delete(id); this.selected = n;
    },
    removeSelected() {
      this.players = this.players.filter((x) => !this.selected.has(x.id));
      this.selected = new Set();
    },
    bulkAddPlayers(rows) {
      this.players = [
        ...this.players,
        ...rows.map((r, i) => ({ ...r, id: Date.now() + i })),
      ];
      this.uploadOpen = false;
      if (rows && rows.length) window.dispatchEvent(new CustomEvent("tour:roster-added"));
    },
    shareStoreLink(p) {
      const link = `https://prolook.com/store/hoyas?invite=${p.first.toLowerCase()}-${p.id}`;
      try { navigator.clipboard?.writeText(link); } catch (e) {}
      this.toast = `Store link for ${p.first} ${p.last} copied to clipboard`;
    },
    clearSelection() { this.selected = new Set(); },
  },
};
</script>
