<template>
  <template v-if="player">
    <div @click="onClose" class="wx-team-gear-drawer-1" />
    <div class="wx-team-gear-drawer-2">
      <!-- header — title + player info -->
      <div class="wx-team-gear-drawer-3">
        <div class="wx-select-team-color-modal-4">
          <div class="wx-step-stores-11">
            <span class="wx-team-gear-drawer-4">Team Gear</span>
            <div class="wx-color-picker-popup-5">
              <span class="wx-team-gear-drawer-5">{{ player.first }} {{ player.last }}</span>
              <IconShirt :size="16" :style="{ color: '#71717a' }" />
              <span class="wx-team-gear-drawer-5">#{{ player.number || "—" }}</span>
            </div>
          </div>
          <button @click="onClose" aria-label="Close" class="wx-team-gear-drawer-6">
            <IconX :size="20" :style="{ strokeWidth: 2 }" />
          </button>
        </div>
        <div class="wx-team-gear-drawer-7" />
      </div>
      <!-- product list -->
      <div class="wx-team-gear-drawer-8">
        <div class="wx-team-gear-drawer-9">
          TEAM GEAR · {{ gear.orderedCount }}/{{ gear.total }} ORDERED
        </div>
        <div class="wx-tpl-product-card-1">
          <div v-for="(it, i) in gear.items" :key="it.id" :style="{ marginTop: i === 0 ? '0' : '-1px', background: it.ordered ? '#fff' : '#fbfbfc' }" class="wx-team-gear-drawer-10">
            <div :style="{ alignItems: it.ordered ? 'flex-start' : 'center' }" class="wx-team-gear-drawer-11">
              <div class="wx-team-gear-drawer-12">
                <div class="wx-team-gear-drawer-13">
                  <IconShirt :size="20" :style="{ strokeWidth: 1.6 }" />
                </div>
                <span v-if="it.ordered" class="wx-team-gear-drawer-14">{{ it.size }}</span>
                <IconX v-else :size="16" :style="{ color: '#b91c1c', strokeWidth: 2.4 }" />
              </div>
              <div class="wx-team-gear-drawer-15">
                <div class="wx-color-swatches-1">
                  <span :style="{ color: it.ordered ? '#09090b' : '#71717a' }" class="wx-team-gear-drawer-16">{{ it.title }}</span>
                  <span :style="{ color: settingBadge(it.setting).color, background: settingBadge(it.setting).bg }" class="wx-team-gear-drawer-17">{{ settingBadge(it.setting).label }}</span>
                  <span v-if="it.ordered" class="wx-team-gear-drawer-18">
                    <span class="wx-team-gear-drawer-19">Size: {{ it.size }}</span>
                    <span class="wx-team-gear-drawer-19">Qty: {{ it.qty }}</span>
                  </span>
                </div>
                <div v-if="it.ordered" class="wx-step-stores-11">
                  <div class="wx-team-database-modal-22">
                    <span class="wx-team-gear-drawer-lbl">Order Number</span>
                    <span class="wx-team-gear-drawer-20">{{ it.orderNumber }}</span>
                  </div>
                  <div class="wx-team-database-modal-22">
                    <span class="wx-team-gear-drawer-lbl">Order Date</span>
                    <span class="wx-team-gear-drawer-21">{{ it.orderDate }}</span>
                  </div>
                  <div class="wx-team-database-modal-22">
                    <span class="wx-team-gear-drawer-lbl">Order Status</span>
                    <span :style="{ borderRadius: '999px', background: statusStyle(it).bg, color: statusStyle(it).fg, border: `1px solid ${statusStyle(it).border}` }" class="wx-team-gear-drawer-22">{{ statusStyle(it).label }}</span>
                  </div>
                </div>
                <span v-else class="wx-team-gear-drawer-23">Not ordered</span>
              </div>
            </div>
            <span v-if="it.ordered" class="wx-team-gear-drawer-24">
              {{ it.setting === "team-supplied" ? "$0.00" : `$${it.price.toFixed(2)}` }}
            </span>
          </div>
        </div>
      </div>
      <!-- footer — only when the player still has un-ordered gear -->
      <div v-if="incomplete" class="wx-team-gear-drawer-25">
        <button @click="onSendReminder && onSendReminder(player)" class="wx-team-gear-drawer-26"
          @mouseenter="$event.currentTarget.style.background = '#000'"
          @mouseleave="$event.currentTarget.style.background = '#0e0e10'">
          Send Reminder
        </button>
      </div>
    </div>
  </template>
</template>

<script>
// Vue conversion of TeamGearDrawer (workspace asset 19) — right-side Team
// Gear drawer (figma "Team Gear Modal" reference). The original's `lbl` style
// const is dead (the wx-team-gear-drawer-lbl class carries it) — not carried.
import { IconShirt, IconX } from "../icons.js";
import { playerTeamGear } from "./team-gear.js";
import { STATUS_STYLES } from "../orders/status-styles.js";

export default {
  name: "WxTeamGearDrawer",
  components: { IconShirt, IconX },
  props: { player: {}, store: {}, onClose: Function, onSendReminder: Function },
  computed: {
    gear() { return playerTeamGear(this.player, this.store); },
    incomplete() { return this.gear.orderedCount < this.gear.total; },
  },
  methods: {
    settingBadge(s) {
      return s === "team-supplied"
        ? { label: "Team Supplied", color: "#2944a8", bg: "#eef1fb" }
        : { label: "Team Required", color: "#b81d14", bg: "#fdecea" };
    },
    statusStyle(it) { return STATUS_STYLES[it.status] || STATUS_STYLES["delivered"]; },
  },
};
</script>
