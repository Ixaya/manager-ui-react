import { jsxs as t, jsx as r } from "react/jsx-runtime";
import { c as _ } from "../chunks/cx-BFx_MIdH.js";
import { u as k } from "../chunks/field-DMYDqTvq.js";
import { u as q } from "../chunks/ids-FY3T39z9.js";
/* empty css                       */
function B({
  id: a,
  name: d,
  size: l = "md",
  value: o,
  onChange: c,
  placeholder: i,
  disabled: s = !1,
  invalid: n = !1,
  required: m = !1,
  className: u,
  children: v,
  ...f
}) {
  const g = q(), e = k(`${g}-select`), h = a ?? e.id, p = n || e.invalid, b = m || e.required;
  return /* @__PURE__ */ t("div", { className: _("mgr-select", `mgr-select--${l}`, s && "mgr-select--disabled", u), children: [
    /* @__PURE__ */ t(
      "select",
      {
        ...f,
        id: h,
        name: d,
        className: "mgr-select__native",
        value: o ?? "",
        onChange: (x) => c?.(x.target.value),
        disabled: s,
        "aria-invalid": p || void 0,
        "aria-describedby": e.describedBy,
        "aria-required": b || void 0,
        children: [
          i && /* @__PURE__ */ r("option", { value: "", disabled: !0, children: i }),
          v
        ]
      }
    ),
    /* @__PURE__ */ r("svg", { className: "mgr-select__chevron", viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r("path", { d: "M4 6.5 8 10.5 12 6.5", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) })
  ] });
}
export {
  B as MgrSelect
};
//# sourceMappingURL=MgrSelect.js.map
