<template>
<!-- Multi-root template: the page and the two modal overlays are top-level
     siblings, matching the original markup (no added wrapper). -->
<div class="tsl-page">

  <!-- top bar -->
  <header class="tsl-header">
    <a href="#" class="tsl-brand">
      <img src="assets/qx-logo.png" alt="Team Stores" class="tsl-brand-logo">
      <span class="tsl-vdivider"></span>
      <span class="tsl-brand-name">TEAM STORES</span>
    </a>
    <a v-if="vals.signedIn" href="#" class="tsl-account">
      <span class="tsl-account-name">{{ vals.accountName }}</span>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"></path></svg>
    </a>
    <button v-if="vals.notSignedIn" @click="vals.openSignIn" class="tsl-signin">
      <span class="tsl-account-name">SIGN IN</span>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"></path></svg>
    </button>
  </header>

  <!-- hero -->
  <section class="tsl-hero">
    <span class="tsl-hero-badge">
      <span class="tsl-hero-badge-dot"></span> TEAM STORES PLATFORM
    </span>
    <h1 class="tsl-hero-title">One dashboard to launch<br>every team store.</h1>
    <p class="tsl-hero-sub">Spin up branded online stores, source products across every brand you sell, and manage rosters, orders, and payouts — all from a single command center built for reps.</p>
    <div class="tsl-hero-ctas">
      <button @click="vals.onEnter" class="tsl-btn-primary">
        Enter Team Stores
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
      </button>
      <a href="#features" class="tsl-btn-secondary">See how it works</a>
    </div>


    <!-- dashboard mockup -->
    <div v-if="vals.showPreview" class="tsl-mock">
      <div class="tsl-mock-bar">
        <span class="tsl-mock-dot"></span>
        <span class="tsl-mock-dot"></span>
        <span class="tsl-mock-dot"></span>

      </div>
      <div class="tsl-mock-body">

        <div class="tsl-mock-main">
          <div class="tsl-mock-head">
            <div>
              <div class="tsl-mock-title">Overview</div>
              <div class="tsl-mock-subtitle">Welcome back, Jordan — 24 active stores</div>
            </div>
            <span class="tsl-mock-range">Last 30 days</span>
          </div>
          <div class="tsl-kpi-grid">
            <div class="tsl-kpi">
              <div class="tsl-kpi-label">Total Revenue</div>
              <div class="tsl-kpi-value">$128,450</div>
              <div class="tsl-kpi-delta tsl-kpi-delta--up">▲ 12.4%</div>
            </div>
            <div class="tsl-kpi">
              <div class="tsl-kpi-label">Orders</div>
              <div class="tsl-kpi-value">1,382</div>
              <div class="tsl-kpi-delta tsl-kpi-delta--up">▲ 8.1%</div>
            </div>
            <div class="tsl-kpi">
              <div class="tsl-kpi-label">Active Stores</div>
              <div class="tsl-kpi-value">24</div>
              <div class="tsl-kpi-delta tsl-kpi-delta--flat">24 total</div>
            </div>
            <div class="tsl-kpi tsl-kpi--dark">
              <div class="tsl-kpi-label">Avg. Order Value</div>
              <div class="tsl-kpi-value">$92.94</div>
              <div class="tsl-kpi-delta tsl-kpi-delta--down">▼ 3.2%</div>
            </div>
          </div>
          <div class="tsl-charts">
            <div class="tsl-card">
              <div class="tsl-chart-head">
                <span class="tsl-card-title">Revenue trend</span>
                <span class="tsl-chart-tag">WEEKLY</span>
              </div>
              <div class="tsl-bars">
                <div class="tsl-bar tsl-bar--1"></div>
                <div class="tsl-bar tsl-bar--2"></div>
                <div class="tsl-bar tsl-bar--3"></div>
                <div class="tsl-bar tsl-bar--4"></div>
                <div class="tsl-bar tsl-bar--5"></div>
                <div class="tsl-bar tsl-bar--6"></div>
                <div class="tsl-bar tsl-bar--7"></div>
                <div class="tsl-bar tsl-bar--8"></div>
                <div class="tsl-bar tsl-bar--9"></div>
                <div class="tsl-bar tsl-bar--10"></div>
                <div class="tsl-bar tsl-bar--11"></div>
                <div class="tsl-bar tsl-bar--12"></div>
              </div>
            </div>
            <div class="tsl-card">
              <span class="tsl-card-title">Active Ordering Windows</span>
              <div class="tsl-windows">
                <div class="tsl-window--first">
                  <div class="tsl-window-row">
                    <span class="tsl-avatar tsl-avatar--ww">WW</span>
                    <div class="tsl-window-info">
                      <div class="tsl-window-name">Westside Warriors</div>
                      <div class="tsl-window-rev">Revenue: <span class="tsl-window-rev-val">$41,200</span></div>
                    </div>
                    <span class="tsl-pill tsl-pill--hot">4d left</span>
                  </div>
                  <div class="tsl-progress">
                    <div class="tsl-track"><div class="tsl-fill tsl-fill--ww"></div></div>
                  </div>
                </div>
                <div class="tsl-window--mid">
                  <div class="tsl-window-row">
                    <span class="tsl-avatar tsl-avatar--nl">NL</span>
                    <div class="tsl-window-info">
                      <div class="tsl-window-name">North League Elite</div>
                      <div class="tsl-window-rev">Revenue: <span class="tsl-window-rev-val">$33,800</span></div>
                    </div>
                    <span class="tsl-pill tsl-pill--cool">12d left</span>
                  </div>
                  <div class="tsl-progress">
                    <div class="tsl-track"><div class="tsl-fill tsl-fill--nl"></div></div>
                  </div>
                </div>
                <div class="tsl-window--last">
                  <div class="tsl-window-row">
                    <span class="tsl-avatar tsl-avatar--rc">RC</span>
                    <div class="tsl-window-info">
                      <div class="tsl-window-name">Ridgeview Cyclones</div>
                      <div class="tsl-window-rev">Revenue: <span class="tsl-window-rev-val">$28,100</span></div>
                    </div>
                    <span class="tsl-pill tsl-pill--cool">26d left</span>
                  </div>
                  <div class="tsl-progress">
                    <div class="tsl-track"><div class="tsl-fill tsl-fill--rc"></div></div>
                  </div>
                </div>
              </div>
              <div class="tsl-card-foot">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>
                3 windows open now
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- features -->
  <section id="features" class="tsl-features">
    <div class="tsl-features-inner">
      <span class="tsl-eyebrow">WHAT YOU GET</span>
      <h2 class="tsl-features-title">Everything a rep needs to run stores without the mistakes.</h2>
      <div class="tsl-feature-grid">
        <div class="tsl-feature">
          <span class="tsl-feature-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"></path></svg></span>
          <h3 class="tsl-feature-title">Launch stores in minutes</h3>
          <p class="tsl-feature-desc">A guided flow — basics, products, review &amp; deploy — with safeguards that stop costly ordering errors before they happen.</p>
        </div>
        <div class="tsl-feature">
          <span class="tsl-feature-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18"></path></svg></span>
          <h3 class="tsl-feature-title">Source from every brand</h3>
          <p class="tsl-feature-desc">Add products from every brand you're entitled to sell, and pull saved Customizer designs and active carts straight into a store.</p>
        </div>
        <div class="tsl-feature">
          <span class="tsl-feature-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"></path></svg></span>
          <h3 class="tsl-feature-title">Roster-matched ordering</h3>
          <p class="tsl-feature-desc">Parents shop for multiple players with sizes and numbers matched to your roster — far fewer duplicate numbers and sizing mistakes.</p>
        </div>
        <div class="tsl-feature">
          <span class="tsl-feature-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h9l5 5v15H6z"></path><path d="M15 2v5h5M9 13h6M9 17h6"></path></svg></span>
          <h3 class="tsl-feature-title">Required player packs</h3>
          <p class="tsl-feature-desc">Bundle mandatory uniform items so every athlete is fully equipped and ready by deadline day — no missing pieces.</p>
        </div>
        <div class="tsl-feature">
          <span class="tsl-feature-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V9M10 19V5M16 19v-7M22 19V3"></path></svg></span>
          <h3 class="tsl-feature-title">One dashboard, full visibility</h3>
          <p class="tsl-feature-desc">KPI cards, revenue trends, top-performing stores, and active order windows — every store's health at a glance.</p>
        </div>
        <div class="tsl-feature tsl-feature--dark">
          <span class="tsl-feature-icon tsl-feature-icon--red"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"></path><path d="M9 12l2 2 4-4"></path></svg></span>
          <h3 class="tsl-feature-title">Built-in safeguards</h3>
          <p class="tsl-feature-desc">Coach-approval gates and locked ordering windows keep reps from bypassing critical checks — protecting you from expensive production errors.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section id="faq" class="tsl-faq">
    <div class="tsl-faq-inner">
      <div class="tsl-faq-head">
        <span class="tsl-eyebrow">FAQ</span>
        <h2 class="tsl-faq-title">Sign-in, brands &amp; onboarding</h2>
      </div>
      <details open class="tsl-faq-item">
        <summary class="tsl-faq-q">I'm already signed into my Customizer — do I log in again?<span data-chev="" class="tsl-chev">+</span></summary>
        <p class="tsl-faq-a">No. Team Stores recognizes you automatically and signs you in with the same Customizer credentials — no second login. It opens in a new browser tab so your Customizer work stays exactly where you left it, and routes you straight to your Overview.</p>
      </details>
      <details class="tsl-faq-item">
        <summary class="tsl-faq-q">The platform looks like my brand — how does that work?<span data-chev="" class="tsl-chev">+</span></summary>
        <p class="tsl-faq-a">Team Stores is brand-agnostic. When you sign in from a Customizer, the platform carries that Customizer's logo through your dashboard. If you're not signed in, you'll see the default PROLOOK branding until you choose a Customizer to continue.</p>
      </details>
      <details class="tsl-faq-item">
        <summary class="tsl-faq-q">I sell multiple brands — can I add products from all of them?<span data-chev="" class="tsl-chev">+</span></summary>
        <p class="tsl-faq-a">Yes. If you're authorized to sell other brands under the same email, you're automatically signed into those brand Customizers and can add their products to any store you build.</p>
      </details>
      <details class="tsl-faq-item">
        <summary class="tsl-faq-q">My dealership is new to Team Stores — what happens first?<span data-chev="" class="tsl-chev">+</span></summary>
        <p class="tsl-faq-a">You'll complete a short business-details form — legal entity, tax and banking info. We verify it instantly through Stripe, so there's no waiting period: once it's confirmed you go straight into your dashboard.</p>
      </details>
      <details class="tsl-faq-item">
        <summary class="tsl-faq-q">What if I'm not logged in when I click Team Stores?<span data-chev="" class="tsl-chev">+</span></summary>
        <p class="tsl-faq-a">You'll be asked to choose your Customizer, then sign in with your existing Customizer credentials. From there you continue straight to Overview — or, if your dealership is new, to the quick business-details form.</p>
      </details>
    </div>
  </section>

  <!-- CTA band -->
  <section class="tsl-cta">
    <div class="tsl-cta-inner">
      <div>
        <h2 class="tsl-cta-title">Ready to open your dashboard?</h2>
        <p class="tsl-cta-sub">Enter Team Stores with your Customizer sign-in and land straight on your Overview.</p>
      </div>
      <button @click="vals.onEnter" class="tsl-cta-btn">
        Enter Team Stores
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
      </button>
    </div>
  </section>

  <!-- footer -->
  <footer class="tsl-footer">
    <div class="tsl-footer-brand">
      <img src="assets/prolook-mark.png" alt="PROLOOK" class="tsl-footer-logo">
      <span class="tsl-footer-name">TEAM STORES</span>
    </div>
    <div class="tsl-footer-links">
      <a href="storefront.html" class="tsl-footer-link">
        See a live team store
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
      </a>
      <span class="tsl-footer-copy">© 2026 PROLOOK · Custom team apparel platform</span>
    </div>
  </footer>

