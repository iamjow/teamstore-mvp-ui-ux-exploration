<template>
  <div class="wx-team-manager-mapping-1">
    <div class="wx-team-manager-mapping-2">
      <div class="wx-manage-store-workspace-4">
        <div class="wx-empty-state-7">
          <h2 v-if="INT" class="wx-general-info-22">Team manager &amp; order fulfillment mapping</h2>
          <h2 v-else class="wx-team-manager-mapping-3">TEAM MANAGER &amp; ORDER FULFILLMENT MAPPING</h2>
          <span class="wx-team-manager-mapping-4">SHIP TO TEAM MANAGER</span>
        </div>
        <div class="wx-team-manager-mapping-5">
          Route bulk freight at the league level, or assign an individual manager per team. Orders are sorted by team and freighted to whoever is effective for each one.
        </div>
      </div>
      <span class="wx-team-manager-mapping-6">{{ overrideTotal }} team {{ overrideTotal === 1 ? "manager" : "managers" }} assigned</span>
    </div>
    <div>
      <div v-if="groups.length === 0 && loose.length === 0" class="wx-team-manager-mapping-7">No teams yet — add divisions and teams on the My Teams tab and they will appear here for manager assignment.</div>
      <div v-for="(g, i) in groups" :key="g.id" :style="{ borderTop: i === 0 ? 'none' : '1px solid #f3f3f4' }">
        <button type="button" @click="openId = openId === g.id ? null : g.id" :style="{ background: openId === g.id ? '#fafafb' : '#fff' }" class="wx-team-manager-mapping-8">
          <span :style="{ background: g.color }" class="wx-team-manager-mapping-9">{{ rInitials(g.name) }}</span>
          <div class="wx-manage-store-workspace-4">
            <div class="wx-team-manager-mapping-10">{{ g.name }}</div>
            <div class="wx-group-roster-row-2">{{ g.rosters.length }} teams · {{ g.sport }}</div>
          </div>
          <span class="wx-agnostic-block-list-4">
            <span v-if="(modes[g.id] || 'league') === 'teams'" :style="{ color: teamsSetFor(g) >= g.rosters.length ? '#0e0e10' : '#b81d14' }" class="wx-team-manager-mapping-11"><span :style="{ background: teamsSetFor(g) >= g.rosters.length ? '#1f9d55' : '#e1251b' }" class="wx-branding-panel-3" /> {{ teamsSetFor(g) }}/{{ g.rosters.length }} teams set</span>
            <span v-else class="wx-team-manager-mapping-12"><span class="wx-team-manager-mapping-13" /> League Manager</span>
          </span>
          <IconChevron :size="18" :style="{ flexShrink: 0, color: '#9a9aa1', transform: openId === g.id ? 'rotate(180deg)' : 'none', transition: 'transform .16s' }" />
        </button>
        <div v-if="openId === g.id" class="wx-team-manager-mapping-14">
          <!-- Fulfillment routing: league manager, one group manager, or individual team managers -->
          <div class="wx-team-manager-mapping-15">
            <button v-for="o in [{ k: 'league', l: 'League-level' }, { k: 'teams', l: 'Individual teams' }]" :key="o.k" type="button" @click="setMode(g.id, o.k)" :style="{ background: (modes[g.id] || 'league') === o.k ? '#fff' : 'transparent', color: (modes[g.id] || 'league') === o.k ? '#0e0e10' : '#6b6b72', boxShadow: (modes[g.id] || 'league') === o.k ? '0 1px 3px rgba(20,20,30,.12)' : 'none' }" class="wx-team-manager-mapping-16">{{ o.l }}</button>
          </div>

          <div v-if="autoSwitched && autoSwitched.gid === g.id && (modes[g.id] || 'league') === 'teams'" class="wx-team-manager-mapping-17">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b07a10" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="wx-top-sort-head-2"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
            <span class="wx-team-manager-mapping-18">{{ g.name }} was switched to <strong>individual team managers</strong> so you can assign this team directly. The group manager no longer applies.</span>
            <button type="button" @click="setMode(g.id, 'group')" class="wx-team-manager-mapping-19">Undo</button>
          </div>

          <div v-if="(modes[g.id] || 'league') === 'league'" class="wx-team-manager-mapping-20">
            <span class="wx-team-manager-mapping-21"><IconVan :size="17" /></span>
            <span class="wx-team-manager-mapping-22">All {{ g.name }} orders ship to the league manager — <strong class="wx-create-group-modal-12">{{ leagueManager }}</strong>.</span>
          </div>

          <template v-if="(modes[g.id] || 'league') === 'teams'">
            <div class="wx-canvas-panel-field-2">Individual Teams <span class="wx-roster-manager-strip-editable-3">· assign a coach per team</span></div>
            <div class="wx-team-manager-mapping-23">
              <div v-for="(r, ri) in g.rosters" :key="r.id" :style="{ borderTop: ri === 0 ? 'none' : '1px solid #f3f3f4' }" class="wx-team-manager-mapping-24">
                <div class="wx-empty-state-7">
                  <span :style="{ background: rTint(g.color, 0.14), color: g.color }" class="wx-team-manager-mapping-25">{{ r.division || rInitials(r.name) }}</span>
                  <div class="wx-manage-store-workspace-4">
                    <div class="wx-edit-product-modal-23">{{ r.name }}</div>
                    <div class="wx-team-manager-mapping-26">
                      <span class="wx-cross-store-pending-20">{{ effFor(g, r).name }}</span>
                      <MgrSrcBadge :src="effFor(g, r).src" />
                    </div>
                  </div>
                  <button v-if="managers[r.id] !== undefined" type="button" @click="removeTeamOverride(r.id)" class="wx-team-manager-mapping-27"><IconX :size="13" /> Remove</button>
                  <button v-else type="button" @click="addTeamOverride(r.id)" class="wx-team-manager-mapping-28"><IconPlus :size="13" :style="{ strokeWidth: 2.4 }" /> Assign coach</button>
                </div>
                <div v-if="managers[r.id] !== undefined" class="wx-roster-group-modal-12">
                  <div class="wx-my-logos-modal-14">
                    <div class="wx-manager-fields-1">
                      <div>
                        <div class="wx-field-1">First Name</div>
                        <input :value="(managers[r.id] || {}).firstName || ''" @input="setField(r.id, 'firstName', $event.target.value)" placeholder="First name"
                          :style="{ fontSize: '13.5px', fontFamily: 'inherit' }" class="wx-field-2" />
                      </div>
                      <div>
                        <div class="wx-field-1">Last Name</div>
                        <input :value="(managers[r.id] || {}).lastName || ''" @input="setField(r.id, 'lastName', $event.target.value)" placeholder="Last name"
                          :style="{ fontSize: '13.5px', fontFamily: 'inherit' }" class="wx-field-2" />
                      </div>
                      <div>
                        <div class="wx-field-1">Email</div>
                        <input :value="(managers[r.id] || {}).email || ''" @input="setField(r.id, 'email', $event.target.value)" placeholder="coach@example.com"
                          :style="{ fontSize: '13.5px', fontFamily: 'inherit' }" class="wx-field-2" />
                      </div>
                    </div>
                    <div class="wx-manager-fields-2">
                      <div>
                        <div class="wx-field-1">Phone</div>
                        <input :value="(managers[r.id] || {}).phone || ''" @input="setField(r.id, 'phone', $event.target.value)" placeholder="(000) 000-0000"
                          inputmode="tel" maxlength="14"
                          :style="{ fontSize: '13.5px', fontFamily: 'JetBrains Mono, monospace' }" class="wx-field-2" />
                      </div>
                      <div>
                        <div class="wx-field-1">Address</div>
                        <input :value="(managers[r.id] || {}).address || ''" @input="setField(r.id, 'address', $event.target.value)" placeholder="Street, City, State ZIP"
                          :style="{ fontSize: '13.5px', fontFamily: 'inherit' }" class="wx-field-2" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>

          <div class="wx-team-manager-mapping-29">
            <span class="wx-store-select-row-5"><template v-if="(modes[g.id] || 'league') === 'teams'">Every roster needs a complete team manager (incl. address) before pending orders can be submitted.</template><template v-else>Orders route to <strong class="wx-team-manager-mapping-30">{{ leagueManager }}</strong> — nothing else to assign.</template></span>
            <button type="button" @click="openId = null; toast = `Mapping saved for ${g.name}`" class="wx-roster-assign-field-6">Save Mapping</button>
          </div>
        </div>
      </div>
    </div>
    <div v-if="loose.length > 0" class="wx-bank-zone-8">
      <button type="button" @click="openId = openId === 'standalone' ? null : 'standalone'" :style="{ background: openId === 'standalone' ? '#fafafb' : '#fff' }" class="wx-team-manager-mapping-8">
        <span class="wx-team-manager-mapping-31"><IconUsers :size="17" /></span>
        <div class="wx-manage-store-workspace-4">
          <div class="wx-team-manager-mapping-10">Unassigned Teams</div>
          <div class="wx-group-roster-row-2">{{ loose.length }} {{ loose.length === 1 ? "team" : "teams" }} · not connected to a division</div>
        </div>
        <span class="wx-team-manager-mapping-32"><span :style="{ background: standaloneSetCnt ? '#1f9d55' : '#c0c0c6' }" class="wx-branding-panel-3" /> {{ standaloneSetCnt }}/{{ loose.length }} set</span>
        <IconChevron :size="18" :style="{ flexShrink: 0, color: '#9a9aa1', transform: openId === 'standalone' ? 'rotate(180deg)' : 'none', transition: 'transform .16s' }" />
      </button>
      <div v-if="openId === 'standalone'" class="wx-team-manager-mapping-14">
        <div class="wx-canvas-panel-field-2">Unassigned Teams <span class="wx-roster-manager-strip-editable-3">· assign a manager per team</span></div>
        <div class="wx-team-manager-mapping-23">
          <div v-for="(r, ri) in loose" :key="r.id" :style="{ borderTop: ri === 0 ? 'none' : '1px solid #f3f3f4' }" class="wx-team-manager-mapping-24">
            <div class="wx-empty-state-7">
              <span class="wx-team-manager-mapping-33">{{ rInitials(r.name) }}</span>
              <div class="wx-manage-store-workspace-4">
                <div class="wx-edit-product-modal-23">{{ r.name }}</div>
                <div class="wx-team-manager-mapping-26">
                  <span class="wx-cross-store-pending-20">{{ effectiveManagerFor(org, store, null, r.id).name }}</span>
                  <MgrSrcBadge :src="effectiveManagerFor(org, store, null, r.id).src" />
                </div>
              </div>
              <button v-if="managers[r.id] !== undefined" type="button" @click="removeTeamOverride(r.id)" class="wx-team-manager-mapping-27"><IconX :size="13" /> Remove</button>
              <button v-else type="button" @click="addTeamOverride(r.id)" class="wx-team-manager-mapping-28"><IconPlus :size="13" :style="{ strokeWidth: 2.4 }" /> Assign manager</button>
            </div>
            <div v-if="managers[r.id] !== undefined" class="wx-roster-group-modal-12">
              <div class="wx-my-logos-modal-14">
                <div class="wx-manager-fields-1">
                  <div>
                    <div class="wx-field-1">First Name</div>
                    <input :value="(managers[r.id] || {}).firstName || ''" @input="setField(r.id, 'firstName', $event.target.value)" placeholder="First name"
                      :style="{ fontSize: '13.5px', fontFamily: 'inherit' }" class="wx-field-2" />
                  </div>
                  <div>
                    <div class="wx-field-1">Last Name</div>
                    <input :value="(managers[r.id] || {}).lastName || ''" @input="setField(r.id, 'lastName', $event.target.value)" placeholder="Last name"
                      :style="{ fontSize: '13.5px', fontFamily: 'inherit' }" class="wx-field-2" />
                  </div>
                  <div>
                    <div class="wx-field-1">Email</div>
                    <input :value="(managers[r.id] || {}).email || ''" @input="setField(r.id, 'email', $event.target.value)" placeholder="coach@example.com"
                      :style="{ fontSize: '13.5px', fontFamily: 'inherit' }" class="wx-field-2" />
                  </div>
                </div>
                <div class="wx-manager-fields-2">
                  <div>
                    <div class="wx-field-1">Phone</div>
                    <input :value="(managers[r.id] || {}).phone || ''" @input="setField(r.id, 'phone', $event.target.value)" placeholder="(000) 000-0000"
                      inputmode="tel" maxlength="14"
                      :style="{ fontSize: '13.5px', fontFamily: 'JetBrains Mono, monospace' }" class="wx-field-2" />
                  </div>
                  <div>
                    <div class="wx-field-1">Address</div>
                    <input :value="(managers[r.id] || {}).address || ''" @input="setField(r.id, 'address', $event.target.value)" placeholder="Street, City, State ZIP"
                      :style="{ fontSize: '13.5px', fontFamily: 'inherit' }" class="wx-field-2" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="wx-team-manager-mapping-34">Rosters with no manager fall back to <strong class="wx-team-manager-mapping-30">{{ leagueManager }}</strong>.</div>
      </div>
    </div>
    <Toast :message="toast" :on-done="() => (toast = null)" />
  </div>
