import { jsxs as i, jsx as b } from "react/jsx-runtime";
import { c } from "../chunks/cx-CcykAxZN.js";
import { MgrSpinner as f } from "./MgrSpinner.js";
function x({
  variant: n = "primary",
  size: t = "md",
  type: o = "button",
  block: m = !1,
  iconOnly: s = !1,
  loading: r = !1,
  disabled: u = !1,
  className: e,
  children: l,
  ...a
}) {
  return /* @__PURE__ */ i(
    "button",
    {
      type: o,
      className: c(
        "mgr-button",
        `mgr-button--${n}`,
        t !== "md" ? `mgr-button--${t}` : null,
        m ? "mgr-button--block" : null,
        s ? "mgr-button--icon" : null,
        e
      ),
      disabled: u || r,
      "aria-busy": r || void 0,
      "aria-disabled": r || void 0,
      ...a,
      children: [
        r ? /* @__PURE__ */ b(f, { size: "sm", decorative: !0, className: "mgr-button__spinner" }) : null,
        l
      ]
    }
  );
}
export {
  x as MgrButton
};
