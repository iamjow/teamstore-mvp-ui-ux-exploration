<template>
  <div class="wx-product-image-editor-2">

    <div class="wx-product-image-editor-3">
      <div class="wx-confirm-sizes-modal-7">
        <button @click="onBack" class="wx-product-image-editor-4">← Back</button>
        <span class="wx-product-image-editor-1" />
        <span class="wx-store-select-row-3">
          <span class="wx-roster-bank-row-3">{{ product.title }}{{ product.sku ? " — " + product.sku : "" }}</span>
          <span class="wx-product-image-editor-5">{{ store.storeTitle || store.teamName }} · {{ m.brand }} · Image editor</span>
        </span>
      </div>
      <div class="wx-league-stepper-2">
        <span :style="{ color: saved ? PTE_C.z500 : PTE_C.warn }" class="wx-product-image-editor-6">{{ saved ? "All changes saved" : "Unsaved changes" }}</span>
        <button @click="doSaveAll" class="wx-product-image-editor-7">Save all</button>
      </div>
    </div>

    <div class="wx-product-image-editor-8">
      <button @click="doCopy" class="wx-product-image-editor-tool-btn">Copy</button>
      <button @click="doPaste" class="wx-product-image-editor-tool-btn">Paste</button>
      <span class="wx-product-image-editor-1" />
      <button @click="doUndo" :style="Object.assign({}, toolBtn, { color: undoStack.length ? PTE_C.z700 : PTE_C.z300 })">↺ Undo</button>
      <button @click="doRedo" :style="Object.assign({}, toolBtn, { color: redoStack.length ? PTE_C.z700 : PTE_C.z300 })">↻ Redo</button>
      <span class="wx-product-image-editor-1" />
      <button @click="if (!needSel()) patchSel({ fx: sel.fx * -1 });" class="wx-product-image-editor-tool-btn">Flip H</button>
      <button @click="if (!needSel()) patchSel({ fy: sel.fy * -1 });" class="wx-product-image-editor-tool-btn">Flip V</button>
      <span class="wx-product-image-editor-1" />
      <button @click="if (!needSel()) patchSel({ rot: sel.rot - 15 });" class="wx-product-image-editor-tool-btn">⟲ 15°</button>
      <button @click="if (!needSel()) patchSel({ rot: sel.rot + 15 });" class="wx-product-image-editor-tool-btn">⟳ 15°</button>
      <span class="wx-product-image-editor-9">{{ sel ? sel.rot + "°" : "—" }}</span>
      <span class="wx-product-image-editor-1" />
      <span class="wx-product-image-editor-10">Recolor</span>
      <span class="wx-product-image-editor-11">
        <button v-for="c in swatches" :key="c" @click="if (!needSel()) patchSel({ color: c });" :title="c" :style="swatchStyle(c, false)" />
      </span>
    </div>

    <div class="wx-product-image-editor-12">

      <div class="wx-product-image-editor-13">
        <div class="wx-product-image-editor-14">
          <span class="wx-product-image-editor-section-label">Canvas · {{ cw.name }} · {{ view.name }}</span>
          <span class="wx-product-image-editor-15">{{ sel ? "Selected: " + sel.name : "Nothing selected" }}</span>
        </div>
        <div class="wx-product-image-editor-16">
          <div ref="canvas" @pointerdown="selectedId = null" class="wx-product-image-editor-17">
            <img v-if="photoSrc" :src="photoSrc" :alt="product.title" draggable="false" :style="{ filter: cw.filter, transform: view.id === 'back' ? 'scaleX(-1)' : 'none' }" class="wx-product-image-editor-img-style" />
            <span v-else :style="{ background: cw.dark ? PTE_C.z800 : PTE_C.z50 }" class="wx-product-image-editor-18">Blank {{ m.category.toLowerCase() }} — render pending</span>
            <span class="wx-product-image-editor-19">{{ (product.sku || "IMG").replace(/[^A-Za-z0-9]/g, "") }}_{{ cw.id }}_{{ view.id }}.png · 1000 × 1100</span>
            <div v-for="(l, i) in layers" :key="l.id" @pointerdown="startDrag($event, l, 'move')" :style="{ left: l.x + '%', top: l.y + '%', width: l.w + '%', transform: `translate(-50%,-50%) rotate(${l.rot}deg) scale(${l.fx},${l.fy})`, zIndex: 10 + i, outline: l.id === selectedId ? '1.5px solid ' + PTE_C.red : 'none', outlineOffset: '4px' }" class="wx-product-image-editor-20">
              <span v-if="l.type === 'art' && !l.removeWhite" class="wx-product-image-editor-21" />
              <span v-if="l.type === 'art'" :style="{ fontFamily: 'Archivo, sans-serif', fontWeight: 800, fontSize: fitPx(l.mark, l.w, 0.8, 54, 0.66) + 'px', color: l.color, border: '2px solid ' + l.color, borderRadius: '3px' }" class="wx-product-image-editor-22">{{ l.mark }}</span>
              <span v-else :style="{ fontFamily: fontOf(l).stack, fontWeight: fontOf(l).weight, fontSize: fitPx(l.text, l.w, 0.98, 46, 0.78) + 'px', letterSpacing: fontOf(l).ls, color: l.color }" class="wx-product-image-editor-23">{{ l.text }}</span>
              <template v-if="l.id === selectedId">
                <span v-for="c in ['nw', 'ne', 'se', 'sw']" :key="c" @pointerdown="startDrag($event, l, 'scale', c)" :style="{ cursor: (c === 'nw' || c === 'se') ? 'nwse-resize' : 'nesw-resize', top: c[0] === 'n' ? '-9px' : 'auto', bottom: c[0] === 's' ? '-9px' : 'auto', left: c[1] === 'w' ? '-9px' : 'auto', right: c[1] === 'e' ? '-9px' : 'auto' }" class="wx-product-image-editor-24" />
              </template>
            </div>
          </div>
        </div>

        <div class="wx-product-image-editor-25">
          <div class="wx-product-image-editor-26">
            <span class="wx-bank-zone-placeholder-3">
              <span class="wx-product-image-editor-section-label">Variants</span>
              <span class="wx-product-image-editor-27">{{ colorways.length }} colorways × {{ IE_VIEWS.length }} views · {{ checkedIds.length }} ticked</span>
            </span>
            <span class="wx-product-image-editor-28">
              <span class="wx-product-image-editor-29">{{ clipboard ? "Clipboard: " + clipboard.name : "Clipboard empty" }}</span>
              <button @click="doPaste" class="wx-product-image-editor-30">Paste to {{ checkedIds.length }} variant{{ checkedIds.length === 1 ? "" : "s" }}</button>
            </span>
          </div>
          <div class="wx-product-image-editor-31">
            <template v-for="c in colorways" :key="c.id">
              <div v-for="v in IE_VIEWS" :key="c.id + '-' + v.id" @click="active = c.id + '-' + v.id; selectedId = (((layersBy[c.id + '-' + v.id] || [])[0]) || {}).id || null;" :style="{ border: '1px solid ' + (c.id + '-' + v.id === active ? PTE_C.ink : PTE_C.z200), boxShadow: c.id + '-' + v.id === active ? '0 0 0 1px ' + PTE_C.ink : 'none', borderRadius: '8px' }" class="wx-product-image-editor-32">
                <span class="wx-product-image-editor-33">
                  <img v-if="photoSrc" :src="photoSrc" alt="" draggable="false" :style="{ filter: c.filter, transform: v.id === 'back' ? 'scaleX(-1)' : 'none' }" class="wx-product-image-editor-34" />
                </span>
                <span class="wx-product-image-editor-35">
                  <span class="wx-product-image-editor-36">{{ c.name }}</span>
                  <span class="wx-product-image-editor-37">{{ v.name }} · {{ (layersBy[c.id + '-' + v.id] || []).length === 1 ? "1 layer" : (layersBy[c.id + '-' + v.id] || []).length + " layers" }}</span>
                </span>
                <span @click.stop="checked = { ...checked, [c.id + '-' + v.id]: !checked[c.id + '-' + v.id] }" :style="{ borderRadius: '5px', border: '1px solid ' + (checked[c.id + '-' + v.id] ? PTE_C.ink : PTE_C.z300), background: checked[c.id + '-' + v.id] ? PTE_C.ink : '#fff' }" class="wx-product-image-editor-38">{{ checked[c.id + '-' + v.id] ? "✓" : "" }}</span>
              </div>
            </template>
          </div>
        </div>
      </div>

      <div class="wx-product-image-editor-39">
        <div class="wx-product-image-editor-40">
          <button @click="panel = 'upload'" class="wx-product-image-editor-41">Upload image</button>
          <button @click="doAddText" class="wx-product-image-editor-41">Add text</button>
        </div>

        <div class="wx-product-image-editor-42">
          <div class="wx-product-image-editor-43">
            <span class="wx-product-image-editor-section-label">Layers</span>
            <span class="wx-product-image-editor-44">{{ layers.length === 1 ? "1 layer" : layers.length + " layers" }}</span>
          </div>
          <div class="wx-product-image-editor-45">
            <div v-for="l in layers.slice().reverse()" :key="l.id" @click="selectedId = l.id" :style="{ border: '1px solid ' + (l.id === selectedId ? PTE_C.red : PTE_C.z200), background: l.id === selectedId ? '#fdf3f2' : '#fff', borderRadius: '8px' }" class="wx-product-image-editor-46">
              <span @pointerdown="startGrip($event, l)" title="Drag to reorder" class="wx-product-image-editor-47">
                <span v-for="r in [0, 1, 2]" :key="r" class="wx-product-image-editor-48"><span class="wx-product-image-editor-49" /><span class="wx-product-image-editor-49" /></span>
              </span>
              <span :style="{ background: cw.dark ? PTE_C.z800 : PTE_C.z100, color: l.color }" class="wx-product-image-editor-50">{{ l.type === "art" ? l.mark : "T" }}</span>
              <span class="wx-product-image-editor-51">
                <span class="wx-product-image-editor-52">{{ l.name }}</span>
                <span class="wx-product-image-editor-37">{{ l.type === "art" ? "Artwork" : "Text · " + fontOf(l).label }} · {{ ieZone(l) }} {{ ieInches(l.w) }}</span>
              </span>
              <span class="wx-product-image-editor-53">
                <button title="Duplicate" @click.stop="duplicateLayer(l)" class="wx-product-image-editor-54">⧉</button>
                <button title="Delete" @click.stop="setLayers(layers.filter((x) => x.id !== l.id), null)" class="wx-product-image-editor-54">✕</button>
              </span>
            </div>
            <div v-if="!layers.length" class="wx-product-image-editor-55">
              <div class="wx-product-image-editor-56">No artwork on this image</div>
              <div class="wx-product-image-editor-57">Upload a mark, add text, or paste from another variant.</div>
            </div>
          </div>

          <div v-if="sel" class="wx-product-image-editor-58">
            <div class="wx-product-image-editor-59">
              <span class="wx-product-image-editor-section-label">{{ sel.type === "art" ? "Artwork properties" : "Text properties" }}</span>
            </div>
            <div class="wx-product-image-editor-60">
              <div class="wx-product-image-editor-61">
                <div>
                  <div class="wx-product-image-editor-62">Position</div>
                  <div class="wx-product-image-editor-63">{{ Math.round(sel.x) }}% · {{ Math.round(sel.y) }}%</div>
                </div>
                <div>
                  <div class="wx-product-image-editor-62">Size</div>
                  <div class="wx-product-image-editor-63">{{ Math.round(sel.w) }}% wide</div>
                </div>
              </div>
              <div class="wx-product-image-editor-64">Reads as <strong class="wx-product-image-editor-65">{{ ieZone(sel) }} · {{ ieInches(sel.w) }}</strong> on the imprint record</div>

              <div v-if="sel.type === 'text'" class="wx-product-image-editor-66">
                <div class="wx-product-image-editor-62">Text</div>
                <input :value="sel.text" @input="onTextInput"
                  class="wx-product-image-editor-67" />
                <div class="wx-product-image-editor-68">
                  <button v-for="f in IE_FONTS" :key="f.id" @click="patchSel({ font: f.id })" :style="{ borderRadius: '6px', fontSize: '12px', fontFamily: f.stack, border: '1px solid ' + (sel.font === f.id ? PTE_C.ink : PTE_C.z200), background: sel.font === f.id ? PTE_C.ink : '#fff', color: sel.font === f.id ? '#fff' : PTE_C.z700 }" class="wx-product-image-editor-69">{{ f.label }}</button>
                </div>
              </div>

              <div v-if="sel.type === 'art'" class="wx-product-image-editor-70">
                <span class="wx-product-image-editor-71">Remove white background</span>
                <span @click="patchSel({ removeWhite: !sel.removeWhite })" :style="{ background: sel.removeWhite ? PTE_C.ink : PTE_C.z300 }" class="wx-product-image-editor-72">
                  <span :style="{ left: sel.removeWhite ? '18px' : '2px' }" class="wx-product-image-editor-73" />
                </span>
              </div>

              <div class="wx-product-image-editor-74">Recolor</div>
              <div class="wx-loading-overlay-2">
                <button v-for="c in swatches" :key="c" @click="patchSel({ color: c })" :title="c" :style="swatchStyle(c, true)" />
              </div>
            </div>
          </div>
        </div>

        <div class="wx-product-image-editor-75">
          <div class="wx-roster-assign-field-14"><span class="wx-product-image-editor-section-label">Image caption</span></div>
          <div class="wx-product-image-editor-76">{{ product.title }} — {{ cw.name }} ({{ view.name.toLowerCase() }})</div>
        </div>
      </div>
    </div>

    <div v-if="panel === 'upload'" @click="panel = null" class="wx-product-image-editor-77">
      <div @click.stop class="wx-product-image-editor-78">
        <div class="wx-product-image-editor-79">
          <span class="wx-product-image-editor-80">Upload image</span>
          <button @click="panel = null" class="wx-product-image-editor-81">✕</button>
        </div>
        <div class="wx-product-image-editor-82">
          <div class="wx-product-image-editor-83">
            <div class="wx-product-image-editor-84">Drag and drop artwork here</div>
            <div class="wx-batch-decorate-view-20">or click to browse · .gif, .jpg, .png, .svg</div>
          </div>
          <div class="wx-create-template-modal-7">
            <span class="wx-product-image-editor-section-label">Team artwork library</span>
            <span class="wx-product-image-editor-44">Lives on the team — persists across seasons</span>
          </div>
          <div class="wx-product-image-editor-85">
            <div v-for="a in library" :key="a.id" @click="pick = a.id" :style="{ borderRadius: '8px', border: '1px solid ' + (pick === a.id ? PTE_C.ink : PTE_C.z200), background: pick === a.id ? PTE_C.z50 : '#fff' }" class="wx-product-image-editor-86">
              <span class="wx-product-image-editor-87">{{ a.mark }}</span>
              <span class="wx-product-image-editor-88">{{ a.name }}</span>
              <span class="wx-product-image-editor-89">{{ a.meta }}</span>
            </div>
          </div>
          <div class="wx-product-image-editor-90">
            <button @click="pick = null" class="wx-product-image-editor-91">{{ pick ? "Remove " + (library.find((a) => a.id === pick) || {}).name : "Nothing selected" }}</button>
            <button @click="doInsert" class="wx-product-image-editor-7">Insert image</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="toast" class="wx-product-image-editor-92">{{ toast }}</div>
  </div>
