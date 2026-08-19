// Vue conversion of the useTspReveal hook (workspace asset 5).
// Reveal hook — visible state is the BASE/resting style; we start hidden and
// flip to visible via a timer (fires regardless of paint/animation timeline).
// If the transition can't tick, the committed style is still visible — content
// is never left invisible (critical for frame-boot / export / non-paint).
import { ref, onMounted, onBeforeUnmount } from "vue";

export function useTspReveal() {
  const reduce = typeof window !== "undefined" && window.matchMedia
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const on = ref(reduce); // reduced motion → already visible, no motion
  let t;
  onMounted(() => {
    if (reduce) return;
    t = setTimeout(() => { on.value = true; }, 40);
  });
  onBeforeUnmount(() => clearTimeout(t));
  // i = stagger index
  return (i = 0) => {
    if (reduce) return null;
    return {
      opacity: on.value ? 1 : 0,
      transform: on.value ? "none" : "translateY(18px)",
      transition: `opacity .72s cubic-bezier(.2,.7,.2,1) ${i * 0.07}s, transform .72s cubic-bezier(.2,.7,.2,1) ${i * 0.07}s`,
      willChange: "opacity, transform",
    };
  };
}
