<script>
// Vue conversion of SFGlobalStyle (storefront asset 3) — global CSS injected
// once while mounted. A render function with innerHTML keeps the CSS raw:
// {{ }} would HTML-escape the quoted font names (invalid CSS in a real
// <style> tag), which React's raw style children don't.
import { h } from "vue";
import { SF } from "./sf-shared.js";

const css = `
      .sf-scope, .sf-scope *{ box-sizing:border-box; }
      .sf-scope{ font-family:${SF.body}; color:${SF.ink}; -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility; }
      .sf-scope ::-webkit-scrollbar{ width:0; height:0; }
      .sf-display{ font-family:${SF.display}; }
      .sf-mono{ font-family:${SF.mono}; }
      .sf-up{ text-transform:uppercase; letter-spacing:.08em; }
      .sf-tap{ cursor:pointer; -webkit-tap-highlight-color:transparent; transition:transform .12s ease, opacity .12s ease, background .14s ease, border-color .14s ease, box-shadow .14s ease; }
      .sf-tap:active{ transform:scale(.975); }
      .sf-press:active{ transform:scale(.97); }
      .sf-card-hover{ transition:box-shadow .18s ease, transform .18s ease; }
      @media (hover:hover){ .sf-card-hover:hover{ box-shadow:${SF.shadowCard}; transform:translateY(-2px); } }
      @media (hover:hover){ .sf-link:hover{ opacity:.6; } }
      .sf-fade{ animation:sfIn .3s ease; }
      .sf-rise{ animation:sfIn .34s cubic-bezier(.2,.8,.2,1); }
      @keyframes sfFade{ from{opacity:0} to{opacity:1} }
      @keyframes sfRise{ from{opacity:0; transform:translateY(12px)} to{opacity:1; transform:translateY(0)} }
      @keyframes sfIn{ from{transform:translateY(8px)} to{transform:translateY(0)} }
      @keyframes sfSheetUp{ from{transform:translateY(100%)} to{transform:translateY(0)} }
      @keyframes sfSheetDown{ from{transform:translateY(0)} to{transform:translateY(100%)} }
      @keyframes sfPop{ from{opacity:0;transform:translateY(8px) scale(.95)} to{opacity:1;transform:translateY(0) scale(1)} }
      @keyframes sfPopOut{ from{opacity:1;transform:scale(1)} to{opacity:0;transform:scale(.96) translateY(4px)} }
      @keyframes sfOverlay{ from{opacity:0} to{opacity:1} }
      @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:1ms!important;transition-duration:1ms!important}}
      @keyframes sfShimmer{ 0%{background-position:-200% 0} 100%{background-position:200% 0} }
      .sf-input{ width:100%; border:1px solid ${SF.field}; border-radius:4px; background:#fff; padding:16px 12px; font-size:14px; font-family:${SF.body}; color:${SF.ink}; outline:none; transition:border-color .15s; }
      .sf-input:focus{ border-color:${SF.ink}; }
      .sf-input::placeholder{ color:${SF.muted2}; }
      .sf-label{ font-size:11px; font-weight:500; letter-spacing:0; text-transform:none; color:${SF.muted}; margin-bottom:8px; display:block; }
    `;

export default {
  name: "SFGlobalStyle",
  render() {
    return h("style", { innerHTML: css });
  },
};
</script>
