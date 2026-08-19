<template>
  <div class="wx-access-pending-1">
    <div class="wx-access-pending-2">
      <!-- spinner + clock -->
      <div class="wx-access-pending-3">
        <div class="wx-access-pending-4" />
        <div :style="{ borderRadius: '50%', border: '2px solid transparent', borderTopColor: RED, borderRightColor: RED }" class="wx-access-pending-5" />
        <div :style="{ color: RED }" class="wx-access-pending-6">
          <IconClock :size="26" />
        </div>
      </div>

      <div class="wx-access-pending-7">Application Received</div>

      <h1 class="wx-access-pending-8">Your Access Is<br>Under Review</h1>

      <p class="wx-access-pending-9">
        A PROLOOK admin is manually verifying your business entity, EIN, and banking
        details. This typically takes <strong class="wx-feature-gate-20">24&ndash;48 hours</strong>.
        We&apos;ll email <strong class="wx-feature-gate-20">{{ email || "jane@prolook.com" }}</strong> the moment a decision is made.
      </p>

      <div class="wx-access-pending-10">
        <button @click="onBack" class="wx-access-pending-11"
          @mouseenter="(e) => { e.currentTarget.style.background = 'rgba(255,255,255,.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.4)'; }"
          @mouseleave="(e) => { e.currentTarget.style.background = 'rgba(255,255,255,.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.22)'; }">
          Back to PROLOOK
        </button>
        <button @click="onApprove" :style="{ background: RED }" class="wx-access-pending-12"
          @mouseenter="(e) => { e.currentTarget.style.background = '#c41d14'; e.currentTarget.style.transform = 'translateY(-1px)'; }"
          @mouseleave="(e) => { e.currentTarget.style.background = RED; e.currentTarget.style.transform = 'none'; }">
          Simulate admin approval
          <IconCheck :size="16" :style="{ strokeWidth: 3 }" />
        </button>
      </div>

      <div class="wx-access-pending-13">Prototype &mdash; approval simulated for demo</div>
    </div>
    <component :is="'style'">@keyframes accSpin { to { transform: rotate(360deg) } }</component>
  </div>
</template>

<script>
// Vue conversion of AccessPending (workspace asset 8) — manual-review waiting
// state (no-access flow), shown for the 24–48 hr admin review window after an
// application is submitted.
import { IconClock, IconCheck } from "../../../components/workspace/icons.js";

export default {
  name: "WxAccessPending",
  components: { IconClock, IconCheck },
  props: { onApprove: Function, onBack: Function, email: {} },
  data() {
    return { RED: "#e1251b" };
  },
};
</script>
