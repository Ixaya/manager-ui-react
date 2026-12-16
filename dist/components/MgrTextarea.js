import { jsxs as s, jsx as v } from "react/jsx-runtime";
import { useRef as y, useEffect as _ } from "react";
import { u as b } from "../chunks/field-DMYDqTvq.js";
import { u as j } from "../chunks/ids-FY3T39z9.js";
/* empty css                       */
function $({
  id: o,
  value: t,
  onChange: d,
  rows: l = 4,
  maxlength: a,
  readonly: c = !1,
  invalid: m = !1,
  autoGrow: i = !1,
  className: f,
  ...u
}) {
  const g = j(), r = b(`${g}-textarea`), h = o ?? r.id, x = m || r.invalid, n = y(null), p = (t ?? "").length;
  return _(() => {
    const e = n.current;
    !e || !i || (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`);
  }, [t, i]), /* @__PURE__ */ s("div", { className: "mgr-textarea", children: [
    /* @__PURE__ */ v(
      "textarea",
      {
        ...u,
        ref: n,
        id: h,
        className: ["mgr-control", "mgr-textarea__native", f].filter(Boolean).join(" "),
        rows: l,
        maxLength: a,
        readOnly: c,
        value: t ?? "",
        onChange: (e) => d?.(e.target.value),
        "aria-invalid": x || void 0,
        "aria-describedby": r.describedBy,
        "aria-required": r.required || void 0
      }
    ),
    a !== void 0 && /* @__PURE__ */ s("p", { className: "mgr-textarea__counter", "aria-hidden": "true", children: [
      p,
      " / ",
      a
    ] })
  ] });
}
export {
  $ as MgrTextarea
};
//# sourceMappingURL=MgrTextarea.js.map
