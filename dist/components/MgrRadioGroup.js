import { jsxs as s, jsx as r } from "react/jsx-runtime";
import { c as B } from "../chunks/cx-CcykAxZN.js";
import { R as C } from "../chunks/radio-group-DczxpAmT.js";
import { u as I, a as R } from "../chunks/state-D-mntTxf.js";
function y({
  legend: d,
  hint: o,
  error: e = null,
  name: t,
  disabled: l = !1,
  required: u = !1,
  value: c,
  defaultValue: m,
  onChange: g,
  className: p,
  children: v,
  ...f
}) {
  const a = I(), h = t ?? `${a}-radio`, i = o ? `${a}-hint` : void 0, n = e ? `${a}-error` : void 0, N = [i, n].filter(Boolean).join(" ") || void 0, [_, x] = R(c, m ?? null, g);
  return /* @__PURE__ */ s(
    "fieldset",
    {
      className: B("mgr-radio-group", p),
      disabled: l,
      "aria-invalid": e ? "true" : void 0,
      ...f,
      children: [
        /* @__PURE__ */ s("legend", { className: "mgr-radio-group__legend", children: [
          d,
          u ? /* @__PURE__ */ r("span", { className: "mgr-radio-group__required", "aria-hidden": "true", children: "*" }) : null
        ] }),
        /* @__PURE__ */ r(
          C.Provider,
          {
            value: {
              name: h,
              value: _,
              invalid: !!e,
              describedBy: N,
              select: (j) => {
                l || x(j);
              }
            },
            children: /* @__PURE__ */ r("div", { className: "mgr-radio-group__items", children: v })
          }
        ),
        o ? /* @__PURE__ */ r("p", { id: i, className: "mgr-hint", children: o }) : null,
        e ? /* @__PURE__ */ r("p", { id: n, className: "mgr-error", role: "alert", children: e }) : null
      ]
    }
  );
}
export {
  y as MgrRadioGroup
};
