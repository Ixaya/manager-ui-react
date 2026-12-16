import { jsxs as I, jsx as r } from "react/jsx-runtime";
import { c as N } from "../chunks/cx-BFx_MIdH.js";
import { u as x } from "../chunks/field-DMYDqTvq.js";
import { u as y } from "../chunks/ids-FY3T39z9.js";
/* empty css                       */
function B({
  type: t = "text",
  size: s = "md",
  id: l,
  value: u,
  onChange: m,
  autocomplete: o,
  readonly: p = !1,
  numeric: c = !1,
  prefix: a,
  suffix: e,
  invalid: g = !1,
  className: v,
  style: f,
  ...n
}) {
  const h = y(), i = x(`${h}-input`), _ = l ?? i.id, d = g || i.invalid;
  return /* @__PURE__ */ I(
    "div",
    {
      className: N(
        "mgr-input",
        `mgr-input--${s}`,
        d && "mgr-input--invalid",
        n.disabled && "mgr-input--disabled",
        c && "mgr-input--numeric",
        v
      ),
      style: f,
      children: [
        a != null && /* @__PURE__ */ r("span", { className: "mgr-input__affix", "aria-hidden": "true", children: a }),
        /* @__PURE__ */ r(
          "input",
          {
            ...n,
            id: _,
            className: "mgr-input__native",
            type: t,
            value: u ?? "",
            onChange: (b) => m?.(b.target.value),
            autoComplete: o,
            readOnly: p,
            "aria-invalid": d || void 0,
            "aria-describedby": i.describedBy,
            "aria-required": i.required || void 0
          }
        ),
        e != null && /* @__PURE__ */ r("span", { className: "mgr-input__affix", "aria-hidden": "true", children: e })
      ]
    }
  );
}
export {
  B as MgrInput
};
//# sourceMappingURL=MgrInput.js.map
