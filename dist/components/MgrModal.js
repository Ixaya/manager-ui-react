import { jsx as e, jsxs as m } from "react/jsx-runtime";
import { useRef as v, useEffect as y } from "react";
import { createPortal as N } from "react-dom";
import { c as b } from "../chunks/cx-BFx_MIdH.js";
import { u as k } from "../chunks/useFocusTrap-CejuTze8.js";
import { u as x } from "../chunks/useEnterTransition-BgsKLfSX.js";
import { u as E } from "../chunks/ids-FY3T39z9.js";
/* empty css                       */
const M = {
  sm: "var(--mgr-size-modal-sm)",
  md: "var(--mgr-size-modal-md)",
  lg: "var(--mgr-size-modal-lg)"
};
function C({
  title: s,
  description: d = "",
  size: u = "md",
  dismissible: t = !0,
  closeLabel: f = "Close",
  open: r = !1,
  onClose: l,
  children: g,
  footer: n,
  className: h
}) {
  const o = E(), i = v(null), p = x(r, "mgr-fade");
  k(i, r);
  function c() {
    t && l?.();
  }
  return y(() => {
    if (!r || typeof document > "u") return;
    function a(_) {
      _.key === "Escape" && t && l?.();
    }
    return document.addEventListener("keydown", a), () => document.removeEventListener("keydown", a);
  }, [r, t, l]), !r || typeof document > "u" ? null : N(
    /* @__PURE__ */ e("div", { className: b("mgr-modal", p, h), onClick: (a) => a.target === a.currentTarget && c(), children: /* @__PURE__ */ m(
      "div",
      {
        ref: i,
        className: "mgr-modal__panel",
        style: { maxWidth: M[u] },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": `${o}-title`,
        "aria-describedby": d ? `${o}-description` : void 0,
        tabIndex: -1,
        children: [
          /* @__PURE__ */ m("header", { className: "mgr-modal__header", children: [
            /* @__PURE__ */ m("div", { className: "mgr-modal__heading", children: [
              /* @__PURE__ */ e("h2", { id: `${o}-title`, className: "mgr-modal__title", children: s }),
              d && /* @__PURE__ */ e("p", { id: `${o}-description`, className: "mgr-modal__description", children: d })
            ] }),
            t && /* @__PURE__ */ e("button", { className: "mgr-modal__close", type: "button", "aria-label": f, onClick: c, children: /* @__PURE__ */ e("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M4 4l8 8M12 4l-8 8", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }) }) })
          ] }),
          /* @__PURE__ */ e("div", { className: "mgr-modal__body", children: g }),
          n && /* @__PURE__ */ e("footer", { className: "mgr-modal__footer", children: n })
        ]
      }
    ) }),
    document.body
  );
}
export {
  C as MgrModal
};
//# sourceMappingURL=MgrModal.js.map
