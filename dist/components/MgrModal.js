import { jsx as e, jsxs as m } from "react/jsx-runtime";
import { useRef as _, useCallback as v, useEffect as p } from "react";
import { createPortal as y } from "react-dom";
import { u as b } from "../chunks/useFocusTrap-1Rocptc6.js";
import { u as k } from "../chunks/state-D-mntTxf.js";
const N = {
  sm: "var(--mgr-size-modal-sm)",
  md: "var(--mgr-size-modal-md)",
  lg: "var(--mgr-size-modal-lg)"
};
function $({
  title: c,
  description: d = "",
  size: u = "md",
  dismissible: t = !0,
  closeLabel: f = "Close",
  open: a = !1,
  onClose: n,
  footer: i,
  children: g
}) {
  const l = k(), s = _(null);
  b(s, a);
  const o = v(() => {
    t && n?.();
  }, [t, n]);
  return p(() => {
    if (!a) return;
    const r = (h) => {
      h.key === "Escape" && o();
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [a, o]), !a || typeof document > "u" ? null : y(
    /* @__PURE__ */ e("div", { className: "mgr-modal", onClick: (r) => r.target === r.currentTarget ? o() : void 0, children: /* @__PURE__ */ m(
      "div",
      {
        ref: s,
        className: "mgr-modal__panel",
        style: { maxWidth: N[u] },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": `${l}-title`,
        "aria-describedby": d ? `${l}-description` : void 0,
        tabIndex: -1,
        children: [
          /* @__PURE__ */ m("header", { className: "mgr-modal__header", children: [
            /* @__PURE__ */ m("div", { className: "mgr-modal__heading", children: [
              /* @__PURE__ */ e("h2", { id: `${l}-title`, className: "mgr-modal__title", children: c }),
              d ? /* @__PURE__ */ e("p", { id: `${l}-description`, className: "mgr-modal__description", children: d }) : null
            ] }),
            t ? /* @__PURE__ */ e("button", { className: "mgr-modal__close", type: "button", "aria-label": f, onClick: o, children: /* @__PURE__ */ e("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M4 4l8 8M12 4l-8 8", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }) }) }) : null
          ] }),
          /* @__PURE__ */ e("div", { className: "mgr-modal__body", children: g }),
          i ? /* @__PURE__ */ e("footer", { className: "mgr-modal__footer", children: i }) : null
        ]
      }
    ) }),
    document.body
  );
}
export {
  $ as MgrModal
};
