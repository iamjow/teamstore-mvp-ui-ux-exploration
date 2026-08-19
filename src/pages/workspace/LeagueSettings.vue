<template>
  <div v-if="league" class="wx-league-settings-1">
    <!-- Back link -->
    <button @click="onBack" class="wx-league-settings-2"
      @mouseenter="(e) => e.currentTarget.style.color = '#0e0e10'"
      @mouseleave="(e) => e.currentTarget.style.color = '#6b6b72'">
      <IconChevronLeft :size="18" /> Back to League Page
    </button>

    <h1 class="wx-league-settings-3">League Settings</h1>
    <p class="wx-league-settings-4">
      Manage {{ league.name }} preferences, members, and lifecycle.
    </p>

    <div class="wx-league-settings-5">
      <!-- ─── League Profile ─── -->
      <SettingsCard>
        <h2 class="wx-league-settings-6">League Profile</h2>
        <p class="wx-league-settings-7">Update your league's public identity.</p>

        <div class="wx-league-settings-8">
          <div class="wx-league-settings-9">
            <LeagueAvatar :logo="logo" :name="name" :color="league.avatarColor || '#1d3a8a'" />
            <input ref="file" type="file" accept="image/*" class="wx-step-basic-2"
              @change="onFileChange">
            <button @click="$refs.file && $refs.file.click()" class="wx-league-settings-10">
              <IconUpload :size="15" /> Change
            </button>
            <button v-if="logo" @click="logo = null" class="wx-league-settings-11">Remove</button>
          </div>

          <div class="wx-league-settings-12">
            <FloatingField label="League Name" :value="name" :on-change="(v) => (name = v)" placeholder="League name" />
            <FloatingField label="Location" :value="location" :on-change="(v) => (location = v)" placeholder="City, State" />
            <div class="wx-league-settings-13">
              <button @click="cancel" :disabled="!dirty" :style="{ color: dirty ? '#0e0e10' : '#9a9aa1', cursor: dirty ? 'pointer' : 'default' }" class="wx-league-settings-14">Cancel</button>
              <button @click="save" :disabled="!dirty" :style="{ background: dirty ? '#0e0e10' : '#e5e5e9', color: dirty ? '#fff' : '#9a9aa1', cursor: dirty ? 'pointer' : 'default' }" class="wx-league-settings-15">Save Changes</button>
            </div>
          </div>
        </div>
      </SettingsCard>

      <!-- ─── Member Management ─── -->
      <SettingsCard>
        <div class="wx-league-settings-16">
          <div>
            <h2 class="wx-league-settings-6">Member Management</h2>
            <p class="wx-create-league-modal-5">League managers can configure stores and invite others.</p>
          </div>
          <button @click="showAdd = true" class="wx-league-settings-17">
            <IconPlus :size="16" :style="{ strokeWidth: 2.4 }" /> Add Manager
          </button>
        </div>

        <div class="wx-league-settings-18">
          <!-- Table header -->
          <div class="wx-league-settings-19">
            <div>User</div><div>Email</div><div>Role</div><div class="wx-league-settings-20">Actions</div>
          </div>
          <div v-if="members.length === 0" class="wx-league-settings-21">No members yet.</div>
          <div v-else v-for="(m, i) in members" :key="m.id" :style="{ borderBottom: i < members.length - 1 ? '1px solid #f1f1f3' : 'none' }" class="wx-league-settings-22">
            <div class="wx-league-settings-23">
              <div :style="{ background: m.color || '#1d3a8a' }" class="wx-league-settings-24">{{ m.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase() }}</div>
              <span class="wx-section-head-2">{{ m.name }}</span>
            </div>
            <div class="wx-league-settings-25">{{ m.email }}</div>
            <div><RoleBadge :role="m.role" /></div>
            <div class="wx-league-settings-20">
              <MemberMenu :member="m" :on-role="(r) => setRole(m.id, r)" :on-remove="() => removeMember(m.id)" />
            </div>
          </div>
        </div>
      </SettingsCard>

      <!-- ─── Danger Zone ─── -->
      <SettingsCard danger>
        <h2 class="wx-league-settings-26">Danger Zone</h2>
        <p class="wx-create-league-modal-5">
          Deleting a league is permanent. Its team stores are kept but moved back to All Stores.
        </p>
        <div class="wx-league-settings-27">
          <div>
            <div class="wx-section-head-2">Delete this league</div>
            <div class="wx-league-settings-28">Removes {{ league.name }} and all of its groups.</div>
          </div>
          <div v-if="confirmDelete" class="wx-tsp-eyebrow-1">
            <span class="wx-league-settings-29">Are you sure?</span>
            <button @click="confirmDelete = false" class="wx-league-settings-30">Cancel</button>
            <button @click="onDelete(league.id)" class="wx-league-settings-31">Yes, delete</button>
          </div>
          <button v-else @click="confirmDelete = true" class="wx-league-settings-32">
            <IconTrash :size="15" /> Delete League
          </button>
        </div>
      </SettingsCard>
    </div>

    <AddManagerModal :open="showAdd" :on-close="() => (showAdd = false)" :on-add="addMember" />
  </div>
