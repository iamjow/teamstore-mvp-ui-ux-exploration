<template>
  <div>
    <h3 class="wx-general-info-1">Team Manager Access</h3>
    <p class="wx-tmaccess-section-1">Invite this store's team manager to a slimmed-down portal with exactly two areas — Reporting and Rosters. No products, orders, settings, or vault. Access is scoped to this store only.</p>
    <div class="wx-tmaccess-section-2">
      <div class="wx-tmaccess-section-3">SEND AN INVITE</div>
      <div class="wx-tmaccess-section-4">
        <input :value="email" @input="email = $event.target.value" @keydown="(e) => { if (e.key === 'Enter') send(); }" placeholder="manager@team.org" type="email" class="wx-tmaccess-section-5" />
        <Button variant="primary" :disabled="!valid" @click="send">Send Invite</Button>
      </div>
      <div class="wx-bundle-price-settings-7">The invitee gets an email link to set a password for the Team Manager Portal.</div>
    </div>
    <div class="wx-order-window-scheduler-18">
      <div :style="{ gridTemplateColumns: grid }" class="wx-tmaccess-section-6">
        <span>Invitee</span><span>Invited</span><span>Status</span><span />
      </div>
      <div v-if="invites.length === 0" class="wx-tmaccess-section-7">No team managers invited yet.</div>
      <div v-for="inv in invites" :key="inv.id" :style="{ gridTemplateColumns: grid }" class="wx-tmaccess-section-8">
        <span class="wx-products-list-v2-28">
          <span :style="{ background: inv.status === 'active' ? '#0e0e10' : '#f1f1f3', color: inv.status === 'active' ? '#fff' : '#6b6b72' }" class="wx-tmaccess-section-9">{{ inv.email[0].toUpperCase() }}</span>
          <span class="wx-file-chip-3">{{ inv.email }}</span>
        </span>
        <span class="wx-products-list-v2-35">{{ inv.invited }}</span>
        <span>
          <span v-if="inv.status === 'active'" class="wx-tmaccess-section-10">
            <span class="wx-tmaccess-section-11"><span class="wx-tmaccess-section-12" />Active</span>
            <span v-if="inv.lastLogin" class="wx-owread-cell-2">Last login {{ inv.lastLogin }}</span>
          </span>
          <span v-else class="wx-tmaccess-section-13"><span class="wx-tmaccess-section-14" />Invited · not logged in</span>
        </span>
        <span class="wx-tmaccess-section-15">
          <button v-if="inv.status === 'active'" type="button" @click="openPortal(inv)" class="wx-tmaccess-section-16">View portal as</button>
          <button v-else type="button" @click="resend(inv)" class="wx-tmaccess-section-17">Resend</button>
          <button type="button" @click="revokeTarget = inv" class="wx-tmaccess-section-18">Revoke</button>
        </span>
      </div>
    </div>
    <Modal :open="!!revokeTarget" :on-close="() => (revokeTarget = null)" :width="440">
      <div class="wx-archive-store-modal-1">
        <h2 class="wx-tmaccess-section-19">Revoke access?</h2>
        <p class="wx-general-info-50">
          {{ revokeTarget ? (revokeTarget.email + " will immediately lose access to Reporting and Rosters for this store. You can re-invite them at any time.") : "" }}
        </p>
      </div>
      <div class="wx-archive-store-modal-8">
        <Button variant="secondary" @click="revokeTarget = null">Cancel</Button>
        <Button variant="primary" @click="revoke">Revoke Access</Button>
      </div>
    </Modal>
    <div v-if="toast" class="wx-tmaccess-section-20">{{ toast }}</div>
  </div>
</template>

<script>
// Vue conversion of TMAccessSection (workspace asset 28 leaf, pulled forward
// for phase 8b) — 2.2 Team Manager Access (store-level portal invites).
// Invites persist on window.__tmInvites, matching the original's cross-mount
// bridge.
import Modal from "../Modal.vue";
import Button from "../Button.vue";

// Exported: pteHasActiveTM (products/pte-shared.js) reads the same invite store.
export function seedTmInvites(store) {
  window.__tmInvites = window.__tmInvites || [];
  if (!window.__tmInvites.some((i) => i.storeId === store.id)) {
    const nm = store.storeTitle || store.teamName || "Team Store";
    window.__tmInvites.push(
      { id: "tm-" + store.id + "-1", email: "d.hargrove@lincolnathletics.org", storeId: store.id, storeName: nm, invited: "Jun 12, 2026", status: "active", lastLogin: "Jul 28, 2026" },
      { id: "tm-" + store.id + "-2", email: "coach.ramos@westsidewolves.com", storeId: store.id, storeName: nm, invited: "Jul 21, 2026", status: "invited" }
    );
  }
  return window.__tmInvites.filter((i) => i.storeId === store.id);
}

export default {
  name: "WxTMAccessSection",
  components: { Modal, Button },
  props: { store: {} },
  data() {
    return {
      invites: seedTmInvites(this.store).slice(),
      email: "",
      toast: null,
      revokeTarget: null,
      grid: "minmax(240px,1.6fr) 120px 170px 210px",
    };
  },
  computed: {
    valid() { return /.+@.+\..+/.test(this.email.trim()); },
  },
  watch: {
    toast(v) {
      clearTimeout(this._toastTimer);
      if (!v) return;
      this._toastTimer = setTimeout(() => (this.toast = null), 2600);
    },
  },
  beforeUnmount() {
    clearTimeout(this._toastTimer);
  },
  methods: {
    sync(nextForStore) {
      window.__tmInvites = (window.__tmInvites || []).filter((i) => i.storeId !== this.store.id).concat(nextForStore);
      this.invites = nextForStore;
    },
    send() {
      if (!this.valid) return;
      this.sync([{ id: "tm" + Date.now(), email: this.email.trim(), storeId: this.store.id, storeName: this.store.storeTitle || this.store.teamName || "Team Store", invited: "Jul 30, 2026", status: "invited" }, ...this.invites]);
      this.toast = "Invite sent to " + this.email.trim();
      this.email = "";
    },
    resend(inv) { this.toast = "Invite re-sent to " + inv.email; },
    openPortal(inv) { window.__openTmPortal && window.__openTmPortal(inv, this.store); },
    revoke() {
      if (!this.revokeTarget) return;
      this.sync(this.invites.filter((i) => i.id !== this.revokeTarget.id));
      this.toast = "Access revoked for " + this.revokeTarget.email;
      this.revokeTarget = null;
    },
  },
};
</script>
