<template>
  <div class="wx-account-profile-1">
    <div class="wx-account-profile-2">
      <!-- Page header -->
      <div class="wx-account-profile-3">
        <div>
          <h1 class="wx-account-profile-4">My Account</h1>
          <p class="wx-account-profile-5">
            Your profile is synced from the Product Customizer account you signed in with. Review your details below.
          </p>
        </div>
        <button @click="onEditProfile" class="wx-account-profile-6"
          @mouseenter="$event.currentTarget.style.borderColor = '#0e0e10';"
          @mouseleave="$event.currentTarget.style.borderColor = '#d4d4d8';">
          <IconEdit :size="16" /> Edit Profile <IconExternal :size="15" :style="{ color: '#9a9aa1' }" />
        </button>
      </div>

      <!-- Identity strip -->
      <div class="wx-account-profile-7">
        <div class="wx-account-profile-8">{{ (profile.firstName[0] || "") + (profile.lastName[0] || "") }}</div>
        <div class="wx-store-select-row-3">
          <div class="wx-account-profile-9">{{ profile.firstName }} {{ profile.lastName }}</div>
          <div class="wx-account-profile-10">
            <IconMail :size="15" /> {{ profile.email }}
          </div>
        </div>
      </div>

      <div class="wx-league-settings-12">
        <!-- ─── Card A — Personal Info & Security (read-only) ─── -->
        <SettingsCard :style="{ padding: '32px 36px' }">
          <div class="wx-add-product-modal-2">
            <h2 class="wx-add-manager-modal-2">Personal Info</h2>
            <span class="wx-account-profile-11">
              <IconLock :size="13" /> Read-only
            </span>
          </div>
          <p class="wx-league-settings-7">Pulled directly from your primary brand, <strong class="wx-account-profile-12">{{ primaryBrand.name }}</strong>. To edit these details, update them in your {{ primaryBrand.name }} Customizer account or change your primary brand below.</p>

          <div class="wx-account-profile-13">
            <ProfileReadField label="First Name" :value="profile.firstName" required />
            <ProfileReadField label="Last Name" :value="profile.lastName" required />
            <ProfileReadField label="Email Address" :value="profile.email" required />
            <ProfileReadField label="Phone Number" required>
              <div class="wx-account-profile-14">
                <div class="wx-account-profile-15">
                  <span class="wx-account-profile-16">{{ profile.countryFlag }}</span>
                  <span class="wx-account-profile-17">{{ profile.countryCode }}</span>
                  <IconChevron :size="16" :style="{ color: '#a1a1aa' }" />
                </div>
                <div class="wx-account-profile-18">{{ profile.phone }}</div>
              </div>
            </ProfileReadField>
            <ProfileReadField label="Country" :value="profile.country" required dropdown />
            <ProfileReadField label="State" :value="profile.state" required dropdown />
            <ProfileReadField label="City" :value="profile.city" required dropdown />
            <ProfileReadField label="Zip Code" :value="profile.zip" required mono />
          </div>

          <!-- Security context notice -->
          <div class="wx-account-profile-19">
            <span class="wx-account-profile-20">
              <IconLock :size="16" />
            </span>
            <div class="wx-account-profile-21">
              To update your password or change your personal data, please update your account settings directly in the{{ " " }}
              <button @click="onEditProfile" class="wx-account-profile-22">Product Customizer platform</button>.
            </div>
          </div>
        </SettingsCard>

        <!-- ─── Card B — Brand Access & Authentication (editable) ─── -->
        <SettingsCard :style="{ padding: '32px 36px' }">
          <h2 class="wx-add-manager-modal-2">Brand Access &amp; Authentication</h2>
          <p class="wx-account-profile-23">The corporate entity you're attached to and the brands you're authorized to sell.</p>

          <!-- Dealership callout -->
          <div class="wx-account-profile-24">
            <span class="wx-account-profile-25">
              <IconShield :size="22" />
            </span>
            <div class="wx-manage-store-workspace-4">
              <div class="wx-account-profile-26">Dealership</div>
              <div class="wx-account-profile-27">{{ profile.dealership }}</div>
            </div>
            <span class="wx-account-profile-28">
              <IconCircleCheck :size="15" /> Verified
            </span>
          </div>

          <!-- Brand list -->
          <div class="wx-account-profile-29">Authorized Brands</div>
          <div class="wx-my-logos-modal-14">
            <div v-for="b in brandsState" :key="b.id" :style="{ border: `1px solid ${primaryId === b.id ? '#f0c64a' : '#ececf0'}`, borderRadius: '12px', background: primaryId === b.id ? '#fffdf5' : '#fff' }" class="wx-account-profile-30">
              <!-- Primary-brand star -->
              <div class="wx-account-profile-31"
                @mouseenter="hoverStar = b.id" @mouseleave="hoverStar = null">
                <button
                  @click="b.connected && (primaryId = b.id)"
                  :aria-label="primaryId === b.id ? 'Primary brand' : 'Set as primary brand'"
                  :style="{ cursor: b.connected ? 'pointer' : 'not-allowed', opacity: b.connected ? 1 : 0.4 }" class="wx-account-profile-32">
                  <svg width="22" height="22" viewBox="0 0 24 24"
                    :fill="primaryId === b.id ? '#f5b301' : 'none'"
                    :stroke="primaryId === b.id ? '#f5b301' : '#a1a1aa'" stroke-width="1.8" stroke-linejoin="round">
                    <path d="M12 2.5l2.9 6.1 6.6.6-5 4.4 1.5 6.5L12 17.2 5.5 20.6l1.5-6.5-5-4.4 6.6-.6L12 2.5z" />
                  </svg>
                </button>
                <div v-if="hoverStar === b.id" class="wx-account-profile-33">
                  {{ !b.connected
                    ? "Connect this brand to set it as your primary."
                    : primaryId === b.id
                      ? "Your primary brand. Your profile details are pulled from here."
                      : "Make this your primary brand — the account your profile details are pulled from." }}
                  <span class="wx-account-profile-34" />
                </div>
              </div>

              <span class="wx-account-profile-35">{{ b.name[0] }}</span>
              <div class="wx-manage-store-workspace-4">
                <div class="wx-account-profile-36">
                  {{ b.name }}
                  <span v-if="primaryId === b.id" class="wx-account-profile-37">Primary</span>
                </div>
                <div class="wx-general-info-17">{{ b.desc }}{{ b.connected && b.sso ? " · Single sign-on" : "" }}</div>
              </div>
              <span v-if="b.connected" class="wx-account-profile-38">
                <IconCheck :size="16" /> Connected
              </span>
              <button v-else @click="openLogin(b)" class="wx-account-profile-39"
                @mouseenter="$event.currentTarget.style.background = '#0e0e10'; $event.currentTarget.style.color = '#fff';"
                @mouseleave="$event.currentTarget.style.background = '#fff'; $event.currentTarget.style.color = '#0e0e10';">
                <IconLock :size="15" /> Log In to Brand
              </button>
            </div>
          </div>
        </SettingsCard>

        <!-- ─── Card C — Archived Stores (restore) ─── -->
        <SettingsCard :style="{ padding: '32px 36px' }">
          <div class="wx-account-profile-40">
            <div class="wx-store-select-row-3">
              <h2 class="wx-add-manager-modal-2">Archived Stores</h2>
              <p class="wx-account-profile-41">
                Permanently shut-down stores, kept as read-only records. Order history and reports are retained. Restore a store to move it back into your active stores list.
              </p>
            </div>
            <span v-if="archivedStores.length > 0" class="wx-account-profile-42">
              {{ archivedStores.length }} archived
            </span>
          </div>

          <div class="wx-account-profile-43">
            <span class="wx-account-profile-44">
              <IconLock :size="15" />
            </span>
            <div class="wx-account-profile-45">
              Archiving can’t be self-reversed. Restoring an archived store is a <strong class="wx-account-profile-12">managing rep</strong> action.
            </div>
          </div>

          <div v-if="archivedStores.length === 0" class="wx-account-profile-46">
            <div class="wx-account-profile-47">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="4" rx="1" /><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8" /><path d="M10 12h4" />
              </svg>
            </div>
            <div class="wx-account-profile-48">No archived stores</div>
            <div class="wx-account-profile-49">Stores you archive from the Stores tab will appear here.</div>
          </div>
          <div v-else class="wx-account-profile-50">
            <StoreCard v-for="s in archivedStores"
              :key="s.id"
              :store="s"
              archived
              :on-manage="() => onManageStore && onManageStore(s.id)"
              :on-view="() => onManageStore && onManageStore(s.id)"
              :on-unarchive="() => onUnarchive && onUnarchive(s.id)"
              :on-create-template="onCreateTemplate" />
          </div>
        </SettingsCard>
      </div>
    </div>

    <!-- Brand sign-in modal -->
    <Modal :open="!!loginBrand" :on-close="closeLogin" :width="440">
      <form v-if="loginBrand" @submit.prevent="submitLogin" class="wx-account-profile-51">
        <button type="button" @click="closeLogin" class="wx-account-profile-52" title="Close">
          <IconX :size="18" />
        </button>

        <!-- Brand logo + name -->
        <div class="wx-account-profile-53">
          <span class="wx-account-profile-54">{{ loginBrand.name[0] }}</span>
          <div>
            <div class="wx-account-profile-55">Sign in to {{ loginBrand.name }}</div>
            <div class="wx-account-profile-56">
              Enter your {{ loginBrand.name }} credentials to authorize selling across this brand.
            </div>
          </div>
        </div>

        <div class="wx-access-apply-form-10">
          <div class="wx-step-stores-11">
            <label class="wx-account-profile-57">Email</label>
            <input
              ref="emailInput"
              type="email" :value="creds.email" :disabled="signingIn"
              @input="creds = { ...creds, email: $event.target.value }"
              :placeholder="`you@${loginBrand.id}.com`"
              class="wx-account-profile-58"
              @focus="$event.target.style.borderColor = '#0e0e10'"
              @blur="$event.target.style.borderColor = '#d4d4d8'" />
          </div>
          <div class="wx-step-stores-11">
            <label class="wx-account-profile-57">Password</label>
            <input
              type="password" :value="creds.password" :disabled="signingIn"
              @input="creds = { ...creds, password: $event.target.value }"
              placeholder="••••••••"
              class="wx-account-profile-58"
              @focus="$event.target.style.borderColor = '#0e0e10'"
              @blur="$event.target.style.borderColor = '#d4d4d8'" />
          </div>
        </div>

        <button type="submit" :disabled="!creds.email || !creds.password || signingIn" :style="{ background: (!creds.email || !creds.password || signingIn) ? '#e5e5e9' : '#0e0e10', color: (!creds.email || !creds.password || signingIn) ? '#9a9aa1' : '#fff', cursor: (!creds.email || !creds.password || signingIn) ? 'default' : 'pointer' }" class="wx-account-profile-59">
          <template v-if="signingIn">Authenticating…</template>
          <template v-else><IconLock :size="16" /> Sign In</template>
        </button>
        <div class="wx-account-profile-60">
          <IconLock :size="12" /> Secured by {{ loginBrand.name }} SSO
        </div>
      </form>
    </Modal>
  </div>
