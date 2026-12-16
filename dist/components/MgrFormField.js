import { jsxs as c, jsx as r } from "react/jsx-runtime";
import { c as p } from "../chunks/cx-CcykAxZN.js";
import { F as g } from "../chunks/field-D0kr0Aqx.js";
import { u as v } from "../chunks/state-D-mntTxf.js";
function b({
  label: i,
  hint: e,
  error: l = null,
  required: n = !1,
  id: t,
  className: m,
  children: u,
  ...f
}) {
  const o = v(), d = t ?? `${o}-control`, a = e ? `${o}-hint` : void 0, s = l ? `${o}-error` : void 0, h = [a, s].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ c("div", { className: p("mgr-field", m), ...f, children: [
    i ? /* @__PURE__ */ c("label", { className: "mgr-label", htmlFor: d, children: [
      i,
      n ? /* @__PURE__ */ r("span", { className: "mgr-label__required", "aria-hidden": "true", children: "*" }) : null
    ] }) : null,
    /* @__PURE__ */ r(
      g,
      {
        value: { id: d, describedBy: h, invalid: !!l, required: n },
        children: u
      }
    ),
    e ? /* @__PURE__ */ r("p", { id: a, className: "mgr-hint", children: e }) : null,
    l ? /* @__PURE__ */ r("p", { id: s, className: "mgr-error", role: "alert", children: l }) : null
  ] });
}
export {
  b as MgrFormField
};
