<template>
<div class="dx-flex-1">

  <div class="dx-box-1">
    <div class="dx-text-1">TEAM STORES DOCS</div>
    <div @click="page = 'basics'" :style="nav('basics')">
      <div class="dx-text-2">Step 1 &mdash; Basics</div>
      <div class="dx-text-3">Creation Wizard</div>
    </div>
    <div @click="page = 'stores'" :style="nav('stores')">
      <div class="dx-text-2">Team Store Directory</div>
      <div class="dx-text-3">Stores Tab</div>
    </div>
    <div @click="page = 'products'" :style="nav('products')">
      <div class="dx-text-2">Product Catalog Management &amp; Publishing</div>
      <div class="dx-text-3">Products Tab</div>
    </div>
    <div @click="page = 'orders'" :style="nav('orders')">
      <div class="dx-text-2">Order Management</div>
      <div class="dx-text-3">Orders Tab</div>
    </div>
    <div @click="page = 'roster'" :style="nav('roster')">
      <div class="dx-text-2">Roster Management</div>
      <div class="dx-text-3">Roster Tab</div>
    </div>
    <div @click="page = 'settings'" :style="nav('settings')">
      <div class="dx-text-2">Store General Settings</div>
      <div class="dx-text-3">Settings Tab</div>
    </div>
    <div @click="page = 'reports'" :style="nav('reports')">
      <div class="dx-text-2">Store Analytics</div>
      <div class="dx-text-3">Reports Tab</div>
    </div>
    <div @click="page = 'launch'" :style="nav('launch')">
      <div class="dx-text-2">Launch &amp; Status Controls</div>
      <div class="dx-text-3">Workspace Header</div>
    </div>
    <div @click="page = 'allorders'" :style="nav('allorders')">
      <div class="dx-text-2">All-Stores Orders Page</div>
      <div class="dx-text-3">Overview Drill-down</div>
    </div>
  </div>

  <div class="dx-flex-2">

  <div v-if="page === 'basics'" class="dx-background-1">

    <div class="dx-flex-3">
      <span class="dx-background-2">FEATURE</span>
      <h1 class="dx-margin-1">Step 1 &mdash; Basics</h1>
    </div>

    <div class="dx-flex-4">
      <span class="dx-background-3">AUDIT UPDATE</span>
      <p class="dx-margin-2"><strong>July 20, 2026</strong> &mdash; this spec was audited against the current Team Stores Workspace prototype. <mark class="dx-background-4">Highlighted passages</mark> reflect updated or new behavior &mdash; a new leading <strong>Store Type</strong> panel, a <strong>Team Fundraising</strong> toggle, the coach-freight model renamed <strong>Ship to Team Manager</strong>, a <strong>state-driven read-only tax rate</strong> (no manual entry), expanded manager fields, and a <strong>template break-guard</strong>. Sections without highlights were verified as still accurate.</p>
    </div>

    <div class="dx-border-1"></div>

    <h2 class="dx-margin-3">EXECUTIVE SUMMARY &amp; PROBLEM STATEMENT</h2>
    <div class="dx-grid-1">
      <div class="dx-background-5">
        <div class="dx-text-4">THE PROBLEM</div>
        <p class="dx-margin-4">Setting up a store touches a dozen interdependent settings (format, address, team, sports, contacts, dates, fulfillment, tax); doing this ad-hoc produces inconsistent, error-prone stores. Several settings are conditional on each other, so a flat form invites mistakes.</p>
      </div>
      <div class="dx-background-6">
        <div class="dx-text-5">THE SOLUTION</div>
        <p class="dx-margin-4">A single Basics step that walks the operator through every store setting in order, revealing conditional fields only when relevant: <mark class="dx-background-4">store type (Multi-Team Hub vs Single-Team Locker)</mark>, store name + auto-generated web address, <mark class="dx-background-4">a fundraising toggle</mark>, distribution format, an optional timeline (pop-up only), team branding pulled from the Team Database, sports, manager &amp; point-of-contact details, the shipping model, and the sales-tax mode. Tax is a single selection and lives here rather than in its own step.</p>
      </div>
    </div>

    <h2 class="dx-margin-5">USER PERSONAS &amp; USE CASES</h2>
    <p class="dx-margin-6"><strong>Who is this for?</strong>&nbsp;&nbsp;Reps creating a new store; reps setting one up on behalf of a team.</p>
    <p class="dx-margin-4"><strong>Scenarios encountered</strong>&nbsp;&nbsp;Spinning up a seasonal pop-up with a hard deadline; standing up an always-on locker (no deadline); importing a school's official branding; choosing free coach-sorted freight to cut shipping cost; setting a tax-exempt checkout for a non-profit program; <mark class="dx-background-4">starting from a saved template with structure and products pre-loaded</mark>.</p>

    <h2 class="dx-margin-7">FUNCTIONAL REQUIREMENTS &amp; CORE WORKFLOWS</h2>
    <p class="dx-margin-8">Fields render top-to-bottom in the following panels. Each is documented with its input type and conditional logic. <mark class="dx-background-4">The wizard is three steps &mdash; Basics &rarr; Add Products &rarr; Review &amp; Deploy &mdash; and <strong>Next</strong> validates this step before advancing: Store Name, Web Address, both timeline dates (Temporary Pop-Up only), and, when tax collection is on, a populated rate plus the liability agreement.</mark></p>

    <h4 class="dx-margin-9">Epic A0 &mdash; Store Type <span class="dx-background-7">NEW</span></h4>
    <p class="dx-margin-10"><mark class="dx-background-4">The step now opens with a structural choice not in the original spec &mdash; it branches the entire workspace.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>League Store &middot; Multi-Team Hub</strong> unlocks roster groups, per-team branding, product-to-roster assignment, and manager mapping. <strong>Individual Team Store &middot; Single-Team Locker</strong> enforces one roster sheet and a streamlined single-profile workflow.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Live consequence note:</strong> Given a selection, then an info line under the cards states the downstream effect (e.g. &ldquo;Single-Team Locker enforces one roster sheet &mdash; roster grouping and multi-team assignment stay off across this store&rdquo;).</mark></p></div>

    <h4 class="dx-margin-9">Epic A &mdash; Store Details <span class="dx-background-7">UPDATED</span></h4>
    <div class="dx-flex-6"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Store Name</strong> (text, required) &mdash; on entry, auto-generates the web-address slug.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Web Address</strong> (slug field, prefixed <code class="dx-text-7">prolookstores.com/</code>) &mdash; auto-derived from the Store Name and kept in sync until the operator edits it manually; once manually edited it stops auto-syncing. Input is slugified (lowercase, hyphenated, special chars stripped). Required.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW &mdash; Enable Team Fundraising</strong> (toggle, default on) &mdash; when on, products can add a fundraising markup and a Fundraising Report is available under Reports; when off, markups are disabled and the report is hidden.</mark></p></div>

    <h4 class="dx-margin-12">Epic B &mdash; Store Distribution Format (single-select, required)</h4>
    <div class="dx-flex-6"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Temporary Pop-Up</strong> &mdash; for seasonal/uniform stores that close on a date for bulk production. Selecting it sets the store to a fixed open window <em>and reveals the Store Timeline panel</em>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Always-On Locker</strong> &mdash; for continuous year-round stores. Selecting it sets the store to stay open <em>and hides the Store Timeline panel entirely</em> (no batch deadline applies).</p></div>

    <h4 class="dx-margin-12">Epic C &mdash; Store Timeline <em class="dx-text-8">(conditional &mdash; Temporary Pop-Up only)</em></h4>
    <div class="dx-flex-6"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">This panel is shown <strong>only</strong> when the format is Temporary Pop-Up; it is not rendered for Always-On Locker.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Store Launch Date</strong> and <strong>Store Closing Deadline</strong> (date inputs) &mdash; <mark class="dx-background-4">both required for Pop-Up stores; validated on Next</mark>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Enable Urgency Timers</strong> (toggle) &mdash; when on, the storefront shows a real-time closing countdown.</p></div>

    <h4 class="dx-margin-9">Epic D &mdash; Team Branding &amp; Sport <span class="dx-background-7">UPDATED</span></h4>
    <div class="dx-flex-6"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Import Team Profile / Connect to Team</strong> (button) &mdash; opens the Team Database modal (searchable by organization name and ZIP). Selecting an organization imports its official logo, primary/secondary colors, and sports into the wizard; the button then reads &ldquo;Change Team&rdquo; and can be reconnected to switch. <mark class="dx-background-4">Connecting also fills the Team Name, seeds an empty Store Name, and regenerates the slug if it hasn't been manually edited.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW &mdash; Team Name</strong> (text) &mdash; auto-fills from the connected team profile but remains editable.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Team Logo</strong> (upload / drop zone) and <strong>Team Colors</strong> (swatches) &mdash; pre-filled from the imported team but editable.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Sports</strong> (multi-select chips, &ldquo;select all that apply&rdquo;).</p></div>

    <h4 class="dx-margin-9">Epic E &mdash; Team Manager &amp; Point of Contact <span class="dx-background-7">UPDATED</span></h4>
    <div class="dx-flex-6"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Team Manager</strong> &mdash; <mark class="dx-background-4">First Name, Last Name, Email, and Phone Number. The panel is titled <strong>League Manager</strong> (league director) for Multi-Team Hub stores and <strong>Team Manager</strong> (team coach) for Single-Team Lockers.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Store Point of Contact</strong> (shown on the storefront footer) &mdash; two independent channels, <strong>Email</strong> and <strong>Phone</strong>. Each offers three modes: <em>Service</em> (PROLOOK service desk, pre-filled default &mdash; service@prolookstores.com / 888-776-5665), <em>Salesperson</em> (reveals a salesperson directory dropdown), or <em>Custom</em> (reveals a free-text input). The Salesperson dropdown and Custom input appear only when their mode is selected.</p></div>

    <h4 class="dx-margin-9">Epic F &mdash; Store Distribution Model (single-select, required) <span class="dx-background-7">UPDATED</span></h4>
    <div class="dx-flex-6"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Ship to Team Manager</strong> (badged FREE) &mdash; renamed from &ldquo;Group Coach Freight Sorting&rdquo;</mark> &mdash; orders sorted by roster name and shipped in bulk to the coach/director.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Direct-To-Home Residential Delivery</strong> &mdash; individual carrier rates, shipped to each buyer.</p></div>

    <h4 class="dx-margin-9">Epic G &mdash; Compliance &amp; Taxation <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-13">A single binary toggle plus conditionally-revealed fields, so tax-exempt dealers aren't burdened with extra inputs while every dealer explicitly chooses their configuration path. No automated nexus integrations &mdash; this provides basic regional protection only.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Collect Sales Tax</strong> (primary binary toggle) &mdash; the single entry point for tax configuration.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Off (tax-exempt path):</strong> Given the toggle is <strong>off</strong>, when store setup proceeds, then <strong>no additional tax inputs are shown</strong> and no tax is applied at checkout &mdash; keeping tax-exempt dealers unencumbered.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>On &mdash; conditional reveal:</strong> Given the toggle is turned <strong>on</strong>, when enabled, then it reveals a <strong>State dropdown</strong>, a <strong>Tax Rate field</strong>, and a <strong>mandatory liability-agreement checkbox</strong> (all present only while the toggle is on).</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Setting the rate:</strong> Given the toggle is on, when the dealer <strong>selects their state from the dropdown</strong>, then the system <strong>populates the flat Tax Rate field with that state's rate</strong>. The rate field is <strong>read-only</strong> &mdash; manual rate entry was removed; the state selection is the only way to set it.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Regional application:</strong> Given a configured flat rate, when buyers check out, then the tax is <strong>output exclusively to buyers in that designated region/state</strong> &mdash; giving dealers basic regional protection without automated nexus integration.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Liability gate:</strong> Given the toggle is on, when the dealer attempts to proceed, then the <strong>liability-agreement checkbox must be checked</strong> (required); <mark class="dx-background-4">a missing rate or unchecked agreement blocks Next with inline errors</mark>.</p></div>

    <h4 class="dx-margin-9">Epic H &mdash; Template pre-load &amp; break guard <span class="dx-background-7">NEW</span></h4>
    <div class="dx-flex-6"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Template banner:</strong> Given a store started from a saved template, then Basics opens with a &ldquo;Started from &hellip;&rdquo; banner summarizing the pre-loaded Store Type, Distribution Model, and product count.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Break guard:</strong> Given a still-linked template store, when the operator changes a template-defining option (Store Type, Distribution Format, or Distribution Model), then a confirmation modal warns the change unlinks the template. Confirming applies only that change and detaches the store (banner disappears); every other pre-loaded value stays, and further edits are free.</mark></p></div>

    <h2 class="dx-margin-5">METRICS &amp; SUCCESS CRITERIA</h2>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Wizard completion rate &gt;80%</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Median store setup under 10 min</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Slug-collision errors near zero</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Tax-config error rate near zero</p></div>

    <h2 class="dx-margin-5">DEPENDENCIES &amp; TECHNICAL CONSTRAINTS</h2>
    <div class="dx-background-8">
      <div class="dx-text-9">DEPENDENCY &amp; TECHNICAL CONSTRAINT</div>
      <p class="dx-margin-14">Requires shared internal team services (Team Database for logo/colors/sports/roster pull), slug uniqueness validation, a salesperson/contact directory, and scheduling persistence. <mark class="dx-background-9">The prototype uses a static state &rarr; flat-rate lookup in place of the planned live ZIP-based AutoTax third-party service; that integration remains an open dependency.</mark></p>
    </div>

  </div>

  <div v-if="page === 'allorders'" class="dx-background-1">

    <div class="dx-flex-3">
      <span class="dx-background-2">FEATURE</span>
      <h1 class="dx-margin-1">All-Stores Orders Page</h1>
    </div>

    <div class="dx-flex-4">
      <span class="dx-background-3">AUDIT UPDATE</span>
      <p class="dx-margin-2"><strong>July 16, 2026</strong> — this spec was audited against the current Team Stores Workspace prototype. <mark class="dx-background-4">Highlighted passages</mark> reflect updated or new behavior — most notably, <strong>pending orders no longer populate on this page</strong>; it is a single cross-store All Orders view. Sections without highlights were verified as still accurate.</p>
    </div>

    <div class="dx-border-1"></div>

    <h2 class="dx-margin-3">EXECUTIVE SUMMARY &amp; PROBLEM STATEMENT</h2>
    <div class="dx-grid-1">
      <div class="dx-background-5">
        <div class="dx-text-4">THE PROBLEM</div>
        <p class="dx-margin-4">The Overview's Orders KPI reports a single portfolio-wide count, but operators have <strong>no drill-down</strong> to act on it. To inspect orders today they must open each store's Orders tab one at a time — there is no single, cross-store view of every order.</p>
      </div>
      <div class="dx-background-6">
        <div class="dx-text-5">THE SOLUTION</div>
        <p class="dx-margin-4">A dedicated <strong>Orders page</strong> reached by clicking the <strong>Orders</strong> KPI card on the Overview. <mark class="dx-background-4">It aggregates rep-placed and fan orders across <em>all</em> stores into a single <strong>All Orders</strong> table — pending orders do not populate here; pending submission stays in each store's Orders tab</mark> — with a <strong>store identifier tag</strong> on every row so operators always know which store an order belongs to.</p>
      </div>
    </div>

    <h2 class="dx-margin-5">USER PERSONAS &amp; USE CASES</h2>
    <p class="dx-margin-6"><strong>Who is this for?</strong>&nbsp;&nbsp;Reps overseeing multiple stores who need a portfolio-wide fulfillment view, not a single store's.</p>
    <p class="dx-margin-4"><strong>Scenarios encountered</strong>&nbsp;&nbsp;Drilling from the Orders KPI into the full list; finding an order without first knowing which store it's in; checking production status / tracking across the whole portfolio; <mark class="dx-background-4">exporting portfolio-wide order data to CSV</mark>.</p>

    <h2 class="dx-margin-7">FUNCTIONAL REQUIREMENTS &amp; CORE WORKFLOWS</h2>

    <h3 class="dx-margin-15">User Stories</h3>
    <div class="dx-flex-6"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want to click the Orders KPI and see every order across all my stores, so that I can manage portfolio-wide fulfillment from one place.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want each order tagged with its store, so that I can attribute and locate orders when the list spans many stores.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want the full All Orders toolset — search, sort, filters, column control, selection, and CSV export — on the cross-store list, so that I can audit history at portfolio scale.</mark></p></div>

    <h4 class="dx-margin-12">Epic A — Entry point &amp; navigation context</h4>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Entry from KPI:</strong> Given the Overview, when the operator clicks the <strong>Orders</strong> KPI summary card, then they are navigated to the All-Stores Orders page.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Stays in Overview environment:</strong> Given the Orders page, when it renders, then the global header remains selected on Overview — the operator has <em>not</em> entered any individual store. A <strong>&ldquo;Back to overview&rdquo;</strong> breadcrumb returns to the dashboard, <mark class="dx-background-4">above the page title <strong>&ldquo;Orders&rdquo;</strong> and a subtitle counting the aggregated stores (&ldquo;Orders across all N stores&rdquo;)</mark>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Does not replace per-store Orders:</strong> Given a single store's manager, then its own Orders tab is unchanged — this page is an <em>additional</em>, portfolio-wide aggregation, not a replacement. <mark class="dx-background-4"><strong>Pending orders never populate here</strong> — the MOQ / shipping-group submission workflow lives exclusively in each store's Orders &rarr; Pending Orders sub-tab.</mark></p></div>

    <h4 class="dx-margin-9">Epic B — Page header &amp; controls <span class="dx-background-7">UPDATED</span></h4>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4">Given the page, when it renders, then it carries the shared <strong>All Orders experience</strong> toolbar — search, sort, filter, a date-range picker, a <strong>column-visibility</strong> control, row selection with a bulk bar (<strong>Export Selected</strong>), pagination, and a <strong>CSV Export</strong> — plus the <strong>Order Status Guide</strong>. There is no tab toggle: the page is a single All Orders view.</mark></p></div>

    <h4 class="dx-margin-12">Epic C — All Orders (cross-store table)</h4>
    <p class="dx-margin-10">A dense table of every <mark class="dx-background-4">rep-placed and fan</mark> order across all stores. Each row leads with product art and carries the columns in the data model below, plus the store tag (Epic D).</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Status badges:</strong> Given any row, then its <strong>Status</strong> renders as a colored badge — e.g. <strong>Artwork Production</strong> (amber), <strong>Shipped</strong> (blue), <strong>On Hold</strong> (red, with the entire row tinted red), <strong>Delivered</strong> (green).</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Tracking &amp; order links:</strong> Given a Shipped or Delivered row, then a <strong>tracking number</strong> link appears under the status; Factory Order # and Web Order # render as links.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Due/ship-date urgency:</strong> Given a due/ship date that is overdue or at risk, then it renders in <strong>red with an alert icon</strong>; an on-track delivered date may show an info icon.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — Order detail drawer:</strong> Given any row, when clicked, then the shared <strong>order detail drawer</strong> opens scoped to the order's owning store (Order View / Item View, production stepper — see the Order Management spec).</mark></p></div>

    <h4 class="dx-margin-9">Epic D — Store identifier tag <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-10">Because this view spans every store, each order must be attributable to its source store.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Store tag:</strong> Given a row, then a <strong>store identifier tag</strong> — <mark class="dx-background-4">a pill with a color-coded initials avatar and the store name, placed in a dedicated <strong>Store</strong> column immediately after Product</mark> — is shown, distinct from the Organization / Customer fields, so the order's owning store is unambiguous.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Store in search &amp; export:</strong> Given the store tags, then the toolbar search matches store names (alongside customer, order numbers, cart, and product), and the store name is included as a column in CSV exports.</mark></p></div>

    <h2 class="dx-margin-5">INFORMATION ARCHITECTURE — ALL ORDERS COLUMNS</h2>
    <div class="dx-border-2">
      <div class="dx-grid-2"><span>Field</span><span>Required</span><span>Notes</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Product</span><span>Required</span><span>Product thumbnail(s) + product name (e.g. Waist Cut, FB V-Neck Jersey).</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Store Tag</span><span>Required</span><span>Owning store identifier — <mark class="dx-background-4">initials-avatar pill + store name, in its own Store column after Product</mark>.</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Organization</span><span>Required</span><span>Org the order belongs to (e.g. Pleasant Grove Junior High).</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Factory Order #</span><span>Optional</span><span>Factory reference, rendered as a link.</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Web Order #</span><span>Required</span><span>Storefront order number, rendered as a link.</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Cart Name</span><span>Optional</span><span>Cart label (e.g. PG Junior Bears FB).</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Customer</span><span>Required</span><span>Ordering customer name <mark class="dx-background-4">(falls back to the rep for rep-placed orders)</mark>.</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Sport</span><span>Optional</span><span>Associated sport (e.g. Basketball).</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Quantity</span><span>Required</span><span>Integer line quantity.</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Shipping Group</span><span>Required</span><span>Factory / shipping group code (e.g. PMP).</span></div>
      <div class="dx-grid-3"><span class="dx-text-11">Due/Ship Date</span><span>Required</span><span>Date; rendered red + alert icon when overdue / at risk.</span></div>
      <div class="dx-grid-4"><span class="dx-text-11">Status</span><span>Required</span><span>Colored badge: Artwork Production, Shipped, On Hold, Delivered; tracking link when shipped/delivered.</span></div>
    </div>

    <h2 class="dx-margin-16">METRICS &amp; SUCCESS CRITERIA</h2>
    <div class="dx-flex-7"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Orders-KPI click-through into the page</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Time to locate an order when its store is unknown</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Cross-store CSV export usage (full and selected)</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Store-name search usage on the page</mark></p></div>

    <h2 class="dx-margin-17">DEPENDENCIES &amp; TECHNICAL CONSTRAINTS</h2>
    <div class="dx-background-8">
      <div class="dx-text-9">DEPENDENCY &amp; TECHNICAL CONSTRAINT</div>
      <p class="dx-margin-14">A portfolio-wide aggregation page branching from the Overview <strong class="dx-text-13">Orders KPI</strong>, rendered <strong class="dx-text-13">inside the Overview environment</strong> (no store context entered). <mark class="dx-background-10">It reuses the shared <strong class="dx-text-13">All Orders experience</strong> (toolbar, rich table, selection, pagination, column preferences, CSV export, status guide) and the shared <strong class="dx-text-13">order detail drawer</strong>, unscoped across the rep's entire portfolio — rep-placed and fan orders only. Pending orders and the MOQ submission workflow are <strong class="dx-text-13">excluded</strong>; they remain in each store's Orders tab.</mark> Each order must resolve its <strong class="dx-text-13">owning store</strong> to drive the store-identifier tag, store-name search, per-row drawer scoping, and the store column in CSV exports.</p>
    </div>

  </div>

  <div v-if="page === 'launch'" class="dx-background-1">

    <div class="dx-flex-3">
      <span class="dx-background-2">FEATURE</span>
      <h1 class="dx-margin-1">Launch &amp; Status Controls</h1>
    </div>

    <div class="dx-flex-4">
      <span class="dx-background-3">AUDIT UPDATE</span>
      <p class="dx-margin-2"><strong>July 16, 2026</strong> — this spec was audited against the current Team Stores Workspace prototype. <mark class="dx-background-4">Highlighted passages</mark> reflect updated or new behavior. Sections without highlights were verified as still accurate.</p>
    </div>

    <div class="dx-border-1"></div>

    <h2 class="dx-margin-3">EXECUTIVE SUMMARY &amp; PROBLEM STATEMENT</h2>
    <div class="dx-grid-1">
      <div class="dx-background-5">
        <div class="dx-text-4">THE PROBLEM</div>
        <p class="dx-margin-4">Reps need an explicit, reversible action to take a store live and to pause it.</p>
      </div>
      <div class="dx-background-6">
        <div class="dx-text-5">THE SOLUTION</div>
        <p class="dx-margin-4">Every new store begins as a <strong>draft</strong> so the rep can fully configure it before launching. A Launch control — <mark class="dx-background-4">gated on having at least one <strong>published</strong> product</mark> — flips the store live through a <mark class="dx-background-4">confirmation modal and a success modal (View Store / Stay In Editor)</mark>. After launch, the workspace header swaps to <mark class="dx-background-4">a <strong>Preview Store</strong> button (opens the live storefront) and a <strong>store menu</strong> with a <strong>Create Template</strong> action; status is surfaced on each dashboard store card, while the actionable pause/resume control lives on the Settings tab's Store Status card (Close / Re-open)</mark>.</p>
      </div>
    </div>

    <h2 class="dx-margin-5">USER PERSONAS &amp; USE CASES</h2>
    <p class="dx-margin-6"><strong>Who is this for?</strong>&nbsp;&nbsp;Store owners / reps</p>
    <p class="dx-margin-4"><strong>Scenarios encountered</strong>&nbsp;&nbsp;Going live after setup; <mark class="dx-background-4">previewing the live storefront from the workspace header; creating a reusable template from a proven store; checking a store's Active / On Hold / Draft state from its dashboard card</mark>; pausing a store; confirming a store is active.</p>

    <h2 class="dx-margin-7">FUNCTIONAL REQUIREMENTS &amp; CORE WORKFLOWS</h2>

    <h3 class="dx-margin-15">User Stories</h3>
    <div class="dx-flex-6"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want explicit launch and hold controls, so that I command exactly when buyers can order.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want to preview my live storefront and spin a reusable template off a launched store straight from the workspace header, so that I can verify what buyers see and reuse a proven setup.</mark></p></div>

    <h3 class="dx-margin-18">Acceptance Criteria</h3>
    <div class="dx-flex-6"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Draft on creation:</strong> Given a rep creates a new store, when it is created, then it starts as a <strong>draft</strong> — deliberately not live — so the rep can fully configure it before launching.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Gate — one published product:</strong> Given a draft store with zero <strong>published</strong> products, when the rep views the workspace header, then <strong>LAUNCH STORE</strong> is disabled with the tooltip &ldquo;Publish at least one product to launch your store.&rdquo; Basics completeness is enforced upstream by the creation wizard's per-step validation, and no roster gate applies at launch.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Launch confirmation modal:</strong> Given an enabled Launch control, when clicked, then a <strong>&ldquo;Launch Team Store&rdquo;</strong> modal confirms the consequences — all players and the team manager receive an email that the store was created and can purchase team goods, and the store can be put on hold at any time — with Cancel / Launch Team Store actions.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Launch:</strong> Given the confirmation, when the rep confirms, then the store goes active, <mark class="dx-background-4">a <strong>&ldquo;Your store is now live!&rdquo;</strong> success modal offers <strong>View Store</strong> or <strong>Stay In Editor</strong></mark>, and the onboarding milestone advances.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Live header controls:</strong> Given a launched store, when the workspace renders, then the LAUNCH STORE button is replaced by a <strong>Preview Store</strong> button that opens the live storefront (same behavior as the former View Store link) and a <strong>store menu</strong> whose single option, <strong>Create Template</strong>, spins a reusable store template off this store.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Status semantics:</strong> Given a launched store, then it can be <strong>Active</strong> or <strong>On Hold</strong> — On Hold suspends ordering (technically equivalent to a draft) but, unlike a never-launched draft, flips back to Active directly. <mark class="dx-background-4">Status changes confirm with toasts, and the actionable pause/resume control lives on the Settings tab's <strong>Store Status card</strong> (Close Store / Re-open Store — see the Store General Settings spec), not in the workspace header.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Status surfaces:</strong> Given the status state, then it is displayed <mark class="dx-background-4">as a <strong>Draft / Active / On Hold</strong> tag on each dashboard store card, and the Stores tab's Filter control offers <strong>Active</strong> and <strong>On Hold</strong> as filter values</mark>; changing status anywhere reflects everywhere.</p></div>

    <h2 class="dx-margin-16">METRICS &amp; SUCCESS CRITERIA</h2>
    <div class="dx-flex-7"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Launch success rate</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Accidental-launch reversals near zero</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Launches blocked by the published-product gate (and time to first publish)</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Storefront previews from the header; templates created from launched stores</mark></p></div>

    <h2 class="dx-margin-17">DEPENDENCIES &amp; TECHNICAL CONSTRAINTS</h2>
    <div class="dx-background-8">
      <div class="dx-text-9">DEPENDENCY &amp; TECHNICAL CONSTRAINT</div>
      <p class="dx-margin-14">Requires store status persistence (<strong class="dx-text-13">draft / active / on hold</strong>) and propagation to the storefront (open/closed behavior). <mark class="dx-background-10">The launch gate reads the catalog's <strong class="dx-text-13">publish state</strong> (&ge;1 published product); confirming launch triggers a <strong class="dx-text-13">notification send</strong> to all rostered players and the team manager and fires the onboarding-milestone event. The post-launch header requires a <strong class="dx-text-13">storefront preview route</strong> and a <strong class="dx-text-13">create-template flow</strong> seeded from the store's configuration. Status is a shared read model consumed by dashboard-card tags and the Stores-tab filter, so every surface stays in sync; the pause/resume write path lives on the Settings tab's Store Status card.</mark> Database updates.</p>
    </div>

  </div>

  <div v-if="page === 'reports'" class="dx-background-1">

    <div class="dx-flex-3">
      <span class="dx-background-2">FEATURE</span>
      <h1 class="dx-margin-1">Store Analytics (Reports Tab)</h1>
    </div>

    <div class="dx-flex-4">
      <span class="dx-background-3">AUDIT UPDATE</span>
      <p class="dx-margin-2"><strong>July 16, 2026</strong> — this spec was audited against the current Team Stores Workspace prototype. <mark class="dx-background-4">Highlighted passages</mark> reflect updated or new behavior — including the new Team Fundraising Report. Sections without highlights were verified as still accurate.</p>
    </div>

    <div class="dx-border-1"></div>

    <h2 class="dx-margin-3">EXECUTIVE SUMMARY &amp; PROBLEM STATEMENT</h2>
    <div class="dx-grid-1">
      <div class="dx-background-5">
        <div class="dx-text-4">THE PROBLEM</div>
        <p class="dx-margin-4">The platform's main Overview dashboard reports across <em>all</em> of a rep's stores. A rep managing a single team store has no equivalent, store-scoped read on how <em>that</em> store is performing — revenue, order volume, pending work, and fundraising — without mentally filtering the global view.</p>
      </div>
      <div class="dx-background-6">
        <div class="dx-text-5">THE SOLUTION</div>
        <p class="dx-margin-4">A <strong>Reports</strong> tab inside the store manager that mirrors the Overview dashboard's components, scoping every data point to the <strong>currently-viewed store</strong>: the same KPI cards and vertical bar chart, <mark class="dx-background-4">followed by a <strong>Fundraising Report</strong> — a date-ranged breakdown of fundraising collected, fees, and net, with a configurable PDF export — shown whenever Team Fundraising is enabled for the store</mark>.</p>
      </div>
    </div>

    <h2 class="dx-margin-5">USER PERSONAS &amp; USE CASES</h2>
    <p class="dx-margin-6"><strong>Who is this for?</strong>&nbsp;&nbsp;The store manager (rep) reviewing performance of the specific store they're in.</p>
    <p class="dx-margin-4"><strong>Scenarios encountered</strong>&nbsp;&nbsp;Checking a single store's team profit and order counts; watching team profit accrue over the window; <mark class="dx-background-4">reviewing fundraising collected vs. net after fees for a date range; downloading a fundraising PDF for the team; jumping from the Orders / Pending Orders KPI cards straight into the Orders tab</mark>.</p>

    <h2 class="dx-margin-7">FUNCTIONAL REQUIREMENTS &amp; CORE WORKFLOWS</h2>

    <h3 class="dx-margin-15">User Stories</h3>
    <div class="dx-flex-6"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want a per-store version of the Overview dashboard, so that I can read this store's performance without filtering the global view.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want a fundraising report showing what was collected, what fees came out, and the net amount, so that I can account to the team for their fundraising money.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want to export the fundraising figures as a configurable PDF, so that I can share or archive them.</mark></p></div>

    <h4 class="dx-margin-9">Epic A — Component parity with the Overview dashboard <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-10">The Reports tab reuses the Overview dashboard's visual layout, structure, and UI components — all data scoped to the current store. <mark class="dx-background-4">The page stacks: KPI row &rarr; full-width Team Profit chart &rarr; Fundraising Report. There is no separate header Export action — export lives on the Fundraising Report as <strong>Download PDF</strong>.</mark></p>

    <h4 class="dx-margin-9">Epic B — Top-row KPI summary cards (4) <span class="dx-background-7">MINOR UPDATE</span></h4>
    <p class="dx-margin-10">A horizontal row of <strong>four uniform KPI summary cards</strong> using the same card design as the Overview dashboard, each showing a value and a <strong>trend vs. last month</strong>.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Card 1 · Total Revenue</strong> — total dollar amount (e.g. <strong>$3,810</strong>) and percentage trend vs. last month (e.g. <strong>12.4% vs last month</strong>).</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Card 2 · Orders</strong> — total volume count of closed sales (e.g. <strong>83</strong>) and directional trend. <mark class="dx-background-4"><strong>NEW:</strong> the card is clickable and jumps to the Orders tab's All Orders view.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Card 3 · Pending Orders</strong> — count of active orders currently processing and trend. <mark class="dx-background-4"><strong>NEW:</strong> the card is clickable and jumps to the Orders tab's Pending Orders sub-tab.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Card 4 · Avg. Order Value</strong> — average amount spent per order/session (e.g. <strong>$46</strong>) and trend vs. last month.</p></div>

    <h4 class="dx-margin-9">Epic C — Team Profit chart <span class="dx-background-7">UPDATED</span></h4>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Team Profit chart:</strong> Given the Reports tab, then it implements the <strong>same vertical column bar chart</strong> used for revenue trends on the Overview dashboard — identical bar widths, gray axis baseline, and spacing — re-purposed to map <strong>team profit / margin returns over time</strong>, <mark class="dx-background-4">spanning the <strong>full content width</strong> below the KPI row</mark>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4">The <strong>Payouts tracker widget</strong> is not part of the Reports tab in the current build — payout status is covered by the cross-store Overview dashboard; the space below the chart is occupied by the Fundraising Report (Epic D).</mark></p></div>

    <h4 class="dx-margin-9">Epic D — Fundraising Report <span class="dx-background-7">NEW</span></h4>
    <p class="dx-margin-13"><mark class="dx-background-4">A full-width report card accounting for the store's team-fundraising money. It renders <strong>only when Team Fundraising is enabled</strong> for the store (Settings &rarr; Store Details); disabling fundraising hides the report entirely.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Date-range picker:</strong> the report header carries a range control with presets — <strong>This season</strong> (the store's open window), <strong>Last 7 days</strong>, <strong>Last 30 days</strong>, <strong>Year to date</strong> — that scope the figures.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Detailed breakdown:</strong> a line-item table lists <strong>Fundraising Collected</strong>, <strong>Platform Fees</strong>, <strong>Card Processing Fees</strong>, and the bolded <strong>Net Fundraising</strong> total, followed by an analytical sentence summarizing collected &rarr; fees &rarr; net across all orders to-date.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Scope note:</strong> a banner clarifies the report <strong>only includes price additions marked as &ldquo;Fundraising&rdquo;</strong> on the product edit page.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Configurable PDF export:</strong> <strong>Download PDF</strong> opens a <strong>Fundraising Report Settings</strong> modal — a summary-mode radio (<strong>Net Fundraising Summary</strong>, default, vs. <strong>Gross Total Summary</strong>) plus report-detail checkboxes (<strong>Detailed Breakdown</strong>, <strong>Selected Date Range</strong>, <strong>Include PDF Report Notes</strong>) — before generating the PDF.</mark></p></div>

    <h2 class="dx-margin-16">METRICS &amp; SUCCESS CRITERIA</h2>
    <div class="dx-flex-7"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Reports-tab engagement per store</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Fundraising PDF download usage</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Accuracy of store-scoped figures vs. source orders <mark class="dx-background-4">and fundraising line items</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">KPI-card click-through to the Orders tab</mark></p></div>

    <h2 class="dx-margin-17">DEPENDENCIES &amp; TECHNICAL CONSTRAINTS</h2>
    <div class="dx-background-8">
      <div class="dx-text-9">DEPENDENCY &amp; TECHNICAL CONSTRAINT</div>
      <p class="dx-margin-14">Reuses the Overview dashboard's <strong class="dx-text-13">KPI-card and vertical-bar-chart components</strong>, re-pointed at a single store rather than the rep's whole portfolio. Requires <strong class="dx-text-13">store-scoped aggregation</strong> (revenue, closed-order count, pending count, average order value, and month-over-month trends) and a <strong class="dx-text-13">team-profit time series</strong> for the chart, <mark class="dx-background-10">plus cross-tab navigation hooks so the Orders / Pending Orders KPI cards can deep-link into the Orders tab's sub-tabs.</mark> <mark class="dx-background-10">The <strong class="dx-text-13">Fundraising Report</strong> requires fundraising-flagged price-addition line items aggregated per order and date range, <strong class="dx-text-13">platform-fee and card-processing-fee</strong> calculations to derive net fundraising, gating on the store's <strong class="dx-text-13">Team Fundraising</strong> setting, and a <strong class="dx-text-13">PDF generation path</strong> honoring the settings modal (net vs. gross summary; optional breakdown, date range, and report notes).</mark> Shared internal order / analytics services.</p>
    </div>

  </div>

  <div v-if="page === 'settings'" class="dx-background-1">

    <div class="dx-flex-3">
      <span class="dx-background-2">FEATURE</span>
      <h1 class="dx-margin-1">Store General Settings (Settings Tab)</h1>
    </div>

    <div class="dx-flex-4">
      <span class="dx-background-3">AUDIT UPDATE</span>
      <p class="dx-margin-2"><strong>July 16, 2026</strong> — this spec was audited against the current Team Stores Workspace prototype. <mark class="dx-background-4">Highlighted passages</mark> reflect updated or new behavior — including the two-section Settings layout and the Team Manager &amp; Order Fulfillment Mapping. Sections without highlights were verified as still accurate.</p>
    </div>

    <div class="dx-border-1"></div>

    <h2 class="dx-margin-3">EXECUTIVE SUMMARY &amp; PROBLEM STATEMENT</h2>
    <div class="dx-grid-1">
      <div class="dx-background-5">
        <div class="dx-text-4">THE PROBLEM</div>
        <p class="dx-margin-4">The settings a rep chooses during store creation (name, web address, format, timeline, branding, contacts, fulfillment, tax) aren't final — names get corrected, dates shift, branding updates, contacts change. Without a place to revisit them, a rep would have to recreate a store to fix a setting.</p>
      </div>
      <div class="dx-background-6">
        <div class="dx-text-5">THE SOLUTION</div>
        <p class="dx-margin-4">A <strong>Settings</strong> tab inside the store manager where the rep edits and manages the store's general information after creation. <mark class="dx-background-4">The tab is split into two sections via a pill sub-nav — <strong>Store Settings</strong> (Store Details, Active Store Window, Store Status + Danger Zone) and <strong>Distribution &amp; Fulfillment</strong> (Store Distribution Model, League/Team Manager Information, and the Team Manager &amp; Order Fulfillment Mapping)</mark> — each card read-only with its own pencil-edit affordance opening a <strong>focused edit modal</strong>. Fields stay freely editable while the store is in <strong>draft mode</strong>; once launched, a (still-TBD) subset locks while the rest remain editable.</p>
      </div>
    </div>

    <h2 class="dx-margin-5">USER PERSONAS &amp; USE CASES</h2>
    <p class="dx-margin-6"><strong>Who is this for?</strong>&nbsp;&nbsp;The store manager (rep) editing and managing general store information after or as a store has been created.</p>
    <p class="dx-margin-4"><strong>Scenarios encountered</strong>&nbsp;&nbsp;Fixing a store name or web address before launch; extending a pop-up's closing deadline; swapping the imported team logo/colors; changing the point-of-contact from Service to a salesperson; <mark class="dx-background-4">toggling roster rules or team fundraising; assigning group/team managers for freight routing</mark>; switching the fulfillment model or tax mode while still in draft.</p>

    <h2 class="dx-margin-7">FUNCTIONAL REQUIREMENTS &amp; CORE WORKFLOWS</h2>

    <h3 class="dx-margin-15">User Stories</h3>
    <div class="dx-flex-6"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want a Settings tab to edit my store's general information, so that I can correct or update settings without recreating the store.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want each section edited in its own focused modal, so that I can update one area at a time without wading through every field.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want to reconnect the store to a different team, so that I can re-import the correct logo, colors, and sports if it was bound to the wrong team.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep running a League store that ships to team managers, I want to map a manager to every group or team, so that bulk freight is routed to the right person.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want to freely edit everything while the store is in draft, so that I can fully dial it in before going live.</p></div>

    <h4 class="dx-margin-9">Epic A — Two-section layout &amp; per-card edit modals <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-13"><mark class="dx-background-4">The Settings tab carries a pill sub-nav with two sections. <strong>Store Settings</strong> holds the Store Details card, the Active Store Window card, and the Store Status card (with the Danger Zone inside it). <strong>Distribution &amp; Fulfillment</strong> holds the Store Distribution Model card, the League/Team Manager Information card, and — for League stores shipping to team managers — the Team Manager &amp; Order Fulfillment Mapping.</mark> Each card is read-only with a pencil-edit affordance opening a focused modal; field types and conditional logic mirror <em>Step 1 — Basics</em> of the creation flow.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Store Details card &rarr; &ldquo;Edit Store Details&rdquo; modal.</strong> <mark class="dx-background-4">Read view shows Store Name, <strong>Store Type</strong> (Individual Team Store / League Store), Team Name, Sport, boxed <strong>Team Logo</strong> and <strong>Team Colors</strong>, plus in-card blocks for <strong>Roster Rules</strong> (Allow Duplicate Numbers), <strong>Team Fundraising</strong> (enabled/disabled), and the <strong>Store Point of Contact</strong> (Email + Phone channels). The modal edits Store Name, Team Name, <strong>Team Branding &amp; Sport</strong> (connect-to-team component, Team Logo drop zone, Team Colors, Sports multi-select), the <strong>Roster Rules</strong> and <strong>Team Fundraising</strong> toggles, <strong>Compliance &amp; Taxation</strong> (Collect Sales Tax toggle; when on, a State select that auto-fills the flat Tax Rate %), and the <strong>Store Point of Contact</strong>.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Store Distribution Model card &rarr; its own edit modal</strong> (Distribution &amp; Fulfillment section) — Ship to Team Manager (FREE) vs. Direct-To-Home Residential Delivery, shown with icon, badge, and helper copy. The distribution model is no longer edited inside the Store Details modal.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>League/Team Manager Information card &rarr; edit modal.</strong> <mark class="dx-background-4">Titled <strong>League Manager Information</strong> for League stores and <strong>Team Manager Information</strong> for single-team stores. Read view shows Name, Street Address (street, city, state, ZIP), Phone Number, Email, and <strong>Contact Preference</strong> (Email/Phone chips). The <strong>Store Point of Contact</strong> now lives in the Store Details card/modal instead of here.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Active Store Window card &rarr; &ldquo;Edit Store Schedule&rdquo; modal</strong> (see Epic E). <strong>Store Status card &rarr; Close / Re-open Store</strong> (Epic D) <mark class="dx-background-4">with the <strong>Danger Zone &rarr; Archive Store</strong> inside the same card</mark> (Epic C).</p></div>

    <h4 class="dx-margin-12">Epic A1 — Connect-to-Team component</h4>
    <p class="dx-margin-10">The <strong>Edit Store Details</strong> modal carries a <strong>connect-to-team</strong> component under <em>Team Branding &amp; Sport</em>, letting the rep bind or re-bind the store to a team profile and pull its official branding.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Connected state:</strong> Given a store bound to a team, when the modal opens, then a banner reads <strong>&ldquo;Connected — [Team Name]&rdquo;</strong> noting the official logo, colors, and sports were imported, with a <strong>Change Team</strong> action <mark class="dx-background-4">(unbound stores show &ldquo;Import Team Profile&rdquo; with a <strong>Connect to Team</strong> action)</mark>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Reconnect / switch:</strong> Given the connected banner, when the rep clicks <strong>Change Team</strong>, then they can reconnect to a different team profile via the team-database picker and the Team Logo, Team Colors, and Sports <strong>re-import</strong> from the newly connected team.</p></div>

    <h4 class="dx-margin-9">Epic A2 — Store Point of Contact <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-10"><mark class="dx-background-4">The <strong>Store Point of Contact</strong> block lives in the <strong>Store Details card</strong> (read view) and is edited in the <strong>Edit Store Details</strong> modal — not the Team Manager modal.</mark> It sets the contact info shown in the storefront footer.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Email channel:</strong> Given the block, then one primary email is selected from <strong>Service Email</strong>, <strong>Salesperson Email</strong>, or <strong>Custom Email</strong>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Phone channel:</strong> Given the block, then one primary phone is selected from <strong>Service Phone</strong>, <strong>Salesperson Phone</strong>, or <strong>Custom Phone</strong>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Storefront display:</strong> Given selected channels, then they are surfaced as the buyer-facing contact in the storefront footer.</p></div>

    <h4 class="dx-margin-9">Epic A3 — Team Manager &amp; Order Fulfillment Mapping <span class="dx-background-7">NEW</span></h4>
    <p class="dx-margin-13"><mark class="dx-background-4">Shown only for <strong>League stores</strong> whose distribution model is <strong>Ship to Team Manager</strong>. Mirrors the Rosters tab's group/roster structure live and maps a freight recipient to every shipping container.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Per-group mode:</strong> each roster group routes to the <strong>league manager</strong>, a single <strong>group manager</strong>, or <strong>individual team managers</strong> (with per-team override entries). Manager records collect First/Last Name, Email, 10-digit Phone, and Address — the address is required for order fulfillment.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Submission gate:</strong> incomplete manager assignments block pending-order submission (see the Order Management spec) — the header shows &ldquo;n group &middot; m team&rdquo; assignment counts, and jump-ins from the Rosters tab auto-open the right group (auto-switching it to individual-teams mode when a specific team was targeted).</mark></p></div>

    <h4 class="dx-margin-9">Epic B — Edit permissions by store state <span class="dx-inline-block-1">TBD</span></h4>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Draft — fully editable:</strong> Given a store in <strong>draft mode</strong> (created but not yet launched), when the rep opens the Settings tab, then <strong>all</strong> store settings and information can be edited/changed.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Launched — partial lock TBD:</strong> Given a <strong>launched</strong> store, when the rep opens the Settings tab, then a subset of fields becomes non-editable while the rest stay editable. <strong>OPEN — to be determined:</strong> the exact fields that lock after launch are <em>TBD</em> and must be defined before build.</p></div>

    <h4 class="dx-margin-9">Epic C — Store archiving <span class="dx-background-7">MINOR UPDATE</span></h4>
    <p class="dx-margin-10">There is <strong>no store deletion</strong>. Instead, the <strong>rep who owns the store</strong> can <strong>archive</strong> it <mark class="dx-background-4">from the Danger Zone inside the Store Status card (hidden for manager-role users)</mark>. Archiving shuts the store down while preserving it as a historical record — nothing is destroyed.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Confirmation:</strong> Given Archive Store, when clicked, then a confirmation modal <mark class="dx-background-4">lists the consequences — hides the storefront from all buyers immediately, stops all new orders and closes any active ordering window, and removes the store from the active list — noting order history and reports are retained and the action <strong>can only be undone by support</strong></mark>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Storefront shutdown:</strong> Given the store is archived, when a guest visits the <strong>public storefront URL</strong>, then it is <strong>completely shut down</strong> and routes them to a neutral <em>&ldquo;This store is closed&rdquo;</em> landing screen.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Read-only historical record:</strong> Given the store is archived, when the rep opens the backend management dashboard, then it is <strong>transitioned into a read-only historical record</strong> (orders, roster, products, and settings remain viewable but no longer editable) <mark class="dx-background-4">— the Store Status card shows an <strong>Archived</strong> pill and the close/archive actions disappear</mark>.</p></div>

    <h4 class="dx-margin-12">Epic D — Store closing</h4>
    <p class="dx-margin-10"><strong>Closing is distinct from archiving</strong> — both shut the storefront, but closing is <strong>reversible</strong> while archiving is not (support-only undo). A closed store can be re-opened at any time and keeps a <strong>fully editable</strong> management workspace.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Triggers — manual or scheduled:</strong> Given a store, when the rep <strong>manually closes</strong> it <mark class="dx-background-4">(Close Store on the Store Status card, with a confirmation modal)</mark>, OR when its configured <strong>close date</strong> is reached, then the store enters the <strong>closed</strong> state.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Storefront locked:</strong> Given a closed store, when an end-user visits the storefront, then it is <strong>locked</strong> and they see a <em>&ldquo;This store is closed&rdquo;</em> landing page (no shopping/checkout).</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Full management access retained:</strong> Given a closed store, when the rep/owner opens the Manage-Store Workspace, then they retain <strong>full access</strong> to manage the store (products, roster, orders, settings remain editable — unlike archiving).</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Manual re-open to publish changes:</strong> Given a closed store with edits made in the workspace, when the rep wants those changes live, then they must <strong>manually re-open the store</strong> <mark class="dx-background-4">(Re-open Store on the Store Status card)</mark> — changes are <strong>not reflected on the storefront until the store is re-opened</strong>.</p></div>

    <h4 class="dx-margin-9">Epic E — Active Store Window card &amp; Edit Store Schedule <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-10"><mark class="dx-background-4">The card renders for <strong>every</strong> store: pop-up stores with a set window get the full progress treatment, while always-on stores show an <strong>&ldquo;Always open&rdquo;</strong> pill and a note that the store stays open until closed manually.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Total raised:</strong> Given the card, then it shows the <strong>total $ amount raised</strong> during the window <mark class="dx-background-4">alongside the team avatar and name</mark>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Progress bar &amp; days left:</strong> Given a set window, then a <strong>progress bar</strong> visualizes progress between the open and close dates with a <strong>&ldquo;days left&rdquo; pill</strong> <mark class="dx-background-4">that turns urgent (red) within the final 7 days and shows &ldquo;Closed&rdquo; once the store is closed</mark>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Edit Store Schedule modal:</strong> Given the card's edit affordance, when opened, then a <strong>Store Schedule</strong> toggle offers <strong>Set window</strong> vs. <strong>Always open</strong>; choosing <strong>Set window</strong> reveals <strong>Opens</strong> and <strong>Closes</strong> date pickers defining the range during which the store accepts orders.</p></div>

    <h2 class="dx-margin-16">METRICS &amp; SUCCESS CRITERIA</h2>
    <div class="dx-flex-7"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Store edits made without recreating a store</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Setting-change error rate near zero</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Post-launch edit attempts blocked on locked fields (once defined)</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Scheduled vs. manual closures; re-open rate</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Total raised per pop-up window; orders in final days</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Archived stores retained as read-only records</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Manager-mapping completeness for Ship-to-Team-Manager League stores (freight-gate readiness)</mark></p></div>

    <h2 class="dx-margin-17">DEPENDENCIES &amp; TECHNICAL CONSTRAINTS</h2>
    <div class="dx-background-8">
      <div class="dx-text-9">DEPENDENCY &amp; TECHNICAL CONSTRAINT</div>
      <p class="dx-margin-14">Reuses the entire <strong class="dx-text-13">Step 1 — Basics</strong> field set and validation (Team Database pull for logo/colors/sports, salesperson/contact directory, scheduling persistence, and the <strong class="dx-text-13">Collect Sales Tax</strong> toggle with its state&rarr;flat-rate lookup and liability agreement), split across <mark class="dx-background-10">per-card edit modals (Store Details, Store Distribution Model, League/Team Manager Information, Edit Store Schedule) under a <strong class="dx-text-13">two-section Settings layout</strong>. The <strong class="dx-text-13">Edit Store Details</strong> modal owns Team Branding &amp; Sport (connect-to-team re-binding with branding re-import), the <strong class="dx-text-13">Roster Rules</strong> and <strong class="dx-text-13">Team Fundraising</strong> toggles (the fundraising flag also gates the Fundraising Report under Reports and duplicate-number enforcement in the Roster tab), <strong class="dx-text-13">Compliance &amp; Taxation</strong>, and the <strong class="dx-text-13">Store Point of Contact</strong> — contact channels are modeled on the store, while the manager card holds the league/team manager's own name, address, phone, email, and contact preference.</mark> <mark class="dx-background-10">The <strong class="dx-text-13">Team Manager &amp; Order Fulfillment Mapping</strong> requires the shared roster-org state (groups / standalone rosters mirrored live with the Rosters tab), per-group fulfillment modes, manager records with required addresses, and the freight gate consumed by pending-order submission.</mark> Adds a <strong class="dx-text-13">store-state-aware edit-permission layer</strong>: in <strong class="dx-text-13">draft</strong> every field is writable; once <strong class="dx-text-13">launched</strong>, a <strong class="dx-text-13">TBD subset of fields is locked</strong> (the lock list must be finalized before build). <strong class="dx-text-13">Archiving</strong> requires an owner-scoped state transition that disables the public storefront route (serving a neutral &ldquo;store closed&rdquo; screen) and flips the management dashboard to read-only while retaining all records — <mark class="dx-background-10">undoable only by support</mark>. <strong class="dx-text-13">Closing</strong> is a separate <strong class="dx-text-13">reversible</strong> state (manual or triggered by the scheduled close date) that locks the storefront behind a &ldquo;This store is closed&rdquo; page while keeping the workspace fully editable; storefront changes only go live on a manual re-open. The <strong class="dx-text-13">Active Store Window card</strong> + <strong class="dx-text-13">Edit Store Schedule</strong> modal require an aggregate of <strong class="dx-text-13">order revenue raised during the window</strong> and a <strong class="dx-text-13">countdown</strong> derived from the store's open/close dates <mark class="dx-background-10">(rendered for always-on stores as an &ldquo;Always open&rdquo; state)</mark>. Database updates + shared internal team / tax services.</p>
    </div>

  </div>

  <div v-if="page === 'roster'" class="dx-background-1">

    <div class="dx-flex-3">
      <span class="dx-background-2">FEATURE</span>
      <h1 class="dx-margin-1">Roster Management (Roster Tab)</h1>
    </div>

    <div class="dx-flex-4">
      <span class="dx-background-3">AUDIT UPDATE</span>
      <p class="dx-margin-2"><strong>July 16, 2026</strong> — this spec was audited against the current Team Stores Workspace prototype. <mark class="dx-background-4">Highlighted passages</mark> reflect updated or new behavior — including the multi-roster League store structure. Sections without highlights were verified as still accurate.</p>
    </div>

    <div class="dx-border-1"></div>

    <h2 class="dx-margin-3">EXECUTIVE SUMMARY &amp; PROBLEM STATEMENT</h2>
    <div class="dx-grid-1">
      <div class="dx-background-5">
        <div class="dx-text-4">THE PROBLEM</div>
        <p class="dx-margin-4">The storefront's roster matching and pre-filled personalization depend on an accurate roster, which changes during a season. Without a populated roster there is no secure verification gate for team-required and team-supplied items at parent checkout.</p>
      </div>
      <div class="dx-background-6">
        <div class="dx-text-5">THE SOLUTION</div>
        <p class="dx-margin-4">A dedicated <strong>Roster tab</strong> inside the Team Store platform that lets store managers (coaches or sales reps) populate — or pre-populate before going live — the store's roster. <mark class="dx-background-4">In League (Multi-Team Hub) stores the tab organizes people into <strong>roster groups</strong> (city/club branding) containing <strong>rosters</strong> (teams/divisions), plus standalone rosters — the same structure that drives product roster-assignment and pending-order shipping containers.</mark> This powers email-to-roster matching, pre-filled names/numbers on the storefront, and the secure verification gate during the parent checkout flow.</p>
      </div>
    </div>

    <h2 class="dx-margin-5">USER PERSONAS &amp; USE CASES</h2>
    <p class="dx-margin-6"><strong>Who is this for?</strong>&nbsp;&nbsp;Reps, team managers</p>
    <p class="dx-margin-4"><strong>Scenarios encountered</strong>&nbsp;&nbsp;Pre-populating a roster before launch; <mark class="dx-background-4">organizing a league into roster groups and standalone rosters; assigning group/team managers for order fulfillment</mark>; adding a small team or late player one-by-one; importing a large roster via CSV; <mark class="dx-background-4">emailing a blank roster template to team managers to fill in; sharing the team store link with selected players</mark>; correcting a player's details or jersey number; removing a player and releasing their number back into the pool.</p>

    <h2 class="dx-margin-5">ROSTER RECORD SCHEMA</h2>
    <div class="dx-border-2">
      <div class="dx-grid-5"><span>Field</span><span>Required</span><span>Type / Validation</span><span>Notes</span></div>
      <div class="dx-grid-6"><span class="dx-text-11">First Name</span><span>Required</span><span>String, max 50 characters</span><span></span></div>
      <div class="dx-grid-6"><span class="dx-text-11">Last Name</span><span>Required</span><span>String, max 50 characters</span><span></span></div>
      <div class="dx-grid-6"><span class="dx-text-11">Jersey Number</span><span>Optional</span><span>Integer, 00&ndash;99</span><span>Must be unique on the active roster; <mark class="dx-background-4">2-digit numeric input with real-time conflict checking</mark>.</span></div>
      <div class="dx-grid-6"><span class="dx-text-11">Name on Jersey</span><span>Optional</span><span>String, max 15 characters</span><span>Converted to UPPERCASE dynamically.</span></div>
      <div class="dx-grid-6"><span class="dx-text-11">Contact Email</span><span>Required</span><span>Valid email format</span><span>Used for parent/guardian communication and roster matching.</span></div>
      <div class="dx-grid-6"><span class="dx-text-11">Contact Phone</span><span><mark class="dx-background-4">Optional</mark></span><span>Validated to a 10-digit numeric format</span><span><mark class="dx-background-4">Validated only when provided — a record saves without a phone number.</mark></span></div>
      <div class="dx-grid-6"><span class="dx-text-11">Player Shipping Address <span class="dx-inline-block-2">Conditional</span></span><span>Optional</span><span>Street, city, state, ZIP; validated against a map service on the backend</span><span>Present only when the store's fulfillment is <strong>Direct to Home Delivery</strong>. Optional for the rep — if left blank, the parent/player supplies it at storefront checkout and it writes back onto the roster. Not collected for other fulfillment models.</span></div>
      <div class="dx-grid-7"><span class="dx-text-11"><mark class="dx-background-4">Associated Emails</mark> <span class="dx-inline-block-3">New</span></span><span>Optional</span><span>List of valid emails</span><span><mark class="dx-background-4">Additional parent/guardian emails linked to the record; included in share-link recipient pools alongside the primary contact email.</mark></span></div>
    </div>

    <h2 class="dx-margin-7">FUNCTIONAL REQUIREMENTS &amp; CORE WORKFLOWS</h2>

    <h3 class="dx-margin-15">User Stories</h3>
    <div class="dx-flex-6"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep running a League store, I want to organize players into roster groups and rosters that mirror my league's real structure, so that branding, product assignment, and order shipping all follow the same architecture.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep or team manager, I want to add a player to the roster manually, so that I can quickly input a small team or make singular late adjustments.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep or team manager, I want to download a template, populate it, and re-upload it, so that I can quickly import a large roster of players.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want to email the roster template to my team managers and share the team store link with selected players, so that roster-building and buying can start without me doing the data entry.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep or team manager, I want to edit any field of an existing player's record, so that I can correct spelling or update contact details.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep or team manager, I want to remove a player from the active roster, so that their jersey number is released back into the pool of available numbers.</p></div>

    <h4 class="dx-margin-9">Epic 0 — League structure: roster groups &amp; standalone rosters <span class="dx-background-7">NEW</span></h4>
    <p class="dx-margin-13"><mark class="dx-background-4">In a League (Multi-Team Hub) store the Roster tab organizes people into <strong>roster groups</strong> — e.g. a city or club, carrying one set of branding (name, color, sport) — which contain <strong>rosters</strong> (the individual teams / age divisions). Rosters may also live <strong>standalone</strong>, outside any group. Every roster must have a name. This structure is shared platform-wide: product roster-assignment (Products tab) and pending-order shipping containers (Orders tab) key off it.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Home view:</strong> Given a League store, when the Roster tab opens, then it shows a stats header (groups &middot; rosters &middot; players), a grid of roster-group cards, a standalone-rosters list, and <strong>New Roster</strong> / <strong>New Roster Group</strong> actions.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Single-Team Locker:</strong> Given a Single-Team store, then no grouping UI is shown — the Roster tab drops straight into the one roster's player table.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Create / edit / delete:</strong> groups are created with a name and brand color and edited in a modal (including fulfillment-manager mode); rosters can be added to a group or standalone, renamed, and deleted with confirmation. <strong>Deleting a group keeps its rosters</strong> — they become standalone rosters, dropping the group's branding.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Drill-in:</strong> opening a group lists its rosters; opening a roster shows breadcrumbs and a branded banner (group color, division avatar) above the player table. Each group/roster carries a deterministic, human-readable <strong>team code</strong> (e.g. RT47A).</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Fulfillment mapping:</strong> each group routes orders to the <strong>league manager</strong>, a <strong>group manager</strong>, or <strong>individual team managers</strong> (configured in Settings &rarr; Team Manager &amp; Freight Mapping). Group and roster views surface an <strong>Order Fulfillment strip</strong> showing the effective manager or an &ldquo;Not assigned&rdquo; state with a Manage-in-Settings link — unassigned managers gate pending-order submission (see the Orders spec).</mark></p></div>

    <h4 class="dx-margin-9">Epic 1 — Filling the roster <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-10"><strong>Add manually (1-by-1).</strong> <mark class="dx-background-4">An <strong>inline row</strong> at the foot of the player table (&ldquo;Add Player&rdquo;) containing all player data fields.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given the add row, when it opens, then it contains all player data fields from the schema above <mark class="dx-background-4">(the address field appears only for Direct-to-Home stores)</mark>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Real-time duplicate validation:</strong> Given the entered <strong>Jersey Number</strong> already exists on the active roster, when the field is evaluated, then an inline error is thrown: <em>&ldquo;Number [X] is already assigned to [Player Name].&rdquo;</em></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given a valid record, when I <mark class="dx-background-4">confirm the row (green check)</mark>, then the record is added to the roster table instantly.</p></div>
    <p class="dx-margin-19"><strong>Roster data import (batch CSV).</strong></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given the <mark class="dx-background-4"><strong>Upload Roster</strong> modal, when it opens, then it offers a drag-and-drop / click-to-browse zone and a <strong>&ldquo;Download CSV template&rdquo;</strong> link</mark> — a structured .csv skeleton with headers matching the data model.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Per-row validation with skip semantics:</strong> Given an uploaded file, when the parse engine validates rows, then errors are reported per row and cell (e.g. <em>&ldquo;Row 12: Invalid email format&rdquo;</em>, <em>&ldquo;Row 4: Duplicate jersey number 8 (also Row 2)&rdquo;</em>); invalid rows are <strong>skipped</strong> (&ldquo;n rows skipped — fix and re-upload&rdquo;) while valid rows import, with a preview table and valid/skipped counts before confirming.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — Share Roster Template:</strong> a standalone flow emails the blank roster template (prolook_roster_template.csv) to team managers so they can fill in player details and return it for import; the message is pre-drafted and signed by the logged-in rep.</mark></p></div>

    <h4 class="dx-margin-9">Epic 2 — Managing &amp; editing player records <span class="dx-background-7">UPDATED</span></h4>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Edit:</strong> Given a player row, when I open its <mark class="dx-background-4"><strong>3-dot row menu</strong> and choose Edit, then a <strong>side drawer</strong> opens</mark> pre-populated with the player's current details; a jersey-number change that collides with another active player is still blocked with the inline error.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Delete:</strong> <mark class="dx-background-4">a single player is removed from the row menu instantly; <strong>bulk delete</strong> — via row checkboxes and the selection bar — shows a confirmation modal before removing the selected players.</mark> Removed jersey numbers are freed back into the available pool.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — Share Team Store Link:</strong> the row menu copies a per-player store invite link; selecting multiple players surfaces a bulk <strong>Share Team Store Link</strong> modal with recipients pre-filled from the selected players' contact + associated emails.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — Team Gear column:</strong> each row shows the player's team-gear completion (&ldquo;n/m team gear items&rdquo;) and opens their gear drawer — ordered items vs. missing required gear, with Send Reminder (see the Orders spec).</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Sorting:</strong> a toolbar sorts the table by Name (A&ndash;Z / Z&ndash;A) or Number (low&rarr;high / high&rarr;low), with a live player count.</mark></p></div>

    <h4 class="dx-margin-9">Epic 3 — Direct-to-Home Delivery: player shipping address <span class="dx-background-7">MINOR UPDATE</span></h4>
    <p class="dx-margin-10">Applies <strong>only when the store's fulfillment is Direct to Home Delivery</strong> (chosen in Step 1 — Basics). In this scenario each player needs a shipping destination, but the rep is not required to know it up front.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Conditional field &amp; column:</strong> Given the store uses <strong>Direct to Home Delivery</strong>, when the roster tab renders, then the add/edit form exposes a <strong>Player Shipping Address</strong> input and the roster table shows an additional <em>Player Address</em> column. For all other fulfillment models the field and column are <strong>not shown</strong>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Optional entry:</strong> Given the address field, then it is <strong>optional</strong> for the rep — the record can be saved without it (mirrors Name on Jersey).</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Map-service validation:</strong> Given a rep enters an address, when the record is saved, then the address is <strong>validated against a map service on the backend</strong> before it is accepted <mark class="dx-background-4">— an inline &ldquo;Verifying address with map service&hellip;&rdquo; state shows during the check, and a failed check offers a retry-or-leave-blank error</mark>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Checkout write-back:</strong> Given the rep left the address blank, when the parent/player enters their shipping address at storefront checkout, then that address writes back onto the roster and is reflected in the <em>Player Address</em> column <mark class="dx-background-4">with a &ldquo;From checkout&rdquo; badge; blank addresses show an &ldquo;Awaiting checkout&rdquo; placeholder</mark>.</p></div>

    <h2 class="dx-margin-16">METRICS &amp; SUCCESS CRITERIA</h2>
    <div class="dx-flex-7"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Roster-match success rate on the storefront &gt;90%</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Roster edit&rarr;storefront latency</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">CSV import success rate; rows <mark class="dx-background-4">skipped</mark> per upload</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Manual add &rarr; save completion without duplicate-number errors</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Roster fully populated before launch (verification-gate readiness)</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Manager assignment completeness per group (freight-gate readiness for pending-order submission)</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Share-link &rarr; player/parent account &amp; order conversion</mark></p></div>

    <h2 class="dx-margin-17">DEPENDENCIES &amp; TECHNICAL CONSTRAINTS</h2>
    <div class="dx-background-8">
      <div class="dx-text-9">DEPENDENCY &amp; TECHNICAL CONSTRAINT</div>
      <p class="dx-margin-14">Requires genuine team-database integration: roster sync, email matching, and member/role management. <mark class="dx-background-10">The <strong class="dx-text-13">roster-group / standalone-roster architecture</strong> must be persisted as shared platform state — product roster-assignment (Products tab), pending-order shipping containers (Orders tab), and the Settings manager mapping all read the same structure, and group deletion must re-home rosters as standalone rather than deleting them. <strong class="dx-text-13">Manager mapping</strong> needs per-group fulfillment modes (league / group / individual teams), manager records (name, email, 10-digit phone, address), and backend <strong class="dx-text-13">address verification</strong> shared with the freight gate.</mark> Field-level validation must enforce the schema (string max-lengths, jersey integer <strong class="dx-text-13">0&ndash;99</strong>, valid email, <mark class="dx-background-10">10-digit phone <strong class="dx-text-13">when provided</strong></mark>) with <strong class="dx-text-13">real-time uniqueness checks</strong> on jersey number. The batch path needs a <strong class="dx-text-13">CSV template generator</strong> and a parse/validation engine returning <strong class="dx-text-13">per-row / per-cell</strong> error reporting <mark class="dx-background-10">with skip-and-import semantics (invalid rows skipped, valid rows imported) and an import preview</mark>. Deleting a record must release its jersey number back into the available pool. <mark class="dx-background-10">Sharing requires an email channel for the roster template and store-link sends, per-player invite-link generation, and an <strong class="dx-text-13">associated-emails</strong> join for recipient pools; the Team Gear column requires the same roster&harr;order join used by the Roster-tab gear drawers.</mark> Shared internal team services + database updates.</p>
    </div>

  </div>

  <div v-if="page === 'orders'" class="dx-background-1">

    <div class="dx-flex-3">
      <span class="dx-background-2">FEATURE</span>
      <h1 class="dx-margin-1">Order Management (Orders Tab)</h1>
    </div>

    <div class="dx-flex-4">
      <span class="dx-background-3">AUDIT UPDATE</span>
      <p class="dx-margin-2"><strong>July 16, 2026</strong> — this spec was audited against the current Team Stores Workspace prototype. <mark class="dx-background-4">Highlighted passages</mark> reflect updated or new behavior. Sections without highlights were verified as still accurate.</p>
    </div>

    <div class="dx-border-1"></div>

    <h2 class="dx-margin-3">EXECUTIVE SUMMARY &amp; PROBLEM STATEMENT</h2>
    <div class="dx-grid-1">
      <div class="dx-background-5">
        <div class="dx-text-4">THE PROBLEM</div>
        <p class="dx-margin-4">A rep running a team store has orders coming from three directions — their own rep-placed orders, individual player orders for team-required/supplied gear, and fan orders — and no single place to see them. Two operational realities make this acute: most manufacturers enforce <strong>minimum order quantities (MOQs)</strong>, so submitting too early incurs large fees; and reps must know <strong>which rostered players are still missing required gear</strong> before deadlines.</p>
      </div>
      <div class="dx-background-6">
        <div class="dx-text-5">THE SOLUTION</div>
        <p class="dx-margin-4">An <strong>Orders</strong> tab inside the store manager that consolidates order activity into <mark class="dx-background-4"><strong>two sub-tabs</strong> — <strong>All Orders</strong> and <strong>Pending Orders</strong></mark>. Pending Orders is built around the MOQ workflow (let orders pile up, then submit in batches with the minimum-quantity fee surfaced); <mark class="dx-background-4">the per-player ordered-vs-missing view lives in the <strong>Roster tab</strong> as a player drawer</mark>. Any order expands into a side-drawer order detail.</p>
      </div>
    </div>

    <h2 class="dx-margin-5">USER PERSONAS &amp; USE CASES</h2>
    <p class="dx-margin-6"><strong>Who is this for?</strong>&nbsp;&nbsp;The store manager (rep) viewing and managing all orders in their team store — their own orders, player orders, and fan orders.</p>
    <p class="dx-margin-4"><strong>Scenarios encountered</strong>&nbsp;&nbsp;Letting pending orders accumulate to hit a factory MOQ before submitting; <mark class="dx-background-4">submitting a shipping group / selected / all pending orders</mark>; submitting below MOQ with the <mark class="dx-background-4">minimum-quantity fee itemized in the review modal</mark>; entering PO payment + shipping and reviewing items before final submit; <mark class="dx-background-4">opening a player's drawer in the Roster tab to spot missing required gear and send a reminder</mark>; opening any order to inspect its full detail.</p>

    <h2 class="dx-margin-7">FUNCTIONAL REQUIREMENTS &amp; CORE WORKFLOWS</h2>

    <h3 class="dx-margin-15">User Stories</h3>
    <div class="dx-flex-6"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want every order in my store — mine, players', and fans' — manageable from one Orders tab, so that I can manage fulfillment from a single place.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want to let pending orders accumulate and submit them in batches, so that I hit factory MOQs and avoid below-minimum fees.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want each shipping group's progress to MOQ and the exact fee for submitting short surfaced up front and itemized at review, so that I never incur a fee by accident.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want a per-player view of ordered vs. missing required gear in the Roster tab, so that I can quickly chase down players who haven't ordered.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want to expand any order into a detail drawer, so that I can inspect items, status, pricing, and shipping.</p></div>

    <h4 class="dx-margin-9">Epic A — Orders tab &amp; sub-tabs <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-10"><mark class="dx-background-4">The Orders page presents <strong>two sub-tabs</strong>: <strong>All Orders</strong> (default) and <strong>Pending Orders</strong>, which carries a live count badge. There is no Player Orders sub-tab — per-player order tracking lives in the Roster tab (Epic C).</mark> A search bar (by name, email, or order number) filters within the active sub-tab.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>All Orders (default):</strong> Given the Orders tab, when it opens, then <strong>All Orders</strong> is shown by default, consolidating <mark class="dx-background-4">the rep's own orders and fan orders into one view, with each row badged by origin (<strong>My Order</strong> / <strong>Fan</strong>). Pending orders appear only in the Pending sub-tab.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — All Orders toolbar &amp; table:</strong> the view carries search, sort, filter, a date-range picker, a <strong>column-visibility</strong> control, row selection with a bulk bar (<strong>Export Selected</strong>), pagination, and a <strong>CSV Export</strong>. An <strong>Order Status Guide</strong> explains each lifecycle stage, and the factory-order-number link opens the detail drawer directly in Order View.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Pending Orders:</strong> Given the Pending sub-tab, then it lists orders that have been <strong>placed in the storefront but not yet approved by the rep and sent to the factory</strong>.</p></div>

    <h4 class="dx-margin-9">Epic B — Pending Orders &amp; MOQ submission <span class="dx-text-14">High-impact</span> <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-13"><mark class="dx-background-4">Pending orders are grouped into containers that <strong>mirror the store's roster architecture</strong>: League stores render one container per roster group plus one per standalone roster; Single-Team stores get a single container. Each container header shows the team code and rosters, its <strong>shipping destination</strong> (league / group / team managers), and — when below minimum — a <strong>minimum-quantity progress ring</strong> with the % to MOQ and an info tooltip stating the fee that applies if submitted short.</mark> This workflow matters because reps deliberately let orders pile up until they hit MOQ to avoid large below-minimum fees.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Selection &amp; submit scope:</strong> Given the pending list, <mark class="dx-background-4">the rep can <strong>Submit Group</strong> from any container header, check any number of rows and <strong>Submit Selected (n)</strong>, or <strong>Submit All</strong> from the sticky footer bar.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Below-MOQ handling:</strong> a below-MOQ submission proceeds into the same review modal, with the <strong>Minimum Quantity Fee itemized per shipping group and in the order summary</strong> — the rep sees exactly what the shortfall costs before confirming. There is no separate destructive-confirmation step.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Review &amp; submit modal:</strong> Given any submission, then a modal opens where the rep reviews <strong>shipping details</strong>, enters payment as a <mark class="dx-background-4"><strong>PO Number</strong></mark>, confirms billing, and reviews the <strong>order summary</strong> (subtotal, any minimum-quantity fee, total) and the <strong>items grouped by shipping group</strong> (thumbnail, size, quantity, price) before clicking <mark class="dx-background-4"><strong>Confirm · $total</strong></mark>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — Freight-routing gate:</strong> Given a submission that includes a group whose fulfillment routing is unresolved (missing group/team manager), then an <strong>Assign Managers</strong> modal blocks the flow — collecting the group manager, or a team manager for every unassigned roster, with address verification — and on completion automatically continues to the review modal.</mark></p></div>

    <h4 class="dx-margin-9">Epic C — Player order tracking (Roster tab) <span class="dx-text-14">High-importance</span> <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-10"><mark class="dx-background-4">Per-player order tracking lives in the <strong>Roster tab</strong>, not an Orders sub-tab: each rostered player's drawer aggregates all of their <strong>team-required / team-supplied</strong> gear.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4">Given a player's drawer, then each required/supplied item shows an <strong>ordered</strong> state (size, quantity, order number, order date, status badge, and price — <strong>$0.00</strong> for team-supplied gear) or a red <strong>&ldquo;Not ordered&rdquo;</strong> flag,</mark> so the rep can immediately see which players are <strong>missing required gear</strong>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given a player missing required items, then a <strong>Send Reminder</strong> action <mark class="dx-background-4">appears pinned to the drawer footer (only while gear is still un-ordered)</mark>.</p></div>

    <h4 class="dx-margin-9">Epic D — Order detail drawer <span class="dx-background-7">MINOR UPDATE</span></h4>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given any order in any sub-tab, when the rep clicks it, then a <strong>side drawer</strong> slides in with the full order detail — product art, status with a production-stage stepper <mark class="dx-background-4">(Submit Date &rarr; Order Confirmed &rarr; production stages &rarr; Delivery)</mark>, quantity / sport / PO / tracking, delivery, rep/dealership, and item pricing — toggleable between <strong>Order View</strong> and <strong>Item View</strong>.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — View behavior:</strong> the drawer header carries the Web Order # and Factory Order #, organization, and cart name; it opens in <strong>Item View</strong> by default (or <strong>Order View</strong> when opened from a factory-order link). Order View shows the whole web order — summary cells plus grouped line items — and clicking a line item jumps to that item's Item View.</mark></p></div>

    <h2 class="dx-margin-16">METRICS &amp; SUCCESS CRITERIA</h2>
    <div class="dx-flex-7"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Share of submissions made at/above MOQ (below-MOQ fee avoidance)</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Minimum-quantity fees incurred (itemized at review)</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Time from storefront order &rarr; rep submission to factory</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Required-gear completion rate per roster before deadline <mark class="dx-background-4">(tracked via Roster-tab player drawers)</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Reminder &rarr; player-order conversion</p></div>

    <h2 class="dx-margin-17">DEPENDENCIES &amp; TECHNICAL CONSTRAINTS</h2>
    <div class="dx-background-8">
      <div class="dx-text-9">DEPENDENCY &amp; TECHNICAL CONSTRAINT</div>
      <p class="dx-margin-14">Requires an <strong class="dx-text-13">order service</strong> spanning rep-placed, player, and fan orders with a <strong class="dx-text-13">storefront &rarr; pending &rarr; submitted</strong> lifecycle. Pending submission needs <mark class="dx-background-10">MOQ thresholds and <strong class="dx-text-13">minimum-quantity fee</strong> calculation per shipping container keyed to the store's <strong class="dx-text-13">roster architecture</strong> (roster groups / standalone rosters / single team), <strong class="dx-text-13">batch submission</strong> (group / selected / all), and a review modal capturing <strong class="dx-text-13">PO-number payment</strong> + shipping and computing subtotal / fee / total with the fee itemized per group. Submission is gated on <strong class="dx-text-13">resolved freight routing</strong> — an assign-managers flow with address verification must be able to interrupt and resume the submit.</mark> <mark class="dx-background-10">Player order tracking requires a <strong class="dx-text-13">roster join</strong> surfaced in the Roster tab's player drawers (ordered-vs-missing required/supplied gear) plus a reminder channel.</mark> The drawer requires <strong class="dx-text-13">order-detail + production-stage</strong> data. <mark class="dx-background-10">All Orders additionally needs <strong class="dx-text-13">CSV export</strong> (full and selected) and per-user column-visibility preferences.</mark> Shared internal order / roster / factory services.</p>
    </div>

  </div>

  <div v-if="page === 'stores'" class="dx-background-1">

    <div class="dx-flex-3">
      <span class="dx-background-2">FEATURE</span>
      <h1 class="dx-margin-1">Team Store Directory (Stores Tab)</h1>
    </div>

    <div class="dx-flex-4">
      <span class="dx-background-3">AUDIT UPDATE</span>
      <p class="dx-margin-2"><strong>July 17, 2026</strong> — this spec was audited against the current Team Stores Workspace prototype. <mark class="dx-background-4">Highlighted passages</mark> reflect updated or new behavior — most notably the <strong>ownership sub-tabs</strong> (All / My / Joined Stores), the toolbar (filter, sort, search), and changes to the store card itself. Sections without highlights were verified as still accurate. Passages tagged <span class="dx-background-11">NOT IN PROTOTYPE</span> are agreed logic requirements that the prototype does not yet demonstrate.</p>
    </div>

    <figure class="dx-margin-20">
      <figcaption class="dx-text-15">STORES TAB &mdash; DIRECTORY (MANAGING-REP VIEW)</figcaption>
      <img src="assets/doc-stores-directory.png" alt="Stores tab — header with store count and total revenue, Add Store, filter/sort/search toolbar, All/My/Joined ownership sub-tabs, and a grid of store cards with status pills, store-type badges, crests, and Manage Store buttons" class="dx-block-1" />
      <div class="dx-text-16">All Stores view for a <strong class="dx-text-17">managing rep</strong> — ownership sub-tabs with counts, portfolio stats in the header, and one card per store (status pill, store-type badge, crest, sport, created-by, Manage Store).</div>
    </figure>

    <div class="dx-border-1"></div>

    <h2 class="dx-margin-3">EXECUTIVE SUMMARY &amp; PROBLEM STATEMENT</h2>
    <div class="dx-grid-1">
      <div class="dx-background-5">
        <div class="dx-text-4">THE PROBLEM</div>
        <p class="dx-margin-4">Operators with many stores need to scan, distinguish, and act on each. <mark class="dx-background-4">Managing reps additionally oversee stores created by the reps under them, so the directory must separate what they own from what they merely have access to.</mark></p>
      </div>
      <div class="dx-background-6">
        <div class="dx-text-5">THE SOLUTION</div>
        <p class="dx-margin-4">A store card grid with team crest, store name, status pill, and sport, <mark class="dx-background-4">plus a <strong>store-type badge</strong> (Team Store / League Store) and <strong>created-by attribution</strong>; location is no longer shown on the card — it lives in the toolbar's filter instead. Each card opens the management workspace via an explicit <strong>Manage Store</strong> button, the header rolls up portfolio stats (store count + total revenue), and <strong>ownership sub-tabs</strong> scope the grid for managing reps.</mark></p>
      </div>
    </div>

    <h2 class="dx-margin-5">USER PERSONAS &amp; USE CASES</h2>
    <p class="dx-margin-6"><strong>Who is this for?</strong>&nbsp;&nbsp;Reps running multiple stores<mark class="dx-background-4">, including <strong>managing reps</strong> who oversee other reps and need visibility into the stores those reps create.</mark></p>
    <p class="dx-margin-4"><strong>Scenarios encountered</strong>&nbsp;&nbsp;Locating a store to manage; checking a store&rsquo;s live/hold status; <mark class="dx-background-4">separating drafts from live stores at a glance; distinguishing single-team from league stores; filtering by status, sport, or location; a managing rep reviewing the stores their reps have created; archiving a finished store.</mark></p>

    <h2 class="dx-margin-7">FUNCTIONAL REQUIREMENTS &amp; CORE WORKFLOWS</h2>

    <h3 class="dx-margin-15">User Stories</h3>
    <div class="dx-flex-6"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As an operator, I want a store list showing status, so that I can find and open the right store.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a managing rep, I want to switch between all stores, my stores, and the stores my reps created, so that I can review my team&rsquo;s work without losing track of my own.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want to filter, sort, and search the directory, so that I can find one store among many in seconds.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want to create, template, and archive stores from the directory, so that store lifecycle actions don&rsquo;t require entering each workspace.</mark></p></div>

    <h3 class="dx-margin-18">Acceptance Criteria — base directory</h3>
    <div class="dx-flex-6"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given I open Stores, when the list of cards renders, then each store shows logo, store name, status, and sport<mark class="dx-background-4">, a <strong>store-type badge</strong>, and <strong>&ldquo;Created by&rdquo;</strong> attribution. <strong>Location is no longer displayed on the card</strong> — it is available as a toolbar filter.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given I click a store, when it opens, then I land in that store&rsquo;s management workspace. <mark class="dx-background-4"><strong>Updated:</strong> opening is via the card&rsquo;s explicit <strong>Manage Store</strong> button (or the kebab menu&rsquo;s Edit) — the card body itself is not click-to-open.</mark></p></div>

    <h4 class="dx-margin-9">Epic A — Directory header &amp; portfolio stats <span class="dx-background-7">NEW</span></h4>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4">The header shows a <strong>store count</strong> and <strong>total revenue</strong> rollup that recompute against the current scope — sub-tab, filter, and search all narrow the stats along with the grid.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Add Store</strong> sits in the header toolbar and launches the store-creation wizard directly from the directory.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Zero state:</strong> a rep with no stores sees a first-run empty state with a single <strong>&ldquo;Create Your First Store&rdquo;</strong> action — no sub-tabs, stats, or toolbar.</mark></p></div>

    <h4 class="dx-margin-9">Epic B — Ownership sub-tabs &amp; rep-hierarchy visibility <span class="dx-background-7">NEW</span></h4>
    <p class="dx-margin-13"><mark class="dx-background-4">Directory scope is driven by the rep hierarchy. A <strong>managing rep</strong> (a rep with other reps working under them) sees three sub-tab pills with counts: <strong>All Stores</strong>, <strong>My Stores</strong>, and <strong>Joined Stores</strong>.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>My Stores</strong> — stores the logged-in rep created themselves.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Joined Stores</strong> — the stores <strong>created by the reps working under them</strong>. This tab is a roll-up of their reps&rsquo; work, not stores the managing rep was invited to.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>All Stores</strong> — the union: every storefront the logged-in rep has access to (their own plus their reps&rsquo;).</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-18">&#9679;</span><p class="dx-margin-11"><span class="dx-background-12">NOT IN PROTOTYPE</span><strong>Non-managing reps:</strong> a rep with <strong>no reps under them</strong> does <strong>not</strong> see the All / My / Joined sub-tabs at all — the directory renders as a single flat list of <strong>their own stores</strong>, since that is the full extent of their access. The prototype only demonstrates the managing-rep view.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Empty scope messaging:</strong> an empty My Stores reads &ldquo;You haven&rsquo;t created any stores yet.&rdquo;; an empty Joined Stores reads &ldquo;No stores have been shared with you yet.&rdquo;</mark></p></div>

    <h4 class="dx-margin-9">Epic C — Filter, sort &amp; search <span class="dx-background-7">NEW</span></h4>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Filter</strong> exposes <strong>Status</strong> (Active / On Hold), <strong>Sport</strong>, and <strong>Location</strong> sub-menus; options are derived from the stores currently in scope so a choice never points at absent data. The button relabels to the active filter (&ldquo;Filter: Basketball&rdquo;).</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Sort</strong> offers Name (A-Z / Z-A) and Revenue (high-to-low / low-to-high); default is Name (A-Z).</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Search</strong> matches store name, team name, sport, and city as you type; no-match states name the offending filter (&ldquo;No stores match &lsquo;Football&rsquo;.&rdquo;).</mark></p></div>

    <h4 class="dx-margin-9">Epic D — Store card &amp; lifecycle actions <span class="dx-background-7">UPDATED</span></h4>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Status pill</strong> has three states — <strong>Draft</strong> (gray, not yet launched), <strong>Active</strong> (green), <strong>On Hold</strong> (amber) — replacing the binary live/hold pill.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Store-type badge</strong> distinguishes <strong>Team Store</strong> (single team) from <strong>League Store</strong> (multi-team hub, solid black badge).</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Crest</strong> renders the uploaded team logo, falling back to a two-letter monogram circle in the team&rsquo;s primary color.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4">A <strong>kebab (3-dot) menu</strong> on each card exposes <strong>Edit</strong> (opens the workspace), <strong>Visit Store</strong> (the live storefront), <strong>Create Template</strong> (strips branding/rosters into a reusable template), and <strong>Archive</strong>.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Archive confirmation:</strong> archiving warns that the storefront is hidden from buyers immediately, new orders stop, any active ordering window closes, and the store leaves the active list; order history and reports are retained, and the action is reversible only by support.</mark></p></div>

    <h2 class="dx-margin-16">METRICS &amp; SUCCESS CRITERIA</h2>
    <div class="dx-flex-7"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Store-find time under 5s</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Misopened-store rate near zero</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Correct ownership scoping: a rep never sees a store outside their hierarchy, and Joined counts reconcile with their reps&rsquo; created stores</mark></p></div>

    <h2 class="dx-margin-17">DEPENDENCIES &amp; TECHNICAL CONSTRAINTS</h2>
    <div class="dx-background-8">
      <div class="dx-text-9">DEPENDENCY &amp; TECHNICAL CONSTRAINT</div>
      <p class="dx-margin-14">Requires the store service with a <strong class="dx-text-13">status lifecycle</strong> (draft &rarr; active / on-hold &rarr; archived) and <strong class="dx-text-13">per-store revenue rollups</strong> for the header stats and revenue sort. <mark class="dx-background-10">Ownership scoping requires <strong class="dx-text-13">rep-hierarchy data</strong> — each store&rsquo;s creator rep id joined to a manages-reps relation — to compute All / My / Joined membership <strong class="dx-text-13">and to gate whether the sub-tabs render at all</strong> (managing reps only; non-managing reps get a flat own-stores list).</mark> <mark class="dx-background-10">Card actions need an <strong class="dx-text-13">archive write path</strong>, the <strong class="dx-text-13">template-creation service</strong>, and the store&rsquo;s public storefront URL for Visit Store.</mark> Filter/sort/search run client-side over the directory payload (name, sport, city, status, revenue per store).</p>
    </div>

  </div>

  <div v-if="page === 'products'" class="dx-background-1">

    <div class="dx-flex-3">
      <span class="dx-background-2">FEATURE</span>
      <h1 class="dx-margin-1">Product Catalog Management &amp; Publishing (Products Tab)</h1>
    </div>

    <div class="dx-flex-4">
      <span class="dx-background-3">AUDIT UPDATE</span>
      <p class="dx-margin-2"><strong>July 16, 2026</strong> — this spec was audited against the current Team Stores Workspace prototype. <mark class="dx-background-4">Highlighted passages</mark> reflect updated or new behavior. Sections without highlights were verified as still accurate.</p>
    </div>

    <div class="dx-border-1"></div>

    <h2 class="dx-margin-3">EXECUTIVE SUMMARY &amp; PROBLEM STATEMENT</h2>
    <div class="dx-grid-1">
      <div class="dx-background-5">
        <div class="dx-text-4">THE PROBLEM</div>
        <p class="dx-margin-4">Reps add products mid-season but they shouldn't go live until correctly configured — and once items are live and being ordered by players, pulling them down carelessly can orphan or break in-flight orders. Reps also need to revise an item's details after the fact, and publish designs without the coach's sign-off, creating disputes over who owns a design error.</p>
      </div>
      <div class="dx-background-6">
        <div class="dx-text-5">THE SOLUTION</div>
        <p class="dx-margin-4">A single catalog surface where each product is added as a draft, configured, edited, and published. <mark class="dx-background-4">Product intake begins by selecting a source Customizer, then flows through a centralized Add Products page; publishing is single-click with an optional post-publish &ldquo;Send for Approval&rdquo; path</mark>. Editing happens in a per-product <strong>side drawer</strong> whose fields are enabled in draft and locked once published (with unpublish-to-edit). Unpublishing is governed by <strong>order-state and item-type rules</strong> that protect items already ordered by rostered players, while still allowing safe removal of un-ordered or fan-gear items via confirmation.</p>
      </div>
    </div>

    <figure class="dx-margin-20">
      <figcaption class="dx-text-15">PRODUCTS TAB &mdash; DRAFTS &amp; PUBLISHED SUB-TABS</figcaption>
      <div class="dx-grid-1">
        <div>
          <img src="assets/doc-products-drafts.png" alt="Products tab, Drafts sub-tab — two draft products listed with product, design ID, product setting, teams, and youth/adult retail columns" class="dx-block-2" />
          <div class="dx-text-16"><strong class="dx-text-17">Drafts (2)</strong> &mdash; selectable rows with a Publish-Selected control; Team Supplied items show &ldquo;Covered&rdquo; in place of prices.</div>
        </div>
        <div>
          <img src="assets/doc-products-published.png" alt="Products tab, Published sub-tab — two published products listed across the same columns" class="dx-block-2" />
          <div class="dx-text-16"><strong class="dx-text-17">Published (2)</strong> &mdash; live storefront items; the Teams column shows scoped rosters or an &ldquo;Available league-wide&rdquo; badge.</div>
        </div>
      </div>
    </figure>

    <h2 class="dx-margin-5">USER PERSONAS &amp; USE CASES</h2>
    <p class="dx-margin-6"><strong>Who is this for?</strong>&nbsp;&nbsp;Store owners / <strong>reps</strong> maintaining the catalog; indirectly the <strong>team manager (coach)</strong> whose design approval is referenced.</p>
    <p class="dx-margin-4"><strong>Scenarios encountered</strong>&nbsp;&nbsp;Adding a mid-season item; drafting several products before publishing; editing a product's price, team setting, name, application sizes, or customizations; renaming the storefront-facing product name; deleting a product; <mark class="dx-background-4">publishing instantly and optionally sending a published design to the team manager for approval</mark>; attempting to unpublish an item that players have already ordered.</p>

    <h2 class="dx-margin-7">FUNCTIONAL REQUIREMENTS &amp; CORE WORKFLOWS</h2>

    <h3 class="dx-margin-15">User Stories</h3>
    <div class="dx-flex-6"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want to keep products as drafts and publish when ready, so that buyers never see misconfigured items.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want to choose which Customizer I'm pulling product from, then add items from my saved designs and carts or build a custom one, so that I don't rebuild work that already exists.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11"><mark class="dx-background-4">As a rep, I want to publish immediately and optionally send a published design to the team manager for approval afterward, so publishing is never blocked.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want unpublishing blocked or guided when an item has live orders, so that I never orphan a rostered player's in-flight or fulfilled order.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep, I want to edit a product's settings from its card, so that I can correct pricing, type, name, sizing, or design without rebuilding it.</p></div>
    <div class="dx-flex-5"><span class="dx-text-10">&ldquo;</span><p class="dx-margin-11">As a rep managing a League store, I want to assign each product to specific rosters/teams (or leave it league-wide), so that each player only sees the gear meant for their team.</p></div>

    <h3 class="dx-margin-18">Acceptance Criteria — base publishing flow</h3>
    <div class="dx-flex-6"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given I add a product, when added, then it is a <strong>draft</strong> until configured and published.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given a draft item is fully configured, when I <strong>publish</strong>, then it becomes visible in the storefront.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — Launch gate:</strong> Given a store with no published products, when the rep attempts to launch, then Launch Store is disabled — at least one published product is required before the store can go live.</mark></p></div>

    <h4 class="dx-margin-9">Epic A — Adding a product (entry point) <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-13"><mark class="dx-background-4">Clicking <strong>Add Products</strong> opens a <strong>&ldquo;Choose a Customizer&rdquo;</strong> modal where the rep selects which entitled Customizer brand to pull product from (Prolook, Alli, Riddell, Game One, Varsity, SquadLocker, BSN Sports, Augusta — using the rep's Customizer sign-in). Selecting one lands on a centralized <strong>Add Products page</strong> with a &ldquo;Source&rdquo; chip showing the chosen customizer and a Change link to re-pick.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4">The Add Products page consolidates every intake channel under <strong>three sub-tabs</strong>: <strong>Saved Designs</strong>, <strong>Saved Carts</strong>, and <strong>Custom Products</strong>.</mark></p></div>
    <div class="dx-padding-1">
      <div class="dx-flex-8"><span class="dx-text-19">&#9675;</span><p class="dx-margin-11"><strong>Saved Designs</strong> — the operator's previously saved <em>single</em> designs (jersey, shorts, etc.), each showing a thumbnail, title, sport, category, and default adult/youth pricing. Selecting one injects that single item.</p></div>
      <div class="dx-flex-8"><span class="dx-text-19">&#9675;</span><p class="dx-margin-11"><strong>Saved Carts</strong> — previously saved <em>multi-item</em> carts, each card showing a stacked-thumbnail preview of the products inside. Selecting a cart injects <em>all</em> of its items at once (e.g. last season's full uniform set).</p></div>
      <div class="dx-flex-8"><span class="dx-text-19">&#9675;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Custom Products</strong> — a dashed <strong>&ldquo;Customize New Product&rdquo;</strong> card opens an in-workspace <strong>4-step wizard</strong> (Sport &rarr; Product &rarr; Builder &rarr; Review); the finished item is staged on this tab as a custom product.</mark></p></div>
    </div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Configure at add time:</strong> each selected item confirms its <strong>application sizes</strong>, <strong>team setting</strong>, <strong>pricing</strong> — and, in League stores, <strong>roster assignment</strong> — in a Confirm Sizes modal before it is staged.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Batch commit:</strong> staged items are committed together via <strong>&ldquo;Confirm Selection (n)&rdquo;</strong> and enter the catalog directly as ready <strong>drafts</strong> — there is no separate pending-configuration list for this flow.</mark></p></div>

    <h4 class="dx-margin-9">Epic B — Publishing <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-10"><mark class="dx-background-4">Publishing is immediate — there is no blocking approval gate. Design approval is optional and happens post-publish.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Instant publish:</strong> Given a configured draft, when the rep clicks Publish, then the item is published immediately and a success banner confirms it (&ldquo;Success! Product Published — this item will be available on your storefront.&rdquo;).</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — Multi-select publish:</strong> Given the Drafts tab, drafts carry checkboxes with a Select all control; when one or more are checked, a <strong>&ldquo;Publish Selected (n)&rdquo;</strong> action publishes the batch in one step.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — Send for Approval (post-publish):</strong> Given a <strong>published</strong> product, its card menu exposes a <strong>&ldquo;Send for Approval&rdquo;</strong> action that routes the design to the team manager — approval is optional and never blocks publishing.</mark></p></div>

    <h4 class="dx-margin-9">Epic C — Unpublishing workflow <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-10"><mark class="dx-background-4">Unpublish safeguards apply only to <strong>Team Required</strong> items, keyed on a single check: whether a rostered player has ordered.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Guided — ordered:</strong> Given a <strong>Team Required</strong> item ordered by at least one rostered player, when the user attempts to unpublish, then a warning modal offers <strong>&ldquo;Keep Published for Now&rdquo;</strong> or <strong>&ldquo;Go to Pending Orders&rdquo;</strong> — the latter routes to the Orders tab to cancel the order, after which the item can be unpublished.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Confirmation — not ordered:</strong> Given a <strong>Team Required</strong> item with no rostered-player orders, when the user attempts to unpublish, then a confirmation modal is shown and, on confirm, the item returns to drafts.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>Immediate — Team Supplied / Fan Gear:</strong> Given a <strong>Team Supplied</strong> or <strong>Fan Gear</strong> item, when the user unpublishes, then it moves back to drafts immediately with no modal.</mark></p></div>

    <h4 class="dx-margin-9">Epic D — Editing products (catalog management) <span class="dx-background-7">UPDATED</span></h4>
    <p class="dx-margin-13">Applies to both draft and published products. <mark class="dx-background-4">Editing is reached from the <strong>kebab (3-dot) menu on the product row</strong>: for <strong>drafts</strong>, clicking opens the side drawer directly; for <strong>published</strong> products, it reveals a dropdown — Update Product / Send for Approval / Unpublish.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given the drawer, the editable fields are: <strong>price settings</strong>, <strong>team settings</strong>, <strong>application sizes</strong>, <strong>product name</strong> (the storefront-facing name), <strong>customizations</strong>, and <strong>delete product</strong>. <mark class="dx-background-4">Team setting is expressed as two independent toggles — <strong>Team Required</strong> and <strong>Team Supplied</strong> — with both off meaning <strong>Fan Gear</strong> (Required wins if both are on).</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given a product in <strong>draft</strong>, when the drawer is open, then all of those controls are <strong>enabled</strong> and editable.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11">Given a product that is <strong>published</strong>, when the drawer is open, then those controls are <strong>disabled</strong>; <mark class="dx-background-4">a notice banner reads &ldquo;Published — unpublish to make changes&rdquo; and the form body renders dimmed and non-interactive.</mark> To change fields the user must first <strong>unpublish</strong> (subject to the Epic C rules).</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — List presentation:</strong> the catalog renders as <strong>Drafts / Published</strong> tab pills with counts, a filter dropdown (All, Team Required, Team Supplied, Sport, Category) and sort (Price, Alphabetical, Published, Not Published), and table-style rows showing product, design ID, product setting, assigned teams, and youth/adult retail. <strong>Team Supplied</strong> items display &ldquo;Covered&rdquo; in place of prices.</mark></p></div>

    <h4 class="dx-margin-9">Epic E — Product bundles <span class="dx-background-7">MINOR UPDATE</span></h4>
    <p class="dx-margin-10">Bundles let a rep or team manager package an entire team uniform into a single purchasable unit (e.g. basketball jersey + basketball shorts) so rostered players buy the complete kit in one action instead of adding each piece separately. Created from the Products tab via <strong>+ Create Bundle</strong>, <mark class="dx-background-4">which opens an inline panel that temporarily replaces the products list.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Name:</strong> Given the Create Bundle surface, when I save, then a non-empty <strong>bundle name</strong> is required.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Member products (&ge; 2):</strong> Given product selection, when I build the bundle, then I must add <strong>at least two member products</strong> (only un-bundled drafts are eligible). Selected products show a running count and total; available drafts are pickable from a quick grid or the full &ldquo;See All Products&rdquo; picker.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Bundle distinction:</strong> <mark class="dx-background-4">the rep sets the bundle's distinction (Team Required / Team Supplied) explicitly at creation; it does not inherit from its member products.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Create:</strong> Given a valid bundle (named, &ge; 2 products, distinction set), when I click <strong>Create Bundle</strong>, then it is added to the catalog as a single bundle product (shown with a stacked-thumbnail / 2&times;2 collage preview of its member items) and follows the same draft &rarr; publish lifecycle as other products.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Edit:</strong> Given an existing bundle, when I open its edit drawer, then I can adjust the <strong>bundle settings</strong> (Team Required / Team Supplied) and the per-item pricing of its members, consistent with the publish-state locking rules in Epic D.</p></div>

    <h4 class="dx-margin-12">Epic F — Bulk pricing</h4>
    <p class="dx-margin-10">Bulk pricing lets a rep set profit margins across many products at once instead of editing each product individually. Presented in a <strong>modal</strong>, and — because profit amounts cannot be changed on published products — it operates <strong>only on products in draft mode</strong>.</p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Inputs:</strong> Given the Bulk Pricing modal, when it opens, then it exposes two dollar-amount inputs: <strong>Dealer Profit</strong> ($) and <strong>Team Profit</strong> ($).</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Scope toggles (mutually exclusive):</strong> Given the modal, there are two toggles — <strong>&ldquo;Apply pricing to all products&rdquo;</strong> and <strong>&ldquo;Apply pricing to selected products&rdquo;</strong> — of which <strong>only one can be active at a time</strong>. Selecting one deactivates the other.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>All-products mode:</strong> Given <em>&ldquo;Apply pricing to all products&rdquo;</em> is active, when applied, then the entered Dealer/Team profit is set on <strong>every draft product</strong> in the store.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Selected-products mode:</strong> Given <em>&ldquo;Apply pricing to selected products&rdquo;</em> is active, then a product picker is revealed (mirroring the Create Bundle picker) so the rep chooses which draft products to re-price; pricing applies only to those selected.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Draft-only constraint:</strong> Given bulk pricing, when products are targeted, then <strong>only products in draft mode are eligible</strong> — published products are excluded because their profit amounts cannot be changed.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Apply:</strong> Given a valid entry (a profit amount and at least one targeted draft product), when I click <strong>Set Pricing</strong>, then the entered Dealer/Team profit is written to all targeted draft products <mark class="dx-background-4">and each product's retail recalculates as base cost + dealer profit + team profit</mark>.</p></div>

    <h4 class="dx-margin-9">Epic G — Roster assignment &amp; league-wide availability (League stores) <span class="dx-background-7">MINOR UPDATE</span></h4>
    <p class="dx-margin-21">A <strong>League (Multi-Team Hub)</strong> store is a single customer-facing storefront that serves many teams, so each product must be anchored to the teams that wear it. In the Products tab, every product card surfaces its roster assignment and the edit drawer lets the rep change it. <strong>This applies only to League stores</strong> — Single-Team (Locker) stores have one roster, so no assignment control is shown and every product is inherently available to that team.</p>
    <p class="dx-margin-10"><strong>League-wide default:</strong> If a product is <strong>not</strong> assigned to any roster(s), it is a <strong>league-wide store item</strong> — available to <strong>all</strong> shoppers on the storefront when published. <mark class="dx-background-4">A product assigned to <strong>every</strong> roster is likewise displayed as league-wide.</mark></p>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Card display:</strong> Given a League store, when I view a product row in the Products tab, then a <strong>Teams</strong> column shows which rosters/teams the product is connected to, or an <strong>&ldquo;Available league-wide&rdquo;</strong> badge when it has no specific assignment.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Edit drawer control:</strong> Given a product's edit drawer in a League store, then it exposes an <strong>&ldquo;Assign to Rosters / Teams&rdquo;</strong> multi-select dropdown showing the store's nested roster architecture (roster groups &rarr; teams); checking a whole <strong>roster group</strong> selects all its teams, or <strong>individual teams</strong> can be selected. Selecting a group does not force selecting every team in it.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><mark class="dx-background-4"><strong>NEW — Assign at add time:</strong> roster assignment is also available in the Confirm Sizes step of the Add Products flow, so a product can be scoped before it ever reaches the catalog.</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Unassigned = league-wide:</strong> Given a product with <strong>no</strong> roster assignment, when it is published, then it is treated as a league-wide item and is available to every shopper on the storefront.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Assigned = scoped:</strong> Given a product assigned to specific rosters/teams, when it is published, then it is shown only to shoppers tied to those teams.</p></div>
    <div class="dx-flex-5"><span class="dx-text-6">&#9679;</span><p class="dx-margin-11"><strong>Publish-state locking:</strong> Given a published product, then the roster assignment control follows the same enable/disable rules as other edit-drawer fields (Epic D) — unpublish to change it.</p></div>

    <h2 class="dx-margin-16">METRICS &amp; SUCCESS CRITERIA</h2>
    <div class="dx-flex-7"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Draft&rarr;published conversion</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Misconfigured live items near zero</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Send-for-Approval usage rate on published products (approval is optional and post-publish)</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11"><mark class="dx-background-4">Zero unpublish actions that orphan a rostered-player order on Team Required items</mark></p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">Edit-drawer task completion (price/type/name/sizes/customizations) without errors</p></div>
    <div class="dx-flex-5"><span class="dx-text-12">&#9650;</span><p class="dx-margin-11">League products correctly scoped: players see only their team's gear plus league-wide items</p></div>

    <h2 class="dx-margin-17">DEPENDENCIES &amp; TECHNICAL CONSTRAINTS</h2>
    <div class="dx-background-8">
      <div class="dx-text-9">DEPENDENCY &amp; TECHNICAL CONSTRAINT</div>
      <p class="dx-margin-14">Requires catalog persistence with publish state, the per-item config/pricing engine, and <strong class="dx-text-13">edit-write paths</strong> for product fields (price, team setting, application sizes, storefront name, customizations, delete) whose enable/disable is driven by publish state. <mark class="dx-background-10">Product intake requires the rep's <strong class="dx-text-13">Customizer entitlement list</strong> (which brands they may pull from) and per-account persistence of <strong class="dx-text-13">Saved Designs</strong> and <strong class="dx-text-13">Saved Carts</strong> scoped to the selected source Customizer. The in-workspace Customize New Product wizard requires the sport/product template catalog and builder engine.</mark> The <strong class="dx-text-13">unpublish rules</strong> require <strong class="dx-text-13">order-state data</strong> (whether any rostered player has ordered a <strong class="dx-text-13">Team Required</strong> item) joined to item type and the roster. <mark class="dx-background-10">A <strong class="dx-text-13">Send-for-Approval routing path</strong> to the team manager is needed for published products, and batch-publish requires multi-id publish writes.</mark> Database updates + shared internal catalog / order / roster services + Customizer integration.</p>
      <p class="dx-margin-14"><strong class="dx-text-13">Roster assignment (Epic G)</strong> requires the League store's <strong class="dx-text-13">nested roster architecture</strong> (roster groups &rarr; teams) and a <strong class="dx-text-13">product-to-roster mapping</strong> persisted per product, with an unassigned product defaulting to <strong class="dx-text-13">league-wide</strong>. The storefront must resolve each shopper's team membership to filter the product feed (assigned products scoped to their teams, plus all league-wide items).</p>
    </div>

  </div>

  </div>
</div>
</template>

<script>
// Vue conversion of Documentation.dc.html (standalone Team Stores docs page,
// previously a DC-runtime inline controller). One `page` state switches the
// nine spec sections; nav() mirrors the original renderVals() style helper
// (numeric borderRadius: 8 becomes "8px" — the DC runtime rendered via React).
// Section bodies are carried verbatim from the original markup.
export default {
  name: "Documentation",
  data() {
    return { page: "basics" };
  },
  methods: {
    nav(key) {
      const page = this.page;
      return {
        padding: "12px 12px", borderRadius: "8px", cursor: "pointer", fontWeight: page === key ? 700 : 600,
        color: page === key ? "#101828" : "#475467",
        background: page === key ? "#f2f4f7" : "transparent",
        borderLeft: page === key ? "3px solid #c0392b" : "3px solid transparent",
        transition: "background .12s",
      };
    },
  },
};
</script>