</div>

<!-- ══════ AUTH MODAL — multi-step sign-in flow ══════ -->
<div v-if="vals.modalOpen" @click="vals.closeModal" class="tsl-overlay">
  <div @click="vals.stop" class="tsl-modal">

    <!-- close -->
    <button v-if="vals.showClose" @click="vals.closeModal" aria-label="Close" class="tsl-modal-close">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
    </button>

    <!-- STEP: intro (email intake gate) -->
    <div v-if="vals.stepIntro" class="tsl-auth-step">
      <h3 class="tsl-intro-title">Continue to Team Stores</h3>
      <p class="tsl-intro-sub">Enter the email tied to your Customizer account. We'll verify which brands you're entitled to before showing any sign-in options.</p>
      <div class="tsl-field-block tsl-field-block--spaced">
        <label class="tsl-field">
          <span class="tsl-field-label">Email address</span>
          <input type="email" :value="vals.emailValue" @input="vals.onEmailInput" placeholder="you@dealership.com" v-autofocus class="tsl-input">
        </label>
      </div>
      <div class="tsl-btn-row">
        <button @click="vals.closeModal" class="tsl-btn-cancel">Cancel</button>
        <button @click="vals.onContinueEmail" :disabled="vals.continueDisabled" :style="vals.continueStyle">Continue</button>
      </div>
    </div>

    <!-- STEP: choose customizer (filtered by email entitlement) -->
    <div v-if="vals.stepChoose" class="tsl-auth-step tsl-auth-step--choose">
      <h3 class="tsl-choose-title">Choose a Customizer</h3>
      <p class="tsl-choose-sub">Choose a primary customizer brand to sign in with.</p>
      <div v-if="vals.hasEntitlements" class="tsl-choose-grid">
        <button v-for="c in vals.customizers" :key="c.id" @click="c.onSelect" :title="c.name" class="tsl-choose-tile">
          <img v-if="c.isImg" src="assets/prolook-mark-black.png" alt="PROLOOK" class="tsl-choose-tile-img">
          <span v-if="c.isWord" class="tsl-choose-tile-word">{{ c.word }}</span>
        </button>
      </div>
      <div v-if="vals.noEntitlements" class="tsl-noent">
        <p class="tsl-noent-text">We couldn't find any brands linked to <strong class="tsl-strong">{{ vals.emailValue }}</strong>. Check the address, or contact your brand rep to request Team Stores access.</p>
      </div>
      <button @click="vals.backToEmail" class="tsl-link-back">← Use a different email</button>
    </div>

    <!-- STEP: password authentication -->
    <div v-if="vals.stepCreds" class="tsl-auth-step">
      <img v-if="vals.chosenIsImg" src="assets/prolook-mark-black.png" alt="PROLOOK" class="tsl-creds-mark">
      <div v-if="vals.chosenIsWord" class="tsl-creds-word">{{ vals.chosenWord }}</div>
      <h3 class="tsl-creds-title">Sign in to {{ vals.chosenName }}</h3>
      <p class="tsl-creds-email">{{ vals.emailValue }}</p>
      <div class="tsl-field-block">
        <label class="tsl-field">
          <span class="tsl-field-label">Password</span>
          <input :type="vals.pwInputType" :value="vals.pwValue" @input="vals.onPwInput" placeholder="Enter your password" v-autofocus class="tsl-input tsl-input--pw">
          <button @click="vals.togglePw" type="button" aria-label="Toggle password visibility" class="tsl-pw-toggle">
            <svg v-if="vals.pwHidden" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            <svg v-if="vals.pwShown" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7c2.1 0 3.9.6 5.4 1.5M22 12s-3.5 7-10 7c-2.1 0-3.9-.6-5.4-1.5"></path><path d="M9.9 9.9a3 3 0 004.2 4.2"></path><path d="M3 3l18 18"></path></svg>
          </button>
        </label>
      </div>
      <div class="tsl-btn-row">
        <button @click="vals.goChoose" class="tsl-btn-back">Back</button>
        <button @click="vals.doSignIn" class="tsl-btn-auth">Authenticate &amp; Enter</button>
      </div>
    </div>

    <!-- STEP: success -->
    <div v-if="vals.stepSuccess" class="tsl-auth-step tsl-auth-step--success">
      <div class="tsl-success-badge">
        <div class="tsl-success-halo"></div>
        <div class="tsl-success-pop">
          <span class="tsl-success-circle">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="tsl-success-check"><path d="M4 12l5 5L20 6"></path></svg>
          </span>
        </div>
      </div>
      <h3 class="tsl-success-title">You're signed in</h3>
      <p class="tsl-success-sub">Opening your Team Stores dashboard…</p>
    </div>

  </div>
