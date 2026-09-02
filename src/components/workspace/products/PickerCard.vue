<template>
  <div :title="lockNote || undefined" :style="{ background: disabled ? '#fafafb' : '#fff', opacity: disabled ? 0.55 : 1, cursor: disabled ? 'default' : 'pointer' }" class="wx-picker-card-1"
    @mouseenter="if (!disabled) $event.currentTarget.style.borderColor = '#0e0e10';"
    @mouseleave="if (!disabled) $event.currentTarget.style.borderColor = '#ececf0';"
    @click="if (!disabled) onAdd && onAdd();">
    <ProductMiniThumb :product="product" :store="store" />
    <div class="wx-manage-store-workspace-4">
      <div class="wx-picker-card-2">{{ product.title || "Untitled Product" }}</div>
      <div class="wx-picker-card-3">
        <SettingPill :team-setting="product.teamSetting" small />
      </div>
    </div>
    <span v-if="lockNote" class="wx-picker-card-4"><IconLock :size="16" /></span>
    <button v-else
      @click.stop="if (!disabled) onAdd && onAdd();"
      :disabled="disabled"
      :title="selected ? 'Already in bundle' : 'Add'"
      :style="{ color: selected ? '#1f9d55' : '#0e0e10', cursor: disabled ? 'default' : 'pointer' }" class="wx-picker-card-5">
      <IconCheck v-if="selected" :size="18" :style="{ strokeWidth: 2.5 }" />
      <IconPlus v-else :size="18" :style="{ strokeWidth: 2.2 }" />
    </button>
  </div>
</template>

<script>
// Vue conversion of PickerCard (workspace asset 21) — picker tile used in the
// inline grid AND modal list rows.
import { IconLock, IconCheck, IconPlus } from "../icons.js";
import ProductMiniThumb from "./ProductMiniThumb.vue";
import SettingPill from "./SettingPill.vue";

export default {
  name: "WxPickerCard",
  components: { IconLock, IconCheck, IconPlus, ProductMiniThumb, SettingPill },
  props: { product: {}, store: {}, selected: {}, disabled: {}, onAdd: {}, lockNote: {} },
};
</script>
