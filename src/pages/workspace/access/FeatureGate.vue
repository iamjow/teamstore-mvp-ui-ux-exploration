<template>
  <div :style="{ position: embedded ? 'relative' : 'fixed', inset: embedded ? 'auto' : 0, flex: embedded ? 1 : 'none', minWidth: 0, minHeight: embedded ? 'calc(100vh - 114px)' : 'auto', background: INK, flexDirection: 'column' }" class="wx-feature-gate-1">
    <!-- ── Full-bleed hero photo ───────────────────────────────── -->
    <img src="assets/hero-baseball.jpg" alt="" aria-hidden="true" class="wx-feature-gate-2">

    <!-- dark cinematic wash: deep on the left for text legibility, revealing the team on the right -->
    <div aria-hidden="true" class="wx-feature-gate-3" />
    <!-- bottom + top vignette to anchor pillars and header -->
    <div aria-hidden="true" class="wx-feature-gate-4" />
    <!-- warm red edge bloom, BRUTL-style, kept subtle -->
    <div aria-hidden="true" class="wx-feature-gate-5" />

    <!-- ── Olympiq-style crosshair frame ───────────────────────── -->
    <Crosshairs :color="RED" />

    <!-- ── Micro-header (standalone only — hidden when embedded under the prolook.com header) ── -->
    <header v-if="!embedded" class="wx-feature-gate-6">
      <div class="wx-feature-gate-7">
        <img src="assets/prolook-mark.png" alt="PROLOOK" class="wx-feature-gate-8">
        <span class="wx-feature-gate-9" />
        <span class="wx-feature-gate-10">Team Stores</span>
      </div>
      <button @click="onBack" title="Return to prolook.com" class="wx-feature-gate-11"
        @mouseenter="(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderBottomColor = 'rgba(255,255,255,.5)'; }"
        @mouseleave="(e) => { e.currentTarget.style.color = 'rgba(255,255,255,.82)'; e.currentTarget.style.borderBottomColor = 'transparent'; }">
        <span class="wx-feature-gate-12">&larr;</span> Back to PROLOOK
      </button>
    </header>

    <!-- ── Hero content (left-anchored) ────────────────────────── -->
    <div class="wx-feature-gate-13">
      <div class="wx-feature-gate-14">
        <span :style="{ background: RED }" class="wx-feature-gate-15" />
        Team Apparel Logistics
      </div>

      <h1 class="wx-feature-gate-16">
        Take Control of Your Team's <span :style="{ color: RED }">Apparel Logistics</span>
      </h1>

      <p class="wx-feature-gate-17">
        Launch custom online shops for leagues, schools, and clubs. Handle roster tracking,
        required player gear runs, and custom profit margins in one centralized spot.
      </p>

      <!-- compliance line -->
      <div class="wx-feature-gate-18">
        <IconLock :size="16" :style="{ color: RED, flexShrink: 0 }" />
        <span class="wx-feature-gate-19">
          <strong class="wx-feature-gate-20">Verification required.</strong>
          Business entity, EIN, and banking details are reviewed by a PROLOOK
          admin &mdash; typical turnaround <strong class="wx-feature-gate-20">24&ndash;48 hours</strong>.
        </span>
      </div>

      <!-- CTA -->
      <div class="wx-feature-gate-21">
        <button @click="onApply" :style="{ background: RED }" class="wx-feature-gate-22"
          @mouseenter="(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = INK; e.currentTarget.style.transform = 'translateY(-2px)'; }"
          @mouseleave="(e) => { e.currentTarget.style.background = RED; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'none'; }">
          <IconLock :size="17" />
          Apply for Access
          <IconArrowRight :size="17" />
        </button>
        <button @click="onBypass" class="wx-feature-gate-23"
          @mouseenter="(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderBottomColor = 'rgba(255,255,255,.6)'; }"
          @mouseleave="(e) => { e.currentTarget.style.color = 'rgba(255,255,255,.7)'; e.currentTarget.style.borderBottomColor = 'transparent'; }">
          Already verified? Enter <span class="wx-feature-gate-24">&rarr;</span>
        </button>
      </div>
    </div>

    <!-- ── Pillar grid (bottom third) ──────────────────────────── -->
    <div class="wx-feature-gate-25">
      <div v-for="(p, i) in pillars" :key="p.title" :style="{ borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,.14)' }" class="wx-feature-gate-26">
        <span :style="{ color: RED }" class="wx-feature-gate-27"><component :is="p.icon" :size="22" /></span>
        <div>
          <div class="wx-feature-gate-28">{{ p.title }}</div>
          <div class="wx-feature-gate-29">{{ p.body }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// Vue conversion of FeatureGate (workspace asset 8) — full-viewport cinematic
// splash / feature-gate for Team Stores. Renders OUTSIDE the app shell (no
// sidebar, no global header) — a standalone introductory portal that sells the
// feature and captures verification intent.
import { IconClipboard, IconDollar, IconLayers, IconLock, IconArrowRight } from "../../../components/workspace/icons.js";
import Crosshairs from "./Crosshairs.vue";

export default {
  name: "WxFeatureGate",
  components: { Crosshairs, IconLock, IconArrowRight },
  props: { onApply: Function, onBypass: Function, onBack: Function, embedded: { type: Boolean, default: false } },
  data() {
    return {
      RED: "#e1251b",
      INK: "#0e0e10",
      pillars: [
        {
          icon: IconClipboard,
          title: "Automated Roster Tracking",
          body: "Monitor exactly which players have ordered required uniforms — and who is still incomplete.",
        },
        {
          icon: IconDollar,
          title: "Flexible Profit Margins",
          body: "Easily adjust dealer, coach, and organization payouts inside the configuration tool.",
        },
        {
          icon: IconLayers,
          title: "Batched Window Ordering",
          body: "Open and close ordering campaigns on a timeline aligned with production schedules.",
        },
      ],
    };
  },
};
</script>
