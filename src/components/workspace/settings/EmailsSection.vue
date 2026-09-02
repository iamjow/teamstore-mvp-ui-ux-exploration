<template>
  <div>
    <h3 class="wx-general-info-1">Emails</h3>
    <p class="wx-tmaccess-section-1">Workspace defaults for every transactional email the platform sends. Individual stores can override a template from that store's Settings. All emails are trigger-based — no schedules, no duplicates per event.</p>
    <div v-for="g in SYSTEM_EMAILS" :key="g.group" class="wx-step1-basics-27">
      <div class="wx-order-window-scheduler-2">{{ g.group }}</div>
      <div class="wx-create-bundle-section-5">{{ g.note }}</div>
      <div class="wx-order-window-scheduler-18">
        <div v-for="(r, ri) in g.rows" :key="r.id" :style="{ borderTop: ri === 0 ? 'none' : '1px solid #f4f4f5' }">
          <div :style="{ background: open === r.id ? '#fafafa' : '#fff' }" class="wx-emails-section-1" @click="open = open === r.id ? null : r.id">
            <span class="wx-manage-store-workspace-4">
              <span :style="{ color: state[r.id].on ? '#0e0e10' : '#9a9aa1' }" class="wx-emails-section-2">{{ r.name }}</span>
              <span class="wx-emails-section-3">{{ r.purpose }}</span>
            </span>
            <span v-if="!state[r.id].on" class="wx-emails-section-4">DISABLED</span>
            <span @click.stop class="wx-emails-section-5">
              <SettingsToggle :value="state[r.id].on" :on-change="(v) => { patch(r.id, { on: v }); toast = r.name + (v ? ' enabled' : ' disabled'); }" />
            </span>
            <span :style="{ transform: open === r.id ? 'rotate(180deg)' : 'none' }" class="wx-emails-section-6">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6l5 5 5-5" /></svg>
            </span>
          </div>
          <div v-if="open === r.id" class="wx-emails-section-7">
            <label class="wx-emails-section-8">Subject</label>
            <input :value="state[r.id].subject" @input="patch(r.id, { subject: $event.target.value })" class="wx-emails-section-9" />
            <label class="wx-emails-section-8">Body</label>
            <textarea :value="state[r.id].body" @input="patch(r.id, { body: $event.target.value })" :rows="Math.min(10, state[r.id].body.split('\n').length + 1)" class="wx-emails-section-10" />
            <div class="wx-emails-section-11">
              <span class="wx-frequently-visited-shelf-5">{{ placeholdersLabel }} are filled per event at send time.</span>
              <span class="wx-loading-overlay-2">
                <button type="button" @click="patch(r.id, { subject: r.subject, body: r.body })" class="wx-emails-section-12">Reset to default</button>
                <button type="button" @click="toast = r.name + ' template saved'; open = null;" class="wx-emails-section-13">Save template</button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="toast" class="wx-tmaccess-section-20">{{ toast }}</div>
  </div>
</template>

<script>
// Vue conversion of EmailsSection (workspace asset 28) — 3.1 Emails:
// inventory from the Confluence "System Emails" spec. Template state persists
// on window.__sysEmailState, matching the original's cross-mount bridge.
import SettingsToggle from "./SettingsToggle.vue";

