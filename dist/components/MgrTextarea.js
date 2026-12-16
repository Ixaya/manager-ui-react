import { jsxs as l, jsx as q } from "react/jsx-runtime";
import { forwardRef as L, useRef as M, useCallback as T, useLayoutEffect as $ } from "react";
import { c as k } from "../chunks/cx-CcykAxZN.js";
import { u as B } from "../chunks/field-D0kr0Aqx.js";
import { u as E, a as F } from "../chunks/state-D-mntTxf.js";
const D = L(function({
  id: o,
  name: c,
  placeholder: u,
  rows: d = 4,
  maxlength: r,
  disabled: f = !1,
  readonly: m = !1,
  invalid: g = !1,
  autoGrow: i = !1,
  value: x,
  defaultValue: v,
  onChange: h,
  className: p,
  ...y
}, t) {
  const b = E(), a = B(`${b}-textarea`), [s, C] = F(x, v ?? "", h), _ = o ?? a.id, I = g || a.invalid, N = (s ?? "").length, n = M(null), j = T(
    (e) => {
      n.current = e, typeof t == "function" ? t(e) : t && (t.current = e);
    },
    [t]
  );
  return $(() => {
    const e = n.current;
    !e || !i || (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`);
  }, [i, s]), /* @__PURE__ */ l("div", { className: k("mgr-textarea", p), children: [
    /* @__PURE__ */ q(
      "textarea",
      {
        ref: j,
        id: _,
        value: s ?? "",
        onChange: (e) => C(e.target.value),
        className: "mgr-control mgr-textarea__native",
        name: c,
        rows: d,
        placeholder: u,
        maxLength: r,
        disabled: f,
        readOnly: m,
        "aria-invalid": I || void 0,
        "aria-describedby": a.describedBy,
        "aria-required": a.required || void 0,
        ...y
      }
    ),
    r ? /* @__PURE__ */ l("p", { className: "mgr-textarea__counter", "aria-hidden": "true", children: [
      N,
      " / ",
      r
    ] }) : null
  ] });
});
export {
  D as MgrTextarea
};