</template>

<script>
// Vue conversion of ProductImageEditor (workspace asset 28, pulled forward
// for phase 9) — artwork placement across the variant image set. Copy a layer
// once and paste it into the ticked variants; ink flips for contrast on dark
// bodies. The original's unused `imgStyle`/`sectionLabel` consts are not
// carried (classes carry those styles); `divider` is expanded per use.
import { pteMeta, PTE_C } from "./pte-shared.js";
import { IE_FONTS, IE_VIEWS, ieColorways, ieTeamArt, ieTeamName, ieZone, ieInches } from "./ie-shared.js";

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export default {
  name: "WxProductImageEditor",
  props: { product: {}, store: {}, onBack: Function, onSave: {} },
  data() {
    const library = ieTeamArt(this.store);
    const colorways = ieColorways(this.product);
    const teamInk = (this.store.teamColors && this.store.teamColors[0]) || PTE_C.ink;
    const m = pteMeta(this.product);
    const initial = {};
    colorways.forEach((c) => IE_VIEWS.forEach((v) => { initial[c.id + "-" + v.id] = []; }));
    if (["draft", "submitted", "approved", "rejected"].includes(m.deco)) {
      initial["primary-front"] = [{ id: "l1", type: "art", src: "primary", name: library[0].name, mark: library[0].mark, x: 34, y: 43, w: 14, rot: 0, fx: 1, fy: 1, color: teamInk, removeWhite: true }];
      initial["primary-back"] = [{ id: "l2", type: "text", name: library[1].mark, text: library[1].mark, x: 50, y: 40, w: 38, rot: 0, fx: 1, fy: 1, color: teamInk, font: "block" }];
    }
    return {
      layersBy: initial,
      active: "primary-front",
      selectedId: ((initial["primary-front"] || [])[0] || {}).id || null,
      checked: {},
      clipboard: null,
      panel: null,
      pick: library[0].id,
      undoStack: [],
      redoStack: [],
      toast: null,
      saved: true,
      // Layer type is drawn in px, so the canvas width has to be real: a % width
      // can only stay truthful against the inch readout if the glyphs fit their box.
      canvasW: 520,
      PTE_C, IE_FONTS, IE_VIEWS,
      toolBtn: { display: "flex", alignItems: "center", gap: "6px", padding: "7px 10px", borderRadius: "6px", border: "0", background: "none", fontFamily: "inherit", fontSize: "12.5px", color: PTE_C.z700, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 },
    };
  },
  computed: {
    m() { return pteMeta(this.product); },
    colorways() { return ieColorways(this.product); },
    library() { return ieTeamArt(this.store); },
    swatches() {
      // Near-blacks and near-whites collapse so the row never shows two swatches
      // a printer would treat as the same ink.
      const norm = (c) => { const h = String(c).toLowerCase(); if (/^#(0[0-9a-f]|1[0-8])/.test(h)) return "#09090b"; if (/^#(f[0-9a-f]){1,3}/.test(h)) return "#ffffff"; return h; };
      const all = ["#ffffff", "#09090b"].concat(this.store.teamColors || []);
      return all.filter((c, i) => c && all.findIndex((x) => norm(x) === norm(c)) === i).slice(0, 5);
    },
    teamInk() { return (this.store.teamColors && this.store.teamColors[0]) || PTE_C.ink; },
    cw() { return this.colorways.find((c) => c.id === this.active.split("-")[0]) || this.colorways[0]; },
    view() { return IE_VIEWS.find((v) => v.id === this.active.split("-")[1]) || IE_VIEWS[0]; },
    layers() { return this.layersBy[this.active] || []; },
    sel() { return this.layers.find((l) => l.id === this.selectedId) || null; },
    checkedIds() { return Object.keys(this.checked).filter((k) => this.checked[k]); },
    photoSrc() { return this.product.photo ? `assets/products/${this.product.photo}.png` : null; },
  },
  mounted() {
    const el = this.$refs.canvas;
    if (!el) return;
    const read = () => { const w = el.getBoundingClientRect().width; if (w) this.canvasW = w; };
    read();
    if (!window.ResizeObserver) {
      window.addEventListener("resize", read);
      this._cleanupResize = () => window.removeEventListener("resize", read);
      return;
    }
    const ro = new ResizeObserver(read);
    ro.observe(el);
    this._cleanupResize = () => ro.disconnect();
  },
  beforeUnmount() {
    this._cleanupResize && this._cleanupResize();
    clearTimeout(this._toastTimer);
  },
  methods: {
    ieZone, ieInches,
    fontOf(l) { return IE_FONTS.find((x) => x.id === l.font) || IE_FONTS[0]; },
    fitPx(text, wPct, inset, cap, ratio) {
      const n = Math.max(1, String(text == null ? "" : text).length);
      return Math.max(6, Math.min(cap, (this.canvasW * wPct / 100) * inset / (n * ratio)));
    },
    flash(msg) { clearTimeout(this._toastTimer); this.toast = msg; this._toastTimer = setTimeout(() => (this.toast = null), 2400); },
    snap() { const o = {}; const cur = this.layersBy; Object.keys(cur).forEach((k) => { o[k] = cur[k].map((l) => ({ ...l })); }); return o; },
    pushUndo() { this.undoStack = [...this.undoStack, this.snap()].slice(-40); this.redoStack = []; },
    commit(next) { this.pushUndo(); this.layersBy = next; this.saved = false; },
    setLayers(list, nextSel) { this.commit({ ...this.layersBy, [this.active]: list }); if (nextSel !== undefined) this.selectedId = nextSel; },
    patchSel(patch) { if (!this.sel) return; this.setLayers(this.layers.map((l) => l.id === this.sel.id ? { ...l, ...patch } : l)); },
    needSel() { if (!this.sel) { this.flash("Select a layer first"); return true; } return false; },
    startDrag(e, layer, mode, corner) {
      e.preventDefault(); e.stopPropagation();
      const rect = this.$refs.canvas && this.$refs.canvas.getBoundingClientRect();
      if (!rect) return;
      const start = { mx: e.clientX, my: e.clientY, x: layer.x, y: layer.y, w: layer.w };
      this.selectedId = layer.id;
      this.pushUndo();
      const move = (ev) => {
        const dx = ((ev.clientX - start.mx) / rect.width) * 100;
        const dy = ((ev.clientY - start.my) / rect.height) * 100;
        const key = this.active;
        this.layersBy = { ...this.layersBy, [key]: (this.layersBy[key] || []).map((l) => {
          if (l.id !== layer.id) return l;
          if (mode === "move") return { ...l, x: clamp(start.x + dx, 3, 97), y: clamp(start.y + dy, 3, 97) };
          const sign = (corner === "se" || corner === "ne") ? 1 : -1;
          return { ...l, w: clamp(start.w + dx * 2 * sign, 6, 90) };
        }) };
        this.saved = false;
      };
      const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    },
    startGrip(e, layer) {
      e.preventDefault(); e.stopPropagation();
      const list = this.layers;
      const from = list.findIndex((l) => l.id === layer.id);
      const startY = e.clientY;
      let to = from;
      const move = (ev) => { to = clamp(from - Math.round((ev.clientY - startY) / 56), 0, list.length - 1); };
      const up = () => {
        window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
        if (to !== from) { const next = list.slice(); const [item] = next.splice(from, 1); next.splice(to, 0, item); this.setLayers(next); }
      };
      this.selectedId = layer.id;
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    },
    swatchStyle(c, big) {
      return { width: big ? "28px" : "20px", height: big ? "28px" : "20px", borderRadius: "5px", background: c, cursor: "pointer", flexShrink: 0, padding: "0",
        border: "1px solid " + (String(c).toLowerCase() === "#ffffff" ? PTE_C.z300 : "transparent"),
        boxShadow: this.sel && String(this.sel.color).toLowerCase() === String(c).toLowerCase() ? "0 0 0 2px " + PTE_C.ink : "none" };
    },
    doCopy() { if (this.needSel()) return; this.clipboard = { ...this.sel }; this.flash("Copied " + this.sel.name); },
    doPaste() {
      if (!this.clipboard) { this.flash("Nothing in the clipboard — copy a layer first"); return; }
      if (!this.checkedIds.length) { this.flash("Tick the variants to paste into"); return; }
      const next = { ...this.layersBy };
      this.checkedIds.forEach((vid, i) => {
        const dark = (this.colorways.find((c) => c.id === vid.split("-")[0]) || {}).dark;
        const lc = String(this.clipboard.color).toLowerCase();
        const color = lc === "#ffffff" && !dark ? PTE_C.ink : ((lc === "#09090b" || lc === "#0e0e10") && dark ? "#ffffff" : this.clipboard.color);
        next[vid] = [...(next[vid] || []), { ...this.clipboard, color, id: "l" + Date.now() + "_" + i }];
      });
      this.commit(next);
      this.flash("Pasted " + this.clipboard.name + " into " + this.checkedIds.length + " variant" + (this.checkedIds.length === 1 ? "" : "s") + " — ink flipped for contrast");
    },
    doUndo() {
      if (!this.undoStack.length) { this.flash("Nothing to undo"); return; }
      const prev = this.undoStack[this.undoStack.length - 1];
      this.redoStack = [...this.redoStack, this.snap()];
      this.undoStack = this.undoStack.slice(0, -1);
      this.layersBy = prev;
      this.saved = false;
    },
    doRedo() {
      if (!this.redoStack.length) { this.flash("Nothing to redo"); return; }
      const next = this.redoStack[this.redoStack.length - 1];
      this.undoStack = [...this.undoStack, this.snap()];
      this.redoStack = this.redoStack.slice(0, -1);
      this.layersBy = next;
      this.saved = false;
    },
    // A new layer never lands under one already on this variant.
    freeY(base) { return clamp(base + (this.layers.length ? 12 * this.layers.length : 0), 12, 64); },
    doInsert() {
      const art = this.library.find((a) => a.id === this.pick);
      if (!art) { this.flash("Pick an artwork file first"); return; }
      const layer = { id: "l" + Date.now(), type: "art", src: art.id, name: art.name, mark: art.mark, x: 50, y: this.freeY(44), w: art.w, rot: 0, fx: 1, fy: 1, color: this.cw.dark ? "#ffffff" : this.teamInk, removeWhite: true };
      this.setLayers([...this.layers, layer], layer.id);
      this.panel = null;
      this.flash("Inserted " + art.name);
    },
    doAddText() {
      const label = ieTeamName(this.store);
      const layer = { id: "l" + Date.now(), type: "text", name: label, text: label, x: 50, y: this.freeY(44), w: 34, rot: 0, fx: 1, fy: 1, color: this.cw.dark ? "#ffffff" : this.teamInk, font: "block" };
      this.setLayers([...this.layers, layer], layer.id);
    },
    duplicateLayer(l) {
      const clone = { ...l, id: "l" + Date.now(), x: clamp(l.x + 4, 3, 97), y: clamp(l.y + 4, 3, 97) };
      this.setLayers([...this.layers, clone], clone.id);
    },
    onTextInput(e) {
      const sel = this.sel;
      if (!sel) return;
      const v = e.target.value;
      this.layersBy = { ...this.layersBy, [this.active]: (this.layersBy[this.active] || []).map((l) => l.id === sel.id ? { ...l, text: v, name: v || "Text" } : l) };
      this.saved = false;
    },
    doSaveAll() {
      const images = Object.keys(this.layersBy).filter((k) => (this.layersBy[k] || []).length).length;
      const dirty = !this.saved;
      this.saved = true;
      this.onSave && this.onSave({ dirty, images, zone: this.sel ? ieZone(this.sel) : (this.layersBy["primary-front"] || [])[0] ? ieZone(this.layersBy["primary-front"][0]) : "Left chest" });
      this.flash(images ? "Saved placement on " + images + " product image" + (images === 1 ? "" : "s") + " — renders re-queued" : "Saved — no artwork placed yet");
    },
  },
};
</script>