</template>

<script>
// Vue conversion of AccountProfile (workspace asset 28) — My Account ·
// Unified Profile. Personal Info & Security are read-only; the only editable
// surface is Brand Access (manual brand authentication).
import Modal from "../../components/workspace/Modal.vue";
import { IconEdit, IconExternal, IconMail, IconLock, IconChevron, IconShield, IconCircleCheck, IconCheck, IconX, CUSTOMIZER_BRANDS } from "../../components/workspace/icons.js";
import SettingsCard from "../../components/workspace/leagues/SettingsCard.vue";
import StoreCard from "../../components/workspace/stores/StoreCard.vue";
import ProfileReadField from "../../components/workspace/settings/ProfileReadField.vue";

export const ACCOUNT_PROFILE = {
  firstName: "Hingle",
  lastName: "McCringleberry",
  email: "hinglemycringle@prolook.com",
  countryCode: "+1",
  countryFlag: "🇺🇸",
  phone: "801 123 4567",
  country: "United States",
  state: "Utah",
  city: "Salt Lake City",
  zip: "84117",
  dealership: "Team Gear Athletics ABC",
  dealershipId: "TGA-40912",
};

// MVP showcase: ProLook only. Re-add entries to demo multi-brand connections:
// { id: "clout", name: "Clout", desc: "Performance & sublimation line", connected: true, sso: false },
// { id: "vantage", name: "Vantage Athletics", desc: "Sideline & spirit wear", connected: false, sso: false },
export const ACCOUNT_BRANDS = [
  { id: "prolook", name: "Prolook", desc: "Primary customizer & catalog", connected: true, sso: true },
];

