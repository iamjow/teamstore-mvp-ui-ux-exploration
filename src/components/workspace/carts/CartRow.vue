<template>
  <div class="wx-cart-row-1"
    @mouseenter="$event.currentTarget.style.background = '#fafafb'"
    @mouseleave="$event.currentTarget.style.background = 'transparent'">
    <div>
      <div class="wx-store-select-row-4">{{ cart.date }}</div>
      <div class="wx-roster-group-modal-14">{{ cart.time }}</div>
    </div>
    <div class="wx-overview-dashboard-29">
      <div class="wx-cart-row-2">{{ cart.name }}</div>
      <button class="wx-cart-row-3">
        <IconEdit :size="12" /> EDIT
      </button>
    </div>
    <div class="wx-cart-row-4">
      {{ cart.qty || "—" }}
    </div>
    <div class="wx-cart-row-5">
      ${{ cart.total.toFixed(2) }}
    </div>
    <div class="wx-cart-row-6">
      <div class="wx-cart-row-7">
        <button @click="onFavorite(!cart.favorite)" title="Favorite" :style="{ color: cart.favorite ? '#f5b400' : '#9a9aa1' }" class="wx-cart-row-8">
          <svg width="18" height="18" viewBox="0 0 24 24" :fill="cart.favorite ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2" />
          </svg>
          <span class="wx-cart-row-9">Favorite</span>
        </button>
        <div class="wx-cart-row-10">
          <span v-for="s in cart.statuses" :key="s" :style="{
            ...STATUS_STYLE[s],
            padding: '4px 12px', borderRadius: '4px', fontSize: '11px', fontWeight: 700,
            textTransform: 'capitalize'
          }">{{ s }}</span>
        </div>
      </div>
      <button @click="onLoad" class="wx-cart-row-11"
        @mouseenter="$event.currentTarget.style.background = '#f1f1f3'"
        @mouseleave="$event.currentTarget.style.background = '#fafafb'">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg>
        LOAD CART
      </button>
      <button @click="onAddToStore" class="wx-cart-row-11"
        @mouseenter="$event.currentTarget.style.background = '#0e0e10'; $event.currentTarget.style.color = '#fff'; $event.currentTarget.style.borderColor = '#0e0e10';"
        @mouseleave="$event.currentTarget.style.background = '#fafafb'; $event.currentTarget.style.color = '#0e0e10'; $event.currentTarget.style.borderColor = '#ececf0';">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7" /><path d="M9 7h8v8" /></svg>
        ADD TO TEAM STORE
      </button>
      <button @click="onDelete" class="wx-cart-row-11"
        @mouseenter="$event.currentTarget.style.background = '#fff3f2'; $event.currentTarget.style.color = '#b81d14'; $event.currentTarget.style.borderColor = '#f5d0cd';"
        @mouseleave="$event.currentTarget.style.background = '#fafafb'; $event.currentTarget.style.color = '#0e0e10'; $event.currentTarget.style.borderColor = '#ececf0';">
        <IconTrash :size="13" />
        DELETE
      </button>
    </div>
  </div>
</template>

<script>
// Vue conversion of CartRow (workspace asset 24).
import { IconEdit, IconTrash } from "../icons.js";

const STATUS_STYLE = {
  rework: { background: "#e1251b", color: "#fff" },
  active: { background: "#cfe8fb", color: "#1c5d99" },
};

export default {
  name: "WxCartRow",
  components: { IconEdit, IconTrash },
  props: { cart: {}, onFavorite: Function, onLoad: Function, onAddToStore: Function, onDelete: Function },
  data() {
    return { STATUS_STYLE };
  },
};
</script>
