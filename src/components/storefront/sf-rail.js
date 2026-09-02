// Vue conversion of SFRail (storefront asset 9) — horizontal scroll rail
// (mobile). React.Children.map wrapped each child in a flex cell; here a
// render-function component maps the default slot's vnodes (flattening
// v-for fragments) into the same wrappers.
import { h, Fragment } from "vue";

const flatten = (nodes) => (nodes || []).flatMap((n) => (n && n.type === Fragment ? flatten(n.children) : [n]));

const SFRail = (props, { slots }) =>
  h("div", { class: "sfx-rail-1" },
    flatten(slots.default ? slots.default() : []).map((c) =>
      h("div", { style: { flex: `0 0 ${props.peek !== false ? "74%" : "46%"}` }, class: "sfx-rail-2" }, [c])
    )
  );
SFRail.props = { peek: { type: Boolean, default: true } };

export default SFRail;