// ── 3.1 Emails — inventory from the Confluence "System Emails" spec ──
export const SYSTEM_EMAILS = [
  { group: "Reps & Team Managers", note: "Sent to the store-owning rep and the team manager on record. With no manager on file, only the rep receives it.", rows: [
    { id: "status-changed", name: "Store Status Changed", purpose: "Any store status transition — one email per change.", subject: "{{store}} is now {{newStatus}}", body: "Hi {{firstName}},\n\n{{store}} changed from {{prevStatus}} to {{newStatus}} on {{timestamp}}, triggered by {{actor}}.\n\nArchived stores can't be restored without support.\n\nOpen the store workspace: {{workspaceLink}}" },
    { id: "buyer-created", name: "New Buyer Account Created", purpose: "A consumer creates a storefront account for the first time.", subject: "New buyer on {{store}}: {{buyerName}}", body: "Hi {{firstName}},\n\n{{buyerName}} ({{buyerEmail}}) created an account on {{store}} as {{role}} at {{timestamp}}.\n\nView roster & orders: {{storeLink}}" },
    { id: "order-placed", name: "New Storefront Order Placed", purpose: "Any consumer completes checkout and an order is created.", subject: "New order #{{orderNo}} on {{store}} — {{total}}", body: "Hi {{firstName}},\n\n{{buyerName}} placed order #{{orderNo}} on {{store}}.\n\n{{itemList}}\n\nOrder total: {{total}}\n\nView the order: {{orderLink}}" },
    { id: "rostered-created", name: "Rostered Player Account Created", purpose: "Account creation matched to a roster entry — replaces the general buyer email.", subject: "Rostered player joined {{store}}: {{playerName}}", body: "Hi {{firstName}},\n\n{{playerName}} ({{playerEmail}}) created an account and matched roster entry {{rosterEntry}} on {{store}} at {{timestamp}}." },
    { id: "rostered-gear", name: "Rostered Player Ordered Team Gear", purpose: "A rostered player orders Team Required or Team Supplied gear.", subject: "{{playerName}} ordered team gear — #{{orderNo}}", body: "Hi {{firstName}},\n\n{{playerName}} ({{rosterEntry}}) placed order #{{orderNo}} containing team gear.\n\n{{itemList}}\n\nOrder total: {{total}}\n\nReview pending orders: {{pendingLink}}" },
  ]},
  { group: "Reps only", note: "Sent exclusively to the store-owning rep.", rows: [
    { id: "cancel-request", name: "Consumer Cancellation Request", purpose: "A buyer requests a cancellation — the rep must action it manually.", subject: "Cancellation requested on order #{{orderNo}}", body: "Hi {{firstName}},\n\n{{buyerName}} requested cancellation of order #{{orderNo}} ({{total}}).\nReason: {{reason}}\n\nThis order has NOT been cancelled — review and action the request: {{orderLink}}" },
    { id: "moq-ready", name: "Pending Batch Ready (MOQ Reached)", purpose: "Pending orders reach the configured MOQ threshold.", subject: "{{store}} hit MOQ — {{pendingCount}} pending orders ready", body: "Hi {{firstName}},\n\nPending orders on {{store}} reached your MOQ ({{pendingCount}} of {{moq}}), worth {{pendingValue}}.\n\n{{productBreakdown}}\n\nProcess the batch: {{pendingLink}}" },
  ]},
  { group: "Consumers", note: "Sent to the buyer whose account or order triggered the event. All include an unsubscribe/preference link.", rows: [
    { id: "order-confirm", name: "Order Confirmation", purpose: "Checkout complete — sent within 2 minutes.", subject: "Your {{store}} order #{{orderNo}} is confirmed", body: "Hi {{buyerFirst}},\n\nThanks for your order from {{store}}!\n\n{{itemizedList}}\n\nTotal: {{total}}\nEstimated timeline: {{timeline}}\n\nView your order: {{accountLink}}" },
    { id: "order-status", name: "Order Status Update", purpose: "One email per order status transition (e.g. Shipped).", subject: "Order #{{orderNo}} update: {{newStatus}}", body: "Hi {{buyerFirst}},\n\nYour {{store}} order #{{orderNo}} is now {{newStatus}}.\n{{statusDetail}}\n\nTrack it here: {{orderLink}}" },
    { id: "store-closing", name: "Store Closing Notice", purpose: "Store transitions to Closed — sent to all account holders.", subject: "{{store}} has closed", body: "Hi {{buyerFirst}},\n\n{{store}} closed on {{closeDate}}. {{closureMessage}}\n\nOutstanding orders: {{outstandingStatus}}\n\nQuestions? Contact {{repContact}}." },
    { id: "window-closed", name: "Ordering Window Closed", purpose: "A pop-up window auto-closes — sent to account holders who haven't ordered.", subject: "Ordering has closed for {{store}}", body: "Hi {{buyerFirst}},\n\nThe ordering window for {{store}} closed on {{closeDate}} and new orders are no longer available.\n\nQuestions? Contact {{repContact}}." },
    { id: "window-closing", name: "Ordering Window Closing Soon", purpose: "48-hour advance notice to account holders who haven't ordered yet.", subject: "Last chance — {{store}} closes {{closeDateTime}}", body: "Hi {{buyerFirst}},\n\nThe ordering window for {{store}} closes {{closeDateTime}} — don't miss your gear.\n\nShop now: {{storefrontLink}}" },
    { id: "order-error", name: "Order Error", purpose: "A processing error needs buyer action — plain-language, never generic.", subject: "Action needed on your {{store}} order #{{orderNo}}", body: "Hi {{buyerFirst}},\n\nThere was a problem with order #{{orderNo}}: {{plainErrorDescription}}\n\nWhat to do next: {{nextSteps}}\n\nNeed help? Contact {{repContact}}." },
    { id: "cancel-confirm", name: "Cancellation Request Confirmation", purpose: "Confirms receipt of a cancellation request — not the cancellation itself.", subject: "We received your cancellation request for #{{orderNo}}", body: "Hi {{buyerFirst}},\n\nWe received your cancellation request for order #{{orderNo}}. Cancellation is NOT guaranteed — it's subject to review, usually within {{responseTimeframe}}.\n\nQuestions? Contact {{repContact}}." },
  ]},
];

export default {
  name: "WxEmailsSection",
  components: { SettingsToggle },
  data() {
    if (!window.__sysEmailState) {
      window.__sysEmailState = {};
      SYSTEM_EMAILS.forEach((g) => g.rows.forEach((r) => { window.__sysEmailState[r.id] = { on: true, subject: r.subject, body: r.body }; }));
    }
    // "{{placeholders}}" as a data value — a literal inside {{ }} dies on its own }}.
    return { state: { ...window.__sysEmailState }, open: null, toast: null, SYSTEM_EMAILS, placeholdersLabel: "{{placeholders}}" };
  },
  watch: {
    toast(v) {
      clearTimeout(this._toastTimer);
      if (!v) return;
      this._toastTimer = setTimeout(() => (this.toast = null), 2400);
    },
  },
  beforeUnmount() {
    clearTimeout(this._toastTimer);
  },
  methods: {
    patch(id, p) {
      const next = { ...this.state, [id]: { ...this.state[id], ...p } };
      window.__sysEmailState = next;
      this.state = next;
    },
  },
};
</script>
