import { jsxs as l, jsx as i } from "react/jsx-runtime";
import { c as p } from "../chunks/cx-BFx_MIdH.js";
import { u } from "../chunks/ids-FY3T39z9.js";
import { u as g } from "../chunks/radioGroup-CJnmS55f.js";
/* empty css                       */
function N({ value: r, disabled: o = !1, id: s, className: d, children: n }) {
  const a = g(), t = u(), m = s ?? `${t}-radio`, c = a?.value === r, e = o || !a;
  return /* @__PURE__ */ l("label", { className: p("mgr-radio", e && "mgr-radio--disabled", d), children: [
    /* @__PURE__ */ i(
      "input",
      {
        id: m,
        className: "mgr-radio__input",
        type: "radio",
        name: a?.name,
        value: r,
        checked: c,
        disabled: e,
        "aria-invalid": a?.invalid || void 0,
        "aria-describedby": a?.describedBy,
        onChange: () => a?.select(r)
      }
    ),
    /* @__PURE__ */ i("span", { className: "mgr-radio__dot", "aria-hidden": "true" }),
    /* @__PURE__ */ i("span", { className: "mgr-radio__label", children: n })
  ] });
}
export {
  N as MgrRadio
};
//# sourceMappingURL=MgrRadio.js.map
