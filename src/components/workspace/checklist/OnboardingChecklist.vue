<template>
  <component :is="'style'">{{ ckCss }}</component>
  <template v-if="open">
    <ChecklistLauncher v-if="collapsed"
      :pct="pct" :total="total" :completed="completed" :accent="accentObj"
      :position="position" :all-done="allDone" :bottom="bottom"
      :on-expand="() => (collapsed = false)" />
    <ChecklistCard v-else
      :store="store" :done="done" :accent="accentObj" :position="position" :bottom="bottom"
      :on-step="handleStep"
      :on-collapse="() => (collapsed = true)"
      :on-dismiss="dismiss" />
  </template>
</template>

<script>
// Vue conversion of OnboardingChecklist (workspace asset 27) — controller.
// Tracks the SAME app CustomEvents the old tour used (tour:product-ready /
// product-published / roster-added / store-live), derives completion from the
// live store object, and persists per-store to localStorage. The inline
// ChecklistStyles component is the mounted-only <style> at the top.
import ChecklistLauncher from "./ChecklistLauncher.vue";
import ChecklistCard from "./ChecklistCard.vue";
import { CHECKLIST_STEPS, resolveAccent, deriveDone, loadPersisted, savePersisted, dismissKey } from "./checklist-shared.js";

export default {
  name: "WxOnboardingChecklist",
  components: { ChecklistLauncher, ChecklistCard },
  props: { run: {}, store: {}, screen: {}, accent: { default: "red" }, position: { default: "right" }, onStepAction: {}, onDismiss: {}, onComplete: {} },
  data() {
    return {
      open: false, // controller active?
      collapsed: false, // expanded vs launcher pill
      done: {},
      ckCss: `
      @keyframes ckPop { from { transform: translateY(12px) scale(.985) } to { transform: none } }
    `,
    };
  },
  computed: {
    accentObj() { return resolveAccent(this.accent); },
    storeId() { return this.store && this.store.id; },
    completed() { return CHECKLIST_STEPS.filter((s) => this.done[s.id]).length; },
    total() { return CHECKLIST_STEPS.length; },
    pct() { return Math.round(this.completed / this.total * 100); },
    allDone() { return this.completed === this.total; },
    // The dashboard has a fixed action/launch bar pinned to the bottom (~70px).
    // Lift the checklist above it so the corner button is never covered.
    bottom() { return this.screen === "dashboard" ? 96 : 24; },
  },
  watch: {
    // Start / reset when the run flag (a fresh first store) flips.
    run() { this.syncRun(); },
    storeId() { this.syncRun(); },
    // Re-merge whenever the live store object changes (products added, went live).
    store() { this.mergeFromStore(); },
    open() { this.mergeFromStore(); },
    // Fire onComplete once all four are done.
    completed() { this.checkComplete(); },
  },
  created() {
    this._completedRef = 0;
  },
  mounted() {
    // Listen to the SAME completion events the old tour used.
    this._onReady = () => { if (this.open) this.mark("product-added"); };
    this._onPublished = () => { if (this.open) this.mark(["product-added", "product-published"]); };
    this._onRoster = () => { if (this.open) this.mark("roster"); };
    this._onLive = () => { if (this.open) this.mark(["product-added", "product-published", "launch"]); };
    window.addEventListener("tour:product-ready", this._onReady);
    window.addEventListener("tour:product-published", this._onPublished);
    window.addEventListener("tour:roster-added", this._onRoster);
    window.addEventListener("tour:store-live", this._onLive);
    this.syncRun();
    this.checkComplete();
  },
  beforeUnmount() {
    clearTimeout(this._startTimer);
    window.removeEventListener("tour:product-ready", this._onReady);
    window.removeEventListener("tour:product-published", this._onPublished);
    window.removeEventListener("tour:roster-added", this._onRoster);
    window.removeEventListener("tour:store-live", this._onLive);
  },
  methods: {
    syncRun() {
      clearTimeout(this._startTimer);
      if (this.run) {
        const dismissed = (() => { try { return localStorage.getItem(dismissKey(this.storeId)) === "true"; } catch (e) { return false; } })();
        if (dismissed) { this.open = false; return; }
        this._startTimer = setTimeout(() => {
          this.done = { ...deriveDone(this.store), ...loadPersisted(this.storeId) };
          this.collapsed = false;
          this.open = true;
        }, 450);
        return;
      }
      this.open = false;
    },
    mergeFromStore() {
      if (!this.open) return;
      const cur = this.done;
      const merged = { ...cur, ...deriveDone(this.store), ...loadPersisted(this.storeId) };
      // keep anything already true
      Object.keys(cur).forEach((k) => { if (cur[k]) merged[k] = true; });
      this.done = merged;
    },
    // Mark a step done + persist.
    mark(ids) {
      const next = { ...this.done };
      (Array.isArray(ids) ? ids : [ids]).forEach((id) => { next[id] = true; });
      savePersisted(this.storeId, next);
      this.done = next;
    },
    checkComplete() {
      if (this.open && this.completed === CHECKLIST_STEPS.length && this._completedRef < CHECKLIST_STEPS.length) {
        this.onComplete && this.onComplete();
      }
      this._completedRef = this.completed;
    },
    handleStep(id) {
      this.onStepAction && this.onStepAction(id);
    },
    dismiss() {
      try { localStorage.setItem(dismissKey(this.storeId), "true"); } catch (e) {}
      this.open = false;
      this.onDismiss && this.onDismiss();
    },
  },
};
</script>