export default {
  name: "WxAccountProfile",
  components: { Modal, IconEdit, IconExternal, IconMail, IconLock, IconChevron, IconShield, IconCircleCheck, IconCheck, IconX, SettingsCard, StoreCard, ProfileReadField },
  props: { profile: { default: () => ACCOUNT_PROFILE }, brands: { default: () => ACCOUNT_BRANDS }, onEditProfile: {}, onToast: {}, archivedStores: { default: () => [] }, onManageStore: {}, onUnarchive: {}, onCreateTemplate: {} },
  data() {
    return {
      brandsState: this.brands,
      primaryId: "prolook", // brand profile info is pulled from
      hoverStar: null,
      loginBrand: null, // brand pending sign-in
      creds: { email: "", password: "" },
      signingIn: false,
    };
  },
  computed: {
    primaryBrand() { return this.brandsState.find((b) => b.id === this.primaryId) || CUSTOMIZER_BRANDS[this.primaryId] || { name: "Product Customizer" }; },
  },
  watch: {
    // React autoFocus on the email input when the sign-in modal opens.
    loginBrand(v) {
      if (v) this.$nextTick(() => { if (this.$refs.emailInput) this.$refs.emailInput.focus(); });
    },
  },
  methods: {
    openLogin(b) { this.creds = { email: "", password: "" }; this.loginBrand = b; },
    closeLogin() { if (!this.signingIn) this.loginBrand = null; },
    submitLogin() {
      if (!this.loginBrand || !this.creds.email || !this.creds.password) return;
      this.signingIn = true;
      setTimeout(() => {
        const b = this.loginBrand;
        this.brandsState = this.brandsState.map((x) => x.id === b.id ? { ...x, connected: true, justAuthed: true } : x);
        this.signingIn = false;
        this.loginBrand = null;
        this.onToast && this.onToast(`${b.name} authenticated — you can now sell across this brand`);
      }, 850);
    },
  },
};
</script>
