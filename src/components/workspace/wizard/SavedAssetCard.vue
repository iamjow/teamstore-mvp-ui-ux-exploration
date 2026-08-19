<template>
  <div
    @mouseenter="hover = true"
    @mouseleave="hover = false"
    :style="{ border: `1px solid ${committed ? '#1f9d55' : hover ? '#c7c7cd' : '#ececf0'}`, borderRadius: '10px', boxShadow: hover ? '0 6px 18px rgba(20,20,30,.08)' : 'none' }" class="wx-saved-asset-card-1">
    <div class="wx-saved-asset-card-2">
      <StackedThumbs v-if="kind === 'cart'" :items="items" />
      <div v-else-if="photo" class="wx-saved-asset-card-3"><CatalogPhoto :photo="photo" :alt="title" /></div>
      <div v-else class="wx-saved-asset-card-4">{{ letter || (title || "P").slice(0, 1) }}</div>
      <span v-if="kind === 'cart'" class="wx-saved-asset-card-5"><IconLayers :size="12" /> {{ items.length }} items</span>
      <span v-if="badge && !committed" class="wx-saved-asset-card-6">{{ badge }}</span>
      <span v-if="committed" class="wx-saved-asset-card-7"><IconCheck :size="13" :style="{ strokeWidth: 2.8 }" /> In Store</span>
    </div>
    <div class="wx-saved-asset-card-8">
      <div class="wx-saved-asset-card-9">{{ title }}</div>
      <div class="wx-saved-asset-card-10">{{ subtitle }}</div>
      <RosterAssignField v-if="assignEnabled && !committed" :variant="assignVariant" direction="down" :value="assigned || []" :on-change="onAssign" :accent="accent" />
      <div class="wx-saved-asset-card-11">
        <div v-if="committed" class="wx-saved-asset-card-12">
          <div v-if="assignEnabled" class="wx-saved-asset-card-13">
            <IconUsers :size="13" :style="{ flexShrink: 0, marginTop: '2px', color: '#9a9aa1' }" />
            <div class="wx-store-select-row-3">
              <div class="wx-saved-asset-card-14">Assigned to</div>
              <span v-if="isLeagueWide" class="wx-saved-asset-card-15">Entire league · all teams</span>
              <div v-else class="wx-saved-asset-card-16">
                <span v-for="(n, i) in assignedNames.slice(0, 3)" :key="i" class="wx-saved-asset-card-17">{{ n }}</span>
                <span v-if="assignedNames.length > 3" class="wx-saved-asset-card-18">+{{ assignedNames.length - 3 }}</span>
              </div>
            </div>
          </div>
          <div class="wx-color-picker-popup-5">
            <span class="wx-saved-asset-card-19">Setting</span>
            <span :style="{ color: settingBadge.color, background: settingBadge.bg }" class="wx-saved-asset-card-20">{{ settingBadge.label }}</span>
          </div>
        </div>
        <button v-if="committed" type="button" @click="onEdit" :style="{ marginTop: assignEnabled ? '12px' : 0 }" class="wx-saved-asset-card-21"
          @mouseenter="(e) => { e.currentTarget.style.borderColor = '#0e0e10'; e.currentTarget.style.background = '#f7f7f8'; }"
          @mouseleave="(e) => { e.currentTarget.style.borderColor = '#d4d4d8'; e.currentTarget.style.background = '#fff'; }">
          <IconEdit :size="15" :style="{ strokeWidth: 2.2 }" /> Edit Product
        </button>
        <button v-else-if="disabledReason" type="button" disabled :title="disabledReason" :style="{ marginTop: assignEnabled ? '12px' : 0 }" class="wx-saved-asset-card-22">{{ disabledReason }}</button>
        <button v-else type="button" @click="onAdd" :style="{ marginTop: assignEnabled ? '12px' : 0 }" class="wx-saved-asset-card-23"
          @mouseenter="(e) => e.currentTarget.style.background = accent"
          @mouseleave="(e) => e.currentTarget.style.background = '#0e0e10'">
          <IconPlus :size="15" :style="{ strokeWidth: 2.6 }" /> Add to Store
        </button>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of SavedAssetCard (workspace asset 15) — unified saved-asset
// card, identical dimensions for designs and carts.
import { assignAllRosterIds, assignRosterLabel } from "./assign-helpers.js";
import { IconLayers, IconCheck, IconUsers, IconEdit, IconPlus } from "../icons.js";
import CatalogPhoto from "./CatalogPhoto.vue";
import StackedThumbs from "./StackedThumbs.vue";
import RosterAssignField from "./RosterAssignField.vue";

export default {
  name: "WxSavedAssetCard",
  components: { IconLayers, IconCheck, IconUsers, IconEdit, IconPlus, CatalogPhoto, StackedThumbs, RosterAssignField },
  props: {
    kind: {}, title: {}, subtitle: {}, photo: {}, letter: {}, badge: {}, disabledReason: {}, items: {},
    committed: Boolean, onAdd: Function, onRemove: Function, onEdit: Function, accent: {},
    assignEnabled: Boolean, assignVariant: {}, assigned: {}, onAssign: Function, committedSetting: {},
  },
  data() {
    return { hover: false };
  },
  computed: {
    isLeagueWide() {
      const ids = this.assigned || [];
      return ids.length === 0 || ids.length >= assignAllRosterIds().length;
    },
    assignedNames() {
      return (this.assigned || []).map((id) => (assignRosterLabel(id) || {}).name).filter(Boolean);
    },
    settingBadge() {
      return this.committedSetting === "team-supplied"
        ? { label: "Team Supplied", color: "#1f7a44", bg: "#e7f5ed" }
        : { label: "Team Required", color: "#b81d14", bg: "#fdecea" };
    },
  },
};
</script>
