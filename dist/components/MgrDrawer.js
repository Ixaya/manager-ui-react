import { jsx as r, jsxs as o } from "react/jsx-runtime";
import { useRef as _, useCallback as v, useEffect as p } from "react";
import { createPortal as y } from "react-dom";
import { u as b } from "../chunks/useFocusTrap-1Rocptc6.js";
import { u as k } from "../chunks/state-D-mntTxf.js";
const N = {
  sm: "var(--mgr-size-drawer-sm)",
  md: "var(--mgr-size-drawer)",
  lg: "var(--mgr-size-drawer-lg)"
};
function I({
  title: m,
  description: l = "",
  side: u = "end",
  size: g = "md",
  dismissible: n = !0,
  closeLabel: f = "Close",
  open: a = !1,
  onClose: i,
  footer: s,
  children: w
}) {
  const d = k(), c = _(null);
  b(c, a);
  const t = v(() => {
    n && i?.();
  }, [n, i]);
  return p(() => {
    if (!a) return;
    const e = (h) => {
      h.key === "Escape" && t();
    };
    return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
  }, [a, t]), !a || typeof document > "u" ? null : y(
    /* @__PURE__ */ r(
      "div",
      {
        className: `mgr-drawer mgr-drawer--${u}`,
        onClick: (e) => e.target === e.currentTarget ? t() : void 0,
        children: /* @__PURE__ */ o(
          "div",
          {
            ref: c,
            className: "mgr-drawer__panel",
            style: { maxWidth: N[g] },
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": `${d}-title`,
            "aria-describedby": l ? `${d}-description` : void 0,
            tabIndex: -1,
            children: [
              /* @__PURE__ */ o("header", { className: "mgr-drawer__header", children: [
                /* @__PURE__ */ o("div", { className: "mgr-drawer__heading", children: [
                  /* @__PURE__ */ r("h2", { id: `${d}-title`, className: "mgr-drawer__title", children: m }),
                  l ? /* @__PURE__ */ r("p", { id: `${d}-description`, className: "mgr-drawer__description", children: l }) : null
                ] }),
                n ? /* @__PURE__ */ r("button", { className: "mgr-drawer__close", type: "button", "aria-label": f, onClick: t, children: /* @__PURE__ */ r("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r("path", { d: "M4 4l8 8M12 4l-8 8", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }) }) }) : null
              ] }),
              /* @__PURE__ */ r("div", { className: "mgr-drawer__body", children: w }),
              s ? /* @__PURE__ */ r("footer", { className: "mgr-drawer__footer", children: s }) : null
            ]
          }
        )
      }
    ),
    document.body
  );
}
export {
  I as MgrDrawer
};
