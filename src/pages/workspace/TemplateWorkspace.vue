<template>
  <div class="wx-template-workspace-22">
    <!-- Header band -->
    <div class="wx-template-workspace-23">
      <div class="wx-template-workspace-24">
        <div>
          <div class="wx-create-form-4">Store Template · Men's Basketball</div>
          <h1 class="wx-store-template-interstitial-4">Build from a Template</h1>
        </div>
        <span :style="{ border: `1.5px solid ${accent}`, color: accent, borderRadius: '999px' }" class="wx-template-workspace-25">Step 1 · Choose Gear</span>
      </div>
      <div class="wx-template-workspace-26">
        <div class="wx-template-workspace-1">
          <button v-for="l in TPL_LEVELS" :key="l.key" type="button" @click="level = l.key" :style="{ border: level === l.key ? '1px solid #d4d4d8' : '1px solid transparent', borderRadius: '7px', background: level === l.key ? '#fff' : 'transparent', color: level === l.key ? '#0e0e10' : '#6b6b72', boxShadow: level === l.key ? '0 1px 3px rgba(20,20,30,.1)' : 'none' }" class="wx-template-workspace-2">{{ l.label }}</button>
        </div>
      </div>
    </div>

    <!-- Body -->
    <div v-if="layout === 'stacked'" class="wx-template-workspace-27">
      <!-- branding panel (dense) -->
      <div :style="{ padding: '22px 22px' }" class="wx-branding-panel-1">
        <div class="wx-branding-panel-2">
          <span :style="{ background: accent }" class="wx-branding-panel-3" />
          <div class="wx-branding-panel-4">Global Team Branding</div>
        </div>
        <div class="wx-branding-panel-5">Applied live to every product in the collection.</div>
        <div class="wx-section-head-1">
          <div class="wx-branding-panel-6">Team Name</div>
          <input type="text" :value="teamName" @input="teamName = $event.target.value" placeholder="e.g. East Lake Lions"
            class="wx-branding-panel-7"
            @focus="(e) => e.target.style.borderColor = accent" @blur="(e) => e.target.style.borderColor = '#d4d4d8'">
        </div>
        <div class="wx-section-head-1">
          <div class="wx-branding-panel-6">Team Logo</div>
          <LogoDropZone :logo="teamLogo" :on-change="(v) => (teamLogo = v)" />
        </div>
        <div>
          <div class="wx-branding-panel-6">Team Colors</div>
          <ColorSwatches :colors="teamColors" :on-change="(v) => (teamColors = v)" />
        </div>
        <div :style="{ color: (teamName || teamLogo) ? '#1f9d55' : '#9a9aa1' }" class="wx-branding-panel-8">
          <span :style="{ background: (teamName || teamLogo) ? '#e7f5ed' : '#f1f1f3', color: (teamName || teamLogo) ? '#1f9d55' : '#c7c7cd' }" class="wx-branding-panel-9"><IconCheck :size="11" :style="{ strokeWidth: 3.4 }" /></span>
          {{ (teamName || teamLogo) ? `Applied to ${includedIds.length} item${includedIds.length === 1 ? "" : "s"}` : "Add a name or logo to brand your gear" }}
        </div>
      </div>
      <!-- stacked category pills -->
      <div class="wx-template-workspace-28">
        <button v-for="c in TPL_SIDEBAR" :key="c.key" type="button" @click="category = c.key" :style="{ border: `1.5px solid ${category === c.key ? accent : '#e5e5e9'}`, background: category === c.key ? accent : '#fff', color: category === c.key ? '#fff' : '#52525b', borderRadius: '999px' }" class="wx-template-workspace-29">
          {{ c.label }}<span v-if="countInCat(c.key) > 0" :style="{ background: category === c.key ? 'rgba(255,255,255,.25)' : accent }" class="wx-template-workspace-30">{{ countInCat(c.key) }}</span>
        </button>
      </div>
      <!-- canvas -->
      <div class="wx-template-workspace-11">
        <div>
          <h1 class="wx-template-workspace-12">{{ levelObj.label }}</h1>
          <div class="wx-create-group-modal-11">{{ levelObj.blurb }}</div>
        </div>
        <template v-if="category === 'uniforms'">
          <div>
            <div class="wx-template-workspace-13">
              <div class="wx-template-workspace-14">Baseline Uniforms</div>
              <span :style="{ color: accent, background: `${accent}12` }" class="wx-template-workspace-15">REQUIRED</span>
            </div>
            <div :style="{ gridTemplateColumns: `repeat(auto-fill, minmax(260px, 1fr))` }" class="wx-product-grid-1">
              <TplProductCard v-for="id in ['home-uniform', 'away-uniform']" :key="id" :id="id" :included="!!included[id]" :locked="true"
                :on-toggle="() => toggleProduct(id)" :brand="brand" :accent="accent" :compact="false" />
            </div>
          </div>
          <div :style="{ border: `1.5px dashed ${accent}66`, borderRadius: '14px' }" class="wx-template-workspace-3">
            <div class="wx-template-workspace-4">Expand your store catalog?</div>
            <div class="wx-template-workspace-5">Home &amp; Away are ready. Toggle any extras to drop pre-built gear grids onto your store.</div>
            <div class="wx-template-workspace-6">
              <button v-for="ex in TPL_EXTRAS" :key="ex.key" type="button" @click="toggleExtra(ex)" :style="{ border: `1.5px solid ${extras[ex.key] ? accent : '#e5e5e9'}`, background: extras[ex.key] ? `${accent}0a` : '#fff', borderRadius: '10px' }" class="wx-template-workspace-7">
                <span :style="{ borderRadius: '6px', border: extras[ex.key] ? 'none' : '1.5px solid #cfcfd5', background: extras[ex.key] ? accent : '#fff' }" class="wx-template-workspace-8">
                  <IconCheck v-if="extras[ex.key]" :size="13" :style="{ strokeWidth: 3.4, color: '#fff' }" />
                </span>
                <span class="wx-store-select-row-3">
                  <span class="wx-template-workspace-9">{{ ex.label }}</span>
                  <span class="wx-template-workspace-10">{{ ex.desc }}</span>
                </span>
              </button>
            </div>
          </div>
          <div v-for="ex in TPL_EXTRAS.filter((ex) => extras[ex.key])" :key="ex.key">
            <div class="wx-template-workspace-16">{{ ex.label }}</div>
            <div :style="{ gridTemplateColumns: `repeat(auto-fill, minmax(240px, 1fr))` }" class="wx-product-grid-1">
              <TplProductCard v-for="id in ex.ids" :key="id" :id="id" :included="!!included[id]" :locked="false"
                :on-toggle="() => toggleProduct(id)" :brand="brand" :accent="accent" :compact="true" />
            </div>
          </div>
        </template>
        <div v-else :style="{ gridTemplateColumns: `repeat(auto-fill, minmax(260px, 1fr))` }" class="wx-product-grid-1">
          <TplProductCard v-for="id in TPL_CAT_PRODUCTS[category] || []" :key="id" :id="id" :included="!!included[id]" :locked="id === 'home-uniform' || id === 'away-uniform'"
            :on-toggle="() => toggleProduct(id)" :brand="brand" :accent="accent" :compact="false" />
        </div>
      </div>
    </div>
    <div v-else class="wx-template-workspace-31">
      <div class="wx-template-workspace-32">
        <div class="wx-template-workspace-33">Categories</div>
        <div class="wx-step-stores-11">
          <button v-for="c in TPL_SIDEBAR" :key="c.key" type="button" @click="category = c.key" :style="{ border: `1.5px solid ${category === c.key ? accent : 'transparent'}`, background: category === c.key ? '#eef0f2' : '#f7f7f8', borderRadius: '10px' }" class="wx-template-workspace-17"
            @mouseenter="(e) => { if (category !== c.key) e.currentTarget.style.background = '#f1f1f3'; }"
            @mouseleave="(e) => { if (category !== c.key) e.currentTarget.style.background = '#f7f7f8'; }">
            <span :style="{ fontSize: '14px', fontWeight: category === c.key ? 800 : 700, color: category === c.key ? '#0e0e10' : '#3f3f46' }" class="wx-template-workspace-18">{{ c.label }}</span>
            <span class="wx-template-workspace-19">
              <img :src="`assets/products/${c.thumb}.png`" alt="" class="wx-template-workspace-20">
            </span>
            <span v-if="countInCat(c.key) > 0" :style="{ background: accent }" class="wx-template-workspace-21">{{ countInCat(c.key) }}</span>
          </button>
        </div>
      </div>
      <div class="wx-template-workspace-34">
        <!-- canvas -->
        <div class="wx-template-workspace-11">
          <div>
            <h1 class="wx-template-workspace-12">{{ levelObj.label }}</h1>
            <div class="wx-create-group-modal-11">{{ levelObj.blurb }}</div>
          </div>
          <template v-if="category === 'uniforms'">
            <div>
              <div class="wx-template-workspace-13">
                <div class="wx-template-workspace-14">Baseline Uniforms</div>
                <span :style="{ color: accent, background: `${accent}12` }" class="wx-template-workspace-15">REQUIRED</span>
              </div>
              <div :style="{ gridTemplateColumns: `repeat(auto-fill, minmax(260px, 1fr))` }" class="wx-product-grid-1">
                <TplProductCard v-for="id in ['home-uniform', 'away-uniform']" :key="id" :id="id" :included="!!included[id]" :locked="true"
                  :on-toggle="() => toggleProduct(id)" :brand="brand" :accent="accent" :compact="false" />
              </div>
            </div>
            <div :style="{ border: `1.5px dashed ${accent}66`, borderRadius: '14px' }" class="wx-template-workspace-3">
              <div class="wx-template-workspace-4">Expand your store catalog?</div>
              <div class="wx-template-workspace-5">Home &amp; Away are ready. Toggle any extras to drop pre-built gear grids onto your store.</div>
              <div class="wx-template-workspace-6">
                <button v-for="ex in TPL_EXTRAS" :key="ex.key" type="button" @click="toggleExtra(ex)" :style="{ border: `1.5px solid ${extras[ex.key] ? accent : '#e5e5e9'}`, background: extras[ex.key] ? `${accent}0a` : '#fff', borderRadius: '10px' }" class="wx-template-workspace-7">
                  <span :style="{ borderRadius: '6px', border: extras[ex.key] ? 'none' : '1.5px solid #cfcfd5', background: extras[ex.key] ? accent : '#fff' }" class="wx-template-workspace-8">
                    <IconCheck v-if="extras[ex.key]" :size="13" :style="{ strokeWidth: 3.4, color: '#fff' }" />
                  </span>
                  <span class="wx-store-select-row-3">
                    <span class="wx-template-workspace-9">{{ ex.label }}</span>
                    <span class="wx-template-workspace-10">{{ ex.desc }}</span>
                  </span>
                </button>
              </div>
            </div>
            <div v-for="ex in TPL_EXTRAS.filter((ex) => extras[ex.key])" :key="ex.key">
              <div class="wx-template-workspace-16">{{ ex.label }}</div>
              <div :style="{ gridTemplateColumns: `repeat(auto-fill, minmax(240px, 1fr))` }" class="wx-product-grid-1">
                <TplProductCard v-for="id in ex.ids" :key="id" :id="id" :included="!!included[id]" :locked="false"
                  :on-toggle="() => toggleProduct(id)" :brand="brand" :accent="accent" :compact="true" />
              </div>
            </div>
          </template>
          <div v-else :style="{ gridTemplateColumns: `repeat(auto-fill, minmax(260px, 1fr))` }" class="wx-product-grid-1">
            <TplProductCard v-for="id in TPL_CAT_PRODUCTS[category] || []" :key="id" :id="id" :included="!!included[id]" :locked="id === 'home-uniform' || id === 'away-uniform'"
              :on-toggle="() => toggleProduct(id)" :brand="brand" :accent="accent" :compact="false" />
          </div>
        </div>
      </div>
      <div class="wx-template-workspace-35">
        <!-- branding panel (regular) -->
        <div :style="{ padding: '24px 24px' }" class="wx-branding-panel-1">
          <div class="wx-branding-panel-2">
            <span :style="{ background: accent }" class="wx-branding-panel-3" />
            <div class="wx-branding-panel-4">Global Team Branding</div>
          </div>
          <div class="wx-branding-panel-5">Applied live to every product in the collection.</div>
          <div class="wx-section-head-1">
            <div class="wx-branding-panel-6">Team Name</div>
            <input type="text" :value="teamName" @input="teamName = $event.target.value" placeholder="e.g. East Lake Lions"
              class="wx-branding-panel-7"
              @focus="(e) => e.target.style.borderColor = accent" @blur="(e) => e.target.style.borderColor = '#d4d4d8'">
          </div>
          <div class="wx-section-head-1">
            <div class="wx-branding-panel-6">Team Logo</div>
            <LogoDropZone :logo="teamLogo" :on-change="(v) => (teamLogo = v)" />
          </div>
          <div>
            <div class="wx-branding-panel-6">Team Colors</div>
            <ColorSwatches :colors="teamColors" :on-change="(v) => (teamColors = v)" />
          </div>
          <div :style="{ color: (teamName || teamLogo) ? '#1f9d55' : '#9a9aa1' }" class="wx-branding-panel-8">
            <span :style="{ background: (teamName || teamLogo) ? '#e7f5ed' : '#f1f1f3', color: (teamName || teamLogo) ? '#1f9d55' : '#c7c7cd' }" class="wx-branding-panel-9"><IconCheck :size="11" :style="{ strokeWidth: 3.4 }" /></span>
            {{ (teamName || teamLogo) ? `Applied to ${includedIds.length} item${includedIds.length === 1 ? "" : "s"}` : "Add a name or logo to brand your gear" }}
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="wx-create-form-9">
      <Button variant="ghost" @click="onCancel">CANCEL</Button>
      <div class="wx-feature-gate-7">
        <div class="wx-cross-store-pending-18"><strong class="wx-store-list-5">{{ includedIds.length }}</strong> item{{ includedIds.length === 1 ? "" : "s" }} in store</div>
        <button @click="beginConfirm" class="wx-create-form-11"
          @mouseenter="(e) => e.currentTarget.style.background = '#000'"
          @mouseleave="(e) => e.currentTarget.style.background = '#0e0e10'">
          CONFIRM &amp; CONTINUE <IconChevronRight :size="15" />
        </button>
      </div>
    </div>

    <ConfirmSizesModal
      v-if="cfgItems"
      :open="!!cfgItems"
      :product="cfgItems[cfgActive]"
      :store="storeProxy"
      :rows="cfgState[cfgActive].applicationSizes"
      :on-change="updateActiveRows"
      :product-config="cfgState[cfgActive]"
      :on-config-change="updateActiveConfig"
      :items="cfgItems"
      :active-index="cfgActive"
      :on-active-index-change="(i) => (cfgActive = i)"
      :confirm-label="cfgItems.length > 1 ? `Confirm ${cfgItems.length} Products & Continue` : 'Confirm & Continue'"
      :on-close="() => (cfgItems = null)"
      :on-confirm="confirmConfig" />
  </div>