</div>


<!-- Auto-sign-in · Welcome & Primary Brand modal -->
<div v-if="vals.welcomeOpen" class="tsl-overlay tsl-overlay--welcome">
  <div class="tsl-modal tsl-modal--welcome">

    <button @click="vals.welcomeClose" aria-label="Close" class="tsl-modal-close">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
    </button>

    <div class="tsl-welcome-badge-row">
      <span class="tsl-welcome-badge">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M8.5 12l2.5 2.5L16 9"></path></svg>
        Signed in automatically
      </span>
    </div>

    <h2 class="tsl-welcome-title">Welcome to Team Stores</h2>
    <p class="tsl-welcome-sub">We've automatically signed you in using your <strong class="tsl-strong">{{ vals.welcomeOriginName }}</strong> Customizer account and set it as your primary brand for this workspace session.</p>

    <!-- Scenario 2 · multi-brand selector -->
    <div v-if="vals.welcomeMulti" class="tsl-welcome-multi">
      <div class="tsl-section-label">Primary Brand Selection</div>
      <div class="tsl-welcome-grid">
        <button v-for="c in vals.welcomeBrands" :key="c.id" @click="c.onSelect" :title="c.name" class="tsl-welcome-tile">
          <template v-if="c.selected">
            <span class="tsl-tile-ring"></span>
            <span class="tsl-tile-check">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"></path></svg>
            </span>
          </template>
          <span class="tsl-tile-slot">
            <img v-if="c.isImg" src="assets/prolook-mark-black.png" alt="PROLOOK" class="tsl-tile-img">
            <span v-if="c.isWord" class="tsl-tile-word">{{ c.word }}</span>
          </span>
          <span class="tsl-tile-name">{{ c.name }}</span>
        </button>
      </div>
      <p class="tsl-welcome-hint">You can change your primary brand anytime from My Account.</p>
    </div>

    <!-- Scenario 1 · single-brand read-only badge -->
    <div v-if="vals.welcomeSingle" class="tsl-welcome-single">
      <div class="tsl-section-label tsl-section-label--center">Your Primary Brand</div>
      <div class="tsl-primary-card">
        <span class="tsl-primary-slot">
          <img v-if="vals.welcomeOriginIsImg" src="assets/prolook-mark-black.png" alt="PROLOOK" class="tsl-primary-img">
          <span v-if="vals.welcomeOriginIsWord" class="tsl-primary-word">{{ vals.welcomeOriginWord }}</span>
        </span>
        <span class="tsl-vdivider"></span>
        <span class="tsl-primary-name">{{ vals.welcomeOriginName }}</span>
        <span class="tsl-primary-flag">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M8.5 12l2.5 2.5L16 9"></path></svg>
          Primary
        </span>
      </div>
    </div>

    <div class="tsl-welcome-actions">
      <button @click="vals.welcomeConfirm" class="tsl-btn-confirm">
        {{ vals.welcomeCta }}
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"></path></svg>
      </button>
    </div>

  </div>
