import { jsxs as _, jsx as r } from "react/jsx-runtime";
import { useRef as k, useState as w, useCallback as C, useImperativeHandle as Z, useEffect as ee } from "react";
import { c as y } from "../chunks/cx-BFx_MIdH.js";
import { u as oe } from "../chunks/useClickOutside-D9mly_eE.js";
import { u as te } from "../chunks/field-DMYDqTvq.js";
import { u as re } from "../chunks/ids-FY3T39z9.js";
/* empty css                       */
function de({
  options: i,
  id: A,
  name: V,
  size: O = "md",
  placeholder: W = "",
  value: c = null,
  onChange: I,
  disabled: b = !1,
  invalid: j = !1,
  emptyText: F = "No matches",
  resultsNoun: H = "results",
  className: K,
  ref: T
}) {
  const p = re(), f = te(`${p}-combobox`), x = k(null), m = k(null), D = k(null), [t, h] = w(!1), [N, v] = w(""), [n, a] = w(-1), M = `${p}-listbox`, g = (e) => `${p}-option-${e}`, Q = A ?? f.id, L = j || f.invalid, R = i.find((e) => e.value === c) ?? null, U = t ? N : R?.label ?? "", l = (() => {
    const e = N.trim().toLowerCase();
    return !t || e === "" ? i : i.filter((o) => o.label.toLowerCase().includes(e));
  })(), z = t && n >= 0 && l[n] ? g(n) : void 0, u = C(() => {
    h(!1), v(""), a(-1);
  }, []);
  oe(x, t, u), Z(T, () => ({ focus: () => m.current?.focus() }), []);
  const d = C(
    (e, o) => {
      for (let s = e + o; s >= 0 && s < l.length; s += o)
        if (!l[s]?.disabled) return s;
      return e;
    },
    [l]
  ), $ = C(() => {
    if (n < 0) return;
    const e = g(n), o = D.current?.querySelector(`#${typeof CSS < "u" ? CSS.escape(e) : e}`);
    typeof o?.scrollIntoView == "function" && o.scrollIntoView({ block: "nearest" });
  }, [n]);
  ee(() => {
    t && $();
  }, [t, n, $]);
  function S() {
    b || t || (h(!0), v(""), a(d(-1, 1)));
  }
  function B(e) {
    if (!t) {
      S();
      return;
    }
    if (l.length === 0) return;
    const o = d(n, e);
    a(o === n && e === 1 ? d(-1, 1) : o);
  }
  function E(e) {
    e.disabled || (I?.(e.value), u(), m.current?.focus());
  }
  function G(e) {
    const o = e.target.value;
    v(o), h(!0);
    const s = o.trim().toLowerCase(), q = s === "" ? i : i.filter((Y) => Y.label.toLowerCase().includes(s));
    a(q.length > 0 && !q[0]?.disabled ? 0 : -1);
  }
  function J(e) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault(), B(1);
        break;
      case "ArrowUp":
        e.preventDefault(), B(-1);
        break;
      case "Home":
        if (!t) return;
        e.preventDefault(), a(d(-1, 1));
        break;
      case "End":
        if (!t) return;
        e.preventDefault(), a(d(l.length, -1));
        break;
      case "Enter": {
        if (!t) return;
        e.preventDefault();
        const o = l[n];
        o && E(o);
        break;
      }
      case "Escape":
        if (!t) return;
        e.preventDefault(), u();
        break;
      case "Tab":
        t && u();
        break;
    }
  }
  function P(e) {
    const o = e.relatedTarget;
    o && x.current?.contains(o) || u();
  }
  function X() {
    I?.(null), m.current?.focus();
  }
  return /* @__PURE__ */ _("div", { ref: x, className: y("mgr-combobox", K), onBlur: P, children: [
    /* @__PURE__ */ _(
      "div",
      {
        className: y(
          "mgr-combobox__control",
          `mgr-combobox__control--${O}`,
          L && "mgr-combobox__control--invalid"
        ),
        children: [
          /* @__PURE__ */ r(
            "input",
            {
              ref: m,
              id: Q,
              className: "mgr-combobox__input",
              value: U,
              type: "text",
              role: "combobox",
              autoComplete: "off",
              name: V,
              placeholder: W,
              disabled: b,
              "aria-expanded": t,
              "aria-controls": M,
              "aria-activedescendant": z,
              "aria-autocomplete": "list",
              "aria-invalid": L || void 0,
              "aria-describedby": f.describedBy,
              "aria-required": f.required || void 0,
              onChange: G,
              onKeyDown: J,
              onMouseDown: S
            }
          ),
          c != null && !b && /* @__PURE__ */ r(
            "button",
            {
              className: "mgr-combobox__clear",
              type: "button",
              "aria-label": "Clear selection",
              onMouseDown: (e) => e.preventDefault(),
              onClick: X,
              children: /* @__PURE__ */ r("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r("path", { d: "M4.5 4.5 11.5 11.5 M11.5 4.5 4.5 11.5", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) })
            }
          ),
          /* @__PURE__ */ r("svg", { className: "mgr-combobox__chevron", viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r("path", { d: "M4 6.5 8 10.5 12 6.5", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) })
        ]
      }
    ),
    t && /* @__PURE__ */ r("ul", { id: M, ref: D, className: "mgr-combobox__listbox", role: "listbox", tabIndex: -1, children: l.length > 0 ? l.map((e, o) => /* @__PURE__ */ _(
      "li",
      {
        id: g(o),
        className: y(
          "mgr-combobox__option",
          o === n && "mgr-combobox__option--active",
          e.value === c && "mgr-combobox__option--selected"
        ),
        role: "option",
        "aria-selected": e.value === c,
        "aria-disabled": e.disabled || void 0,
        onMouseDown: (s) => s.preventDefault(),
        onMouseMove: () => a(o),
        onClick: () => E(e),
        children: [
          /* @__PURE__ */ r("span", { className: "mgr-combobox__option-label", children: e.label }),
          e.hint && /* @__PURE__ */ r("span", { className: "mgr-combobox__option-hint", children: e.hint }),
          e.value === c && /* @__PURE__ */ r("svg", { className: "mgr-combobox__option-tick", viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r("path", { d: "M2.5 6.2 4.9 8.6 9.5 3.6", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round" }) })
        ]
      },
      e.value
    )) : /* @__PURE__ */ r("li", { className: "mgr-combobox__empty", role: "presentation", children: F }) }),
    /* @__PURE__ */ r("p", { className: "mgr-visually-hidden", role: "status", children: t ? `${l.length} ${H}` : "" })
  ] });
}
export {
  de as MgrCombobox
};
//# sourceMappingURL=MgrCombobox.js.map
