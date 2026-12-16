import { jsxs as c, jsx as i } from "react/jsx-runtime";
import { c as u } from "../chunks/cx-CcykAxZN.js";
import { u as p } from "../chunks/radio-group-DczxpAmT.js";
import { u as g } from "../chunks/state-D-mntTxf.js";
function x({ value: r, disabled: o = !1, id: e, className: d, children: s, ...n }) {
  const a = p(), l = g(), t = e ?? `${l}-radio`, m = a !== null && a.value === r;
  return /* @__PURE__ */ c("label", { className: u("mgr-radio", (o || a === null) && "mgr-radio--disabled", d), children: [
    /* @__PURE__ */ i(
      "input",
      {
        id: t,
        className: "mgr-radio__input",
        type: "radio",
        name: a?.name,
        value: r,
        checked: m,
        disabled: o || a === null,
        "aria-invalid": a?.invalid || void 0,
        "aria-describedby": a?.describedBy,
        onChange: () => a?.select(r),
        ...n
      }
    ),
    /* @__PURE__ */ i("span", { className: "mgr-radio__dot", "aria-hidden": "true" }),
    /* @__PURE__ */ i("span", { className: "mgr-radio__label", children: s })
  ] });
}
export {
  x as MgrRadio
};
