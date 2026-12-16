import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { useRef as v, useEffect as y } from "react";
import { createPortal as N } from "react-dom";
import { c as b } from "../chunks/cx-BFx_MIdH.js";
import { u as k } from "../chunks/useFocusTrap-CejuTze8.js";
import { u as x } from "../chunks/useEnterTransition-BgsKLfSX.js";
import { u as E } from "../chunks/ids-FY3T39z9.js";
/* empty css                       */
const $ = {
  sm: "var(--mgr-size-drawer-sm)",
  md: "var(--mgr-size-drawer)",
  lg: "var(--mgr-size-drawer-lg)"
};
function D({
  title: s,
  description: n = "",
  side: u = "end",
  size: f = "md",
  dismissible: t = !0,
  closeLabel: g = "Close",
  open: e = !1,
  onClose: o,
  children: w,
  footer: l,
  className: h
}) {
  const d = E(), m = v(null), p = x(e, "mgr-drawer");
  k(m, e);
  function c() {
    t && o?.();
  }
  return y(() => {
    if (!e || typeof document > "u") return;
    function a(_) {
      _.key === "Escape" && t && o?.();
    }
    return document.addEventListener("keydown", a), () => document.removeEventListener("keydown", a);
  }, [e, t, o]), !e || typeof document > "u" ? null : N(
    /* @__PURE__ */ r(
      "div",
      {
        className: b("mgr-drawer", `mgr-drawer--${u}`, p, h),
        onClick: (a) => a.target === a.currentTarget && c(),
        children: /* @__PURE__ */ i(
          "div",
          {
            ref: m,
            className: "mgr-drawer__panel",
            style: { maxWidth: $[f] },
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": `${d}-title`,
            "aria-describedby": n ? `${d}-description` : void 0,
            tabIndex: -1,
            children: [
              /* @__PURE__ */ i("header", { className: "mgr-drawer__header", children: [
                /* @__PURE__ */ i("div", { className: "mgr-drawer__heading", children: [
                  /* @__PURE__ */ r("h2", { id: `${d}-title`, className: "mgr-drawer__title", children: s }),
                  n && /* @__PURE__ */ r("p", { id: `${d}-description`, className: "mgr-drawer__description", children: n })
                ] }),
                t && /* @__PURE__ */ r("button", { className: "mgr-drawer__close", type: "button", "aria-label": g, onClick: c, children: /* @__PURE__ */ r("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r("path", { d: "M4 4l8 8M12 4l-8 8", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }) }) })
              ] }),
              /* @__PURE__ */ r("div", { className: "mgr-drawer__body", children: w }),
              l && /* @__PURE__ */ r("footer", { className: "mgr-drawer__footer", children: l })
            ]
          }
        )
      }
    ),
    document.body
  );
}
export {
  D as MgrDrawer
};
//# sourceMappingURL=MgrDrawer.js.map