</template>

<script>
// Vue conversion of TemplateWorkspace (workspace asset 14) — the full-screen
// curated-catalog workspace (Template flow · Step 1). The original's inline
// sub-renders (levelControl, brandingPanel, productGrid, extrasCard, canvas,
// catSidebar) are expanded in place for both layout branches.
import { TPL_LEVELS, TPL_SIDEBAR, TPL_CAT_PRODUCTS, TPL_EXTRAS, TPL_PRODUCTS, tplPrimary } from "../../components/workspace/create-store/template-shared.js";
import { defaultPricing } from "../../components/workspace/product-config/product-photos.js";
import { defaultApplicationSizes } from "../../components/workspace/product-config/application-sizes.js";
import { IconCheck, IconChevronRight } from "../../components/workspace/icons.js";
import Button from "../../components/workspace/Button.vue";
import LogoDropZone from "../../components/workspace/create-store/LogoDropZone.vue";
import ColorSwatches from "../../components/workspace/create-store/ColorSwatches.vue";
import TplProductCard from "../../components/workspace/create-store/TplProductCard.vue";
import ConfirmSizesModal from "../../components/workspace/product-config/ConfirmSizesModal.vue";

export default {
  name: "WxTemplateWorkspace",
  components: { IconCheck, IconChevronRight, Button, LogoDropZone, ColorSwatches, TplProductCard, ConfirmSizesModal },
  props: {
    presetData: {},
    layout: { default: "sidebar" },
    accent: { default: "#e1251b" },
    onCancel: Function, onContinue: Function,
  },
  data() {
    const p = this.presetData || {};
    return {
      level: "hs",
      category: "uniforms",
      teamName: p.teamName || "",
      teamLogo: p.teamLogo || null,
      teamColors: p.teamColors && p.teamColors.length ? p.teamColors : ["#e1251b", "#0e0e10", "#ffffff"],
      included: { "home-uniform": true, "away-uniform": true },
      extras: {},
      // per-item config modal state (shared ConfirmSizesModal)
      cfgItems: null,
      cfgState: [],
      cfgActive: 0,
      TPL_LEVELS, TPL_SIDEBAR, TPL_CAT_PRODUCTS, TPL_EXTRAS,
    };
  },
  computed: {
    p() {
      return this.presetData || {};
    },
    primary() {
      return tplPrimary(this.teamColors);
    },
    brand() {
      return { name: this.teamName, logo: this.teamLogo, primary: this.primary };
    },
    levelObj() {
      return TPL_LEVELS.find((l) => l.key === this.level) || TPL_LEVELS[0];
    },
    includedIds() {
      return Object.keys(this.included).filter((k) => this.included[k]);
    },
    storeProxy() {
      return { id: "tpl-store", teamName: this.teamName || "Team Store", teamColors: this.teamColors, teamLogo: this.teamLogo };
    },
  },
  methods: {
    toggleProduct(id) {
      const n = { ...this.included };
      if (n[id]) delete n[id]; else n[id] = true;
      this.included = n;
    },
    countInCat(cat) {
      return (TPL_CAT_PRODUCTS[cat] || []).filter((id) => this.included[id]).length;
    },
    toggleExtra(ex) {
      const on = !this.extras[ex.key];
      // Reveal/hide the extra's product grid without auto-selecting its items.
      // Turning the section off clears anything the user had selected in it.
      if (!on) {
        const n = { ...this.included };
        ex.ids.forEach((id) => { delete n[id]; });
        this.included = n;
      }
      this.extras = { ...this.extras, [ex.key]: on };
    },
    // Commit → loop selected items through the shared item-validation modal.
    beginConfirm() {
      const items = this.includedIds.map((id) => {
        const pr = TPL_PRODUCTS[id];
        return { id: `tpl-${id}`, srcId: id, title: pr.title, style: `${this.levelObj.label} · ${pr.tag}`, photo: pr.photo, adult: (pr.msrp * 0.62).toFixed(2), youth: (pr.msrp * 0.55).toFixed(2), teamProfit: 16.5 };
      });
      this.cfgItems = items;
      this.cfgState = items.map(() => ({ applicationSizes: defaultApplicationSizes(), teamSetting: "team-required", pricing: defaultPricing(), sizesConfirmed: false }));
      this.cfgActive = 0;
    },
    updateActiveConfig(next) {
      this.cfgState = this.cfgState.map((c, i) => i === this.cfgActive ? next : c);
    },
    updateActiveRows(rows) {
      this.cfgState = this.cfgState.map((c, i) => i === this.cfgActive ? { ...c, applicationSizes: rows } : c);
    },
    confirmConfig() {
      if (!this.cfgItems) return;
      const stamped = this.cfgItems.map((it, i) => {
        const cfg = this.cfgState[i];
        const pp = cfg.pricing.adult;
        const baseNum = parseFloat(pp.base) || 0, teamNum = parseFloat(pp.team) || 0;
        const teamAmt = pp.teamUnit === "$" ? teamNum : baseNum * teamNum / 100;
        return { ...it, teamSetting: cfg.teamSetting, applicationSizes: cfg.applicationSizes, pricing: cfg.pricing, adult: cfg.pricing.adult.retail, youth: cfg.pricing.youth.retail, teamProfit: teamAmt, sizesConfirmed: true };
      });
      this.cfgItems = null;
      this.onContinue({
        ...this.p,
        teamName: this.teamName || this.p.teamName,
        storeTitle: this.teamName || this.p.storeTitle,
        teamLogo: this.teamLogo, teamColors: this.teamColors,
        primaryColor: this.primary,
        curatedProducts: stamped,
      });
    },
  },
};
</script>