</div>
</template>

<script>
// Vue conversion of "Team Stores Landing.dc.html".
// The original DCLogic class component's `state`/`setState` and `renderVals()`
// are carried over verbatim: `state` is reactive data, `setState` is a shim
// with React's object/updater-function semantics, and `renderVals()` is the
// `vals` computed the template reads from. The editor tweak props from the
// original data-props block are Vue props with the same defaults.
export default {
  name: "TeamStoresLanding",

  props: {
    // User state
    signedIn: { type: Boolean, default: true },
    hasAccess: { type: Boolean, default: true },
    // Branding
    brandCustomizer: { type: String, default: "PROLOOK" },
    // Hero
    showDashboardPreview: { type: Boolean, default: true },
    // Welcome modal
    showWelcomeModal: { type: Boolean, default: false },
    welcomeMultiBrand: { type: Boolean, default: false },
  },

  directives: {
    // Equivalent of the original autoFocus prop: focus the element when its
    // modal step renders.
    autofocus: {
      mounted(el) { el.focus(); },
    },
  },

  data() {
    return {
      state: { step: null, chosen: "prolook", email: "", pw: "", showPw: false, welcomePrimary: null, welcomeDismissed: false },
    };
  },

  watch: {
    // Re-arm the welcome modal whenever the tweak is switched back on.
    showWelcomeModal(cur, prev) {
      if (cur && !prev) {
        this.setState({ welcomeDismissed: false, welcomePrimary: null });
      }
    },
  },

  methods: {
    setState(patch) {
      Object.assign(this.state, typeof patch === "function" ? patch(this.state) : patch);
    },

    isValidEmail(v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || "").trim());
    },

    // Which brand Customizers an email address is entitled to sign in with.
    // A few explicit demo mappings, plus a deterministic fallback so any
    // well-formed address resolves to a stable, non-empty brand set.
    entitlementsFor(email) {
      const e = (email || "").toLowerCase().trim();
      if (!this.isValidEmail(e)) return [];
      // MVP showcase: ProLook is the only connected Customizer for every account.
      // Remove this line to restore the multi-brand entitlement demo below.
      return ["prolook"];
      const map = {
        "jordan@westsidesports.com": ["alli", "riddell"],
        "rep@gameone.com": ["game-one"],
        "sales@allisports.com": ["alli", "varsity", "bsn-sports"],
        "demo@prolook.com": ["prolook"],
      };
      if (map[e]) return map[e];
      const all = this.customizerList().map((c) => c.id);
      let sum = 0;
      for (let i = 0; i < e.length; i++) sum += e.charCodeAt(i);
      const count = 1 + (sum % 3); // 1..3 brands
      const start = sum % all.length;
      const out = [];
      for (let i = 0; i < count; i++) out.push(all[(start + i) % all.length]);
      return out;
    },

    customizerList() {
      return [
        { id: "prolook", name: "PROLOOK", img: "assets/prolook-mark-black.png" },
        { id: "alli", name: "Alli Sports", word: "ALLI SPORTS" },
        { id: "riddell", name: "Riddell", word: "Riddell" },
        { id: "game-one", name: "Game One", word: "GAME ONE" },
        { id: "varsity", name: "Varsity", word: "VARSITY" },
        { id: "squadlocker", name: "SquadLocker", word: "SquadLocker" },
        { id: "bsn-sports", name: "BSN Sports", word: "BSN SPORTS" },
        { id: "augusta", name: "Augusta", word: "AUGUSTA" },
      ];
    },

    brandToId(name) {
      return ({
        "PROLOOK": "prolook", "Alli Sports": "alli", "Riddell": "riddell",
        "Game One": "game-one", "Varsity": "varsity", "SquadLocker": "squadlocker",
        "BSN Sports": "bsn-sports", "Augusta": "augusta",
      })[name] || "prolook";
    },

    gotoWorkspace(brandId, noAccess) {
      const base = encodeURI("workspace.html");
      window.location.href = base + "?brand=" + brandId + (noAccess ? "&access=none" : "");
    },

    doSignIn() {
      const hasAccess = this.hasAccess ?? true;
      if (hasAccess) {
        this.setState({ step: "success" });
        setTimeout(() => this.gotoWorkspace(this.state.chosen, false), 1700);
      } else {
        this.gotoWorkspace(this.state.chosen, true);
      }
    },
  },

  computed: {
    vals() {
      const signedIn = this.signedIn ?? true;
      const hasAccess = this.hasAccess ?? true;
      const brandName = this.brandCustomizer ?? "PROLOOK";
      const showPreview = this.showDashboardPreview ?? true;
      const step = this.state.step;

      // Header brand: signed-in reps see their Customizer's brand; signed-out sees PROLOOK.
      const brandId = signedIn ? this.brandToId(brandName) : "prolook";
      const brandIsProlook = brandId === "prolook";

      // ── Welcome & Primary Brand modal ──
      const showWelcome = this.showWelcomeModal ?? false;
      const welcomeMulti = this.welcomeMultiBrand ?? false;
      const origin = this.customizerList().find((c) => c.id === brandId) || this.customizerList()[0];
      const welcomePrimary = this.state.welcomePrimary || origin.id;
      // MVP showcase: ProLook is the sole entitled brand. Restore the spread below
      // to demo a multi-brand rep (origin + next few entitled brands).
      const accessible = [origin];
      const welcomeBrands = accessible.map((c) => ({
        ...c,
        isImg: !!c.img,
        isWord: !c.img,
        selected: c.id === welcomePrimary,
        onSelect: () => this.setState({ welcomePrimary: c.id }),
      }));
      const welcomeOpen = showWelcome && !this.state.welcomeDismissed;

      // Choose-a-Customizer grid — filtered to the email's entitled brands.
      const entitledIds = this.entitlementsFor(this.state.email);
      const customizers = this.customizerList()
        .filter((c) => entitledIds.includes(c.id))
        .map((c) => ({
          ...c,
          isImg: !!c.img,
          isWord: !c.img,
          onSelect: () => this.setState({ chosen: c.id, pw: "", showPw: false, step: "creds" }),
        }));
      const chosen = this.customizerList().find((c) => c.id === this.state.chosen) || this.customizerList()[0];
      const emailValid = this.isValidEmail(this.state.email);

      // Entry action from the hero / CTA buttons.
      const onEnter = () => {
        if (signedIn) {
          this.gotoWorkspace(brandId, !hasAccess);
        } else {
          this.setState({ step: "intro", email: "", pw: "", showPw: false });
        }
      };

      return {
        signedIn,
        notSignedIn: !signedIn,
        showPreview,
        accountName: "Hingle McCringleberry",

        // header brand mark
        headerIsImg: brandIsProlook,
        headerIsWord: !brandIsProlook,
        headerImg: "assets/prolook-mark-ink.png",
        headerWord: brandName,

        // modal state
        modalOpen: step !== null,
        stepIntro: step === "intro",
        stepChoose: step === "choose",
        stepCreds: step === "creds",
        stepSuccess: step === "success",
        showClose: step !== null && step !== "success",

        // choose grid + chosen credentials brand
        customizers,
        hasEntitlements: customizers.length > 0,
        noEntitlements: customizers.length === 0,
        chosenIsImg: !!chosen.img,
        chosenIsWord: !chosen.img,
        chosenImg: chosen.img,
        chosenWord: chosen.word,
        chosenName: chosen.name,

        // email intake gate
        emailValue: this.state.email,
        onEmailInput: (e) => this.setState({ email: e.target.value }),
        continueDisabled: !emailValid,
        continueStyle: "flex:1; border:0; border-radius:8px; padding:12px; font-family:inherit; font-size:15px; font-weight:500; " +
          (emailValid
            ? "background:#09090b; color:#fff; cursor:pointer;"
            : "background:#e4e4e7; color:#a1a1aa; cursor:not-allowed;"),
        onContinueEmail: () => { if (emailValid) this.setState({ step: "choose" }); },
        backToEmail: () => this.setState({ step: "intro" }),

        // password authentication
        pwValue: this.state.pw,
        onPwInput: (e) => this.setState({ pw: e.target.value }),
        pwInputType: this.state.showPw ? "text" : "password",
        pwHidden: !this.state.showPw,
        pwShown: this.state.showPw,
        togglePw: () => this.setState((s) => ({ showPw: !s.showPw })),

        // welcome & primary brand modal
        welcomeOpen,
        welcomeMulti: welcomeMulti,
        welcomeSingle: !welcomeMulti,
        welcomeBrands,
        welcomeOriginName: origin.name,
        welcomeOriginWord: origin.word,
        welcomeOriginIsImg: !!origin.img,
        welcomeOriginIsWord: !origin.img,
        welcomeCta: welcomeMulti ? "Confirm & Enter" : "Continue to Workspace",
        welcomeConfirm: () => this.gotoWorkspace(welcomePrimary, !hasAccess),
        welcomeClose: () => this.setState({ welcomeDismissed: true }),

        // handlers
        onEnter,
        openSignIn: () => this.setState({ step: "intro", email: "", pw: "", showPw: false }),
        goChoose: () => this.setState({ step: "choose" }),
        doSignIn: () => this.doSignIn(),
        closeModal: () => this.setState({ step: null }),
        stop: (e) => { e.stopPropagation(); },
      };
    },
  },
};
</script>

