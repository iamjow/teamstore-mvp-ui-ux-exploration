<template>
  <div v-if="S.toastMsg" class="sfx-toast-1">
    <IconCircleCheck :size="18" :style="{ color: '#54e08a' }" /> {{ S.toastMsg }}
  </div>
</template>

<script>
// Vue conversion of SFToast (storefront asset 6).
import { IconCircleCheck } from "./sf-icons.js";

export default {
  name: "SFToast",
  components: { IconCircleCheck },
  inject: { S: "sfStore" },
};
</script>