</template>

<script>
// Vue conversion of TeamManagerMapping (workspace asset 19) — Team Manager &
// Freight Mapping (feature-gated): live structure + manager state come from
// the shared org (lifted to Dashboard) so this section and the Rosters tab
// mirror each other. The inline field()/managerFields() render helpers are
// expanded per call site. The original's unused `groupAssigned` /
// `groupAssignedHere` locals are not carried.
import Toast from "../Toast.vue";
import { IconChevron, IconUsers, IconX, IconPlus } from "../icons.js";
import IconVan from "./IconVan.vue";
import MgrSrcBadge from "./MgrSrcBadge.vue";
import { rInitials } from "../roster-seeds.js";
import { rTint, formatPhone, managerComplete, effectiveManagerFor, leagueManagerName } from "./roster-org.js";
import { INTEGRATION } from "../integration.js";

export default {
  name: "WxTeamManagerMapping",
  components: { Toast, IconChevron, IconUsers, IconX, IconPlus, IconVan, MgrSrcBadge },
  props: { store: {}, org: {}, setOrg: Function, focus: {} },
  data() {
    return {
      INT: INTEGRATION.on,
      openId: this.org.groups[0] ? this.org.groups[0].id : null,
      toast: null,
      autoSwitched: null, // { gid } — set by jump-in auto-switch
    };
  },
  computed: {
    groups() { return this.org.groups; },
    loose() { return this.org.loose.filter((r) => r.id !== "single-roster"); },
    leagueManager() { return leagueManagerName(this.store); },
    managers() { return this.org.managers || {}; },
    modes() { return this.org.modes || {}; },
    overrideTotal() {
      return this.groups.reduce((n, g) => n + g.rosters.filter((r) => (this.managers[r.id] || {}).name).length, 0)
        + this.loose.filter((r) => (this.managers[r.id] || {}).name).length;
    },
    standaloneSetCnt() { return this.loose.filter((r) => (this.managers[r.id] || {}).name).length; },
    focusKey() { return this.focus && this.focus.n; },
  },
  watch: {
    // Jump target from the Rosters tab: open the right panel. If a specific team
    // was targeted while its group used a single group manager, auto-switch the
    // group to individual-team mode — warned inline, undoable.
    focusKey() { this.applyFocus(); },
  },
  mounted() {
    this.applyFocus();
  },
  methods: {
    rInitials, rTint, effectiveManagerFor,
    applyFocus() {
      const focus = this.focus;
      if (!focus) return;
      if (focus.groupId) {
        this.openId = focus.groupId;
        if (focus.rosterId && (this.modes[focus.groupId] || "league") !== "teams") {
          this.setModes((c) => ({ ...c, [focus.groupId]: "teams" }));
          this.autoSwitched = { gid: focus.groupId };
        }
      } else if (focus.rosterId) {
        this.openId = "standalone";
      }
    },
    setManagers(fn) { this.setOrg((o) => ({ ...o, managers: typeof fn === "function" ? fn(o.managers || {}) : fn })); },
    setModes(fn) { this.setOrg((o) => ({ ...o, modes: typeof fn === "function" ? fn(o.modes || {}) : fn })); },
    setMode(gid, v) { this.setModes((c) => ({ ...c, [gid]: v })); if (this.autoSwitched && this.autoSwitched.gid === gid) this.autoSwitched = null; },
    setField(id, f, val) {
      this.setManagers((cur) => {
        const rec = { ...(cur[id] || {}), [f]: f === "phone" ? formatPhone(val) : val };
        if (f === "firstName" || f === "lastName") rec.name = [rec.firstName, rec.lastName].filter(Boolean).join(" ").trim();
        return { ...cur, [id]: rec };
      });
    },
    addTeamOverride(rid) { this.setManagers((cur) => ({ ...cur, [rid]: { firstName: "", lastName: "", name: "", email: "", phone: "", address: "" } })); },
    removeTeamOverride(rid) { this.setManagers((cur) => { const n = { ...cur }; delete n[rid]; return n; }); },
    // Effective manager for a team, respecting the group's mode.
    effFor(g, r) { return effectiveManagerFor(this.org, this.store, g && g.id, r.id); },
    teamsSetFor(g) { return g.rosters.filter((r) => managerComplete(this.managers[r.id])).length; },
  },
};
</script>