<style>
/* Hover/focus states from the original file's DC-runtime `style-hover` /
   `style-focus` attributes, reproduced 1:1. These attributes generated
   pseudo-class rules at runtime; no equivalent exists in styles/main.css,
   so they live here with the component. Unscoped on purpose — the original
   rules were injected globally and the .tsl- classes are page-unique. */
.tsl-account:hover { opacity: .6; }
.tsl-signin:hover { opacity: .6; }
.tsl-btn-primary:hover { background: #dc2626; }
.tsl-btn-secondary:hover { border-color: #09090b; }
.tsl-feature:not(.tsl-feature--dark):hover { border-color: #09090b; }
.tsl-cta-btn:hover { background: #b91c1c; }
.tsl-footer-link:hover { color: #ffffff; }
.tsl-modal-close:hover { background: #f4f4f5; color: #09090b; }
.tsl-btn-cancel:hover { border-color: #09090b; }
.tsl-choose-tile:hover { border-color: #dc2626; background: #fff; }
.tsl-link-back:hover { color: #09090b; }
.tsl-input:focus { border-color: #09090b; }
.tsl-pw-toggle:hover { background: #f4f4f5; color: #09090b; }
.tsl-btn-back:hover { border-color: #09090b; }
.tsl-btn-auth:hover { background: #dc2626; }
.tsl-welcome-tile:hover { border-color: #d4d4d8; background: #fff; }
.tsl-btn-confirm:hover { background: #dc2626; }
</style>
