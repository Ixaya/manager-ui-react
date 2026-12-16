import { jsxs as b, jsx as c } from "react/jsx-runtime";
import { c as f } from "../chunks/cx-BFx_MIdH.js";
import { MgrSpinner as p } from "./MgrSpinner.js";
/* empty css                       */
function v({
  variant: o = "primary",
  size: t = "md",
  type: m = "button",
  block: s = !1,
  iconOnly: e = !1,
  loading: r = !1,
  disabled: n = !1,
  className: a,
  children: i,
  ...u
}) {
  return /* @__PURE__ */ b(
    "button",
    {
      ...u,
      type: m,
      className: f(
        "mgr-button",
        `mgr-button--${o}`,
        t !== "md" ? `mgr-button--${t}` : "",
        s ? "mgr-button--block" : "",
        e ? "mgr-button--icon" : "",
        a
      ),
      disabled: n || r,
      "aria-busy": r || void 0,
      "aria-disabled": r || void 0,
      children: [
        r && /* @__PURE__ */ c(p, { size: "sm", decorative: !0, className: "mgr-button__spinner" }),
        i
      ]
    }
  );
}
export {
  v as MgrButton
};
//# sourceMappingURL=MgrButton.js.map