</template>

<script>
// Vue conversion of LeagueSettings (workspace asset 10) — full-page editor
// reached from the "League Settings" button on a league tab. Edit profile,
// manage members/roles, and league lifecycle. Local state re-syncs when the
// league id changes, matching the original effect on [league?.id].
import { IconChevronLeft, IconUpload, IconPlus, IconTrash } from "../../components/workspace/icons.js";
import FloatingField from "../../components/workspace/leagues/FloatingField.vue";
import LeagueAvatar from "../../components/workspace/leagues/LeagueAvatar.vue";
import RoleBadge from "../../components/workspace/leagues/RoleBadge.vue";
import MemberMenu from "../../components/workspace/leagues/MemberMenu.vue";
import AddManagerModal from "../../components/workspace/leagues/AddManagerModal.vue";
import SettingsCard from "../../components/workspace/leagues/SettingsCard.vue";

export default {
  name: "WxLeagueSettings",
  components: { IconChevronLeft, IconUpload, IconPlus, IconTrash, FloatingField, LeagueAvatar, RoleBadge, MemberMenu, AddManagerModal, SettingsCard },
  props: { league: {}, onBack: Function, onSave: Function, onDelete: Function, onToast: Function },
  data() {
    return {
      name: this.league?.name || "",
      location: this.league?.location || "Perrisville, CA",
      logo: this.league?.logo || null,
      members: this.league?.members || [],
      showAdd: false,
      confirmDelete: false,
    };
  },
  computed: {
    leagueId() {
      return this.league?.id;
    },
    dirty() {
      return this.name !== this.league.name || this.location !== (this.league.location || "Perrisville, CA") || this.logo !== this.league.logo;
    },
  },
  watch: {
    leagueId() {
      this.name = this.league?.name || "";
      this.location = this.league?.location || "Perrisville, CA";
      this.logo = this.league?.logo || null;
      this.members = this.league?.members || [];
    },
  },
  methods: {
    onFileChange(e) {
      const f = e.target.files?.[0];
      if (f) this.logo = { url: URL.createObjectURL(f), name: f.name };
    },
    persistMembers(next) {
      this.members = next;
      this.onSave(this.league.id, { members: next }, true);
    },
    setRole(id, role) {
      this.persistMembers(this.members.map((m) => m.id === id ? { ...m, role } : m));
    },
    removeMember(id) {
      this.persistMembers(this.members.filter((m) => m.id !== id));
    },
    addMember(m) {
      this.persistMembers([...this.members, { id: "m-" + Date.now(), ...m }]);
      this.showAdd = false;
      this.onToast(`Invite sent to ${m.email}`);
    },
    save() {
      this.onSave(this.league.id, { name: this.name.trim() || this.league.name, location: this.location, logo: this.logo });
      this.onToast("League profile updated");
    },
    cancel() {
      this.name = this.league.name;
      this.location = this.league.location || "Perrisville, CA";
      this.logo = this.league.logo || null;
    },
  },
};
</script>
