import { jsxs as i, jsx as r } from "react/jsx-runtime";
import { c as t } from "../chunks/cx-BFx_MIdH.js";
/* empty css                       */
const l = {
  sm: "var(--mgr-size-icon-sm)",
  md: "var(--mgr-size-icon-lg)",
  lg: "var(--mgr-size-control-lg)"
};
function p({ size: s = "md", label: o = "Loading", decorative: e = !1, className: a, style: c }) {
  const n = l[s];
  return /* @__PURE__ */ i("span", { className: t("mgr-spinner", `mgr-spinner--${s}`, a), role: e ? void 0 : "status", style: c, children: [
    /* @__PURE__ */ i(
      "svg",
      {
        className: "mgr-spinner__ring",
        width: n,
        height: n,
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        focusable: "false",
        children: [
          /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "9", stroke: "var(--mgr-color-border-subtle)", strokeWidth: "2.5" }),
          /* @__PURE__ */ r("path", { d: "M21 12a9 9 0 0 0-9-9", stroke: "var(--mgr-color-accent-base)", strokeWidth: "2.5", strokeLinecap: "round" })
        ]
      }
    ),
    !e && /* @__PURE__ */ r("span", { className: "mgr-visually-hidden", children: o })
  ] });
}
export {
  p as MgrSpinner
};
//# sourceMappingURL=MgrSpinner.js.map
