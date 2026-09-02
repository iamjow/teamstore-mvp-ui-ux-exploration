<template>
  <div class="sfx-secure-1">
    <IconLock :size="14" /> Secure 256-bit encrypted checkout
  </div>
</template>

<script>
// Vue conversion of SFSecure (storefront asset 13).
import { IconLock } from "./sf-icons.js";

export default {
  name: "SFSecure",
  components: { IconLock },
};
</script>
