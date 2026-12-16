import { jsxs as _, jsx as r } from "react/jsx-runtime";
import { forwardRef as Z, useRef as k, useState as w, useCallback as ee, useImperativeHandle as oe } from "react";
import { c as C } from "../chunks/cx-CcykAxZN.js";
import { u as te } from "../chunks/field-D0kr0Aqx.js";
import { u as re } from "../chunks/useClickOutside-D7vOsj95.js";
import { u as le, a as ne } from "../chunks/state-D-mntTxf.js";
const me = Z(function({
  options: d,
  id: q,
  name: A,
  size: E = "md",
  placeholder: V = "",
  disabled: f = !1,
  invalid: O = !1,
  emptyText: T = "No matches",
  resultsNoun: W = "results",
  value: j,
  defaultValue: F,
  onChange: H,
  className: K
}, R) {
  const p = le(), b = te(`${p}-combobox`), [c, y] = ne(j, F ?? null, H), v = k(null), m = k(null), D = k(null), [t, h] = w(!1), [I, x] = w(""), [a, s] = w(-1), N = `${p}-listbox`, g = (e) => `${p}-option-${e}`, Q = q ?? b.id, M = O || b.invalid, U = d.find((e) => e.value === c) ?? null, z = t ? I : U?.label ?? "", L = I.trim().toLowerCase(), l = !t || L === "" ? d : d.filter((e) => e.label.toLowerCase().includes(L)), G = t && a >= 0 && l[a] !== void 0 ? g(a) : void 0, i = (e, o) => {
    for (let n = e + o; n >= 0 && n < l.length; n += o)
      if (!l[n]?.disabled) return n;
    return e;
  }, J = () => {
    D.current?.querySelector(`#${CSS.escape(g(a))}`)?.scrollIntoView({ block: "nearest" });
  }, u = ee(() => {
    h(!1), x(""), s(-1);
  }, []);
  re(v, t, u);
  const $ = () => {
    f || t || (h(!0), x(""), s(i(-1, 1)));
  }, B = (e) => {
    if (!t) {
      $();
      return;
    }
    if (l.length === 0) return;
    const o = i(a, e);
    s(o === a && e === 1 ? i(-1, 1) : o), window.setTimeout(J, 0);
  }, S = (e) => {
    e.disabled || (y(e.value), u(), m.current?.focus());
  }, P = (e) => {
    x(e), h(!0);
    const o = d.filter((n) => n.label.toLowerCase().includes(e.trim().toLowerCase()));
    s(o.length > 0 && !o[0]?.disabled ? 0 : i(-1, 1));
  }, X = (e) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault(), B(1);
        break;
      case "ArrowUp":
        e.preventDefault(), B(-1);
        break;
      case "Home":
        if (!t) return;
        e.preventDefault(), s(i(-1, 1));
        break;
      case "End":
        if (!t) return;
        e.preventDefault(), s(i(l.length, -1));
        break;
      case "Enter": {
        if (!t) return;
        e.preventDefault();
        const o = l[a];
        o && S(o);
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
  }, Y = (e) => {
    const o = e.relatedTarget;
    o && v.current?.contains(o) || u();
  };
  return oe(R, () => ({ focus: () => m.current?.focus() }), []), /* @__PURE__ */ _("div", { ref: v, className: C("mgr-combobox", K), onBlur: Y, children: [
    /* @__PURE__ */ _("div", { className: C("mgr-combobox__control", `mgr-combobox__control--${E}`, M && "mgr-combobox__control--invalid"), children: [
      /* @__PURE__ */ r(
        "input",
        {
          ref: m,
          id: Q,
          className: "mgr-combobox__input",
          value: z,
          type: "text",
          role: "combobox",
          autoComplete: "off",
          name: A,
          placeholder: V,
          disabled: f,
          "aria-expanded": t,
          "aria-controls": N,
          "aria-activedescendant": G,
          "aria-autocomplete": "list",
          "aria-invalid": M || void 0,
          "aria-describedby": b.describedBy,
          "aria-required": b.required || void 0,
          onChange: (e) => P(e.target.value),
          onKeyDown: X,
          onMouseDown: $
        }
      ),
      c != null && !f ? /* @__PURE__ */ r(
        "button",
        {
          className: "mgr-combobox__clear",
          type: "button",
          "aria-label": "Clear selection",
          onMouseDown: (e) => e.preventDefault(),
          onClick: () => {
            y(null), m.current?.focus();
          },
          children: /* @__PURE__ */ r("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r(
            "path",
            {
              d: "M4.5 4.5 11.5 11.5 M11.5 4.5 4.5 11.5",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.5",
              strokeLinecap: "round"
            }
          ) })
        }
      ) : null,
      /* @__PURE__ */ r("svg", { className: "mgr-combobox__chevron", viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r("path", { d: "M4 6.5 8 10.5 12 6.5", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) })
    ] }),
    t ? /* @__PURE__ */ r("ul", { id: N, ref: D, className: "mgr-combobox__listbox", role: "listbox", tabIndex: -1, children: l.length > 0 ? l.map((e, o) => /* @__PURE__ */ _(
      "li",
      {
        id: g(o),
        className: C(
          "mgr-combobox__option",
          o === a && "mgr-combobox__option--active",
          e.value === c && "mgr-combobox__option--selected"
        ),
        role: "option",
        "aria-selected": e.value === c,
        "aria-disabled": e.disabled || void 0,
        onMouseDown: (n) => n.preventDefault(),
        onMouseMove: () => s(o),
        onClick: () => S(e),
        children: [
          /* @__PURE__ */ r("span", { className: "mgr-combobox__option-label", children: e.label }),
          e.hint ? /* @__PURE__ */ r("span", { className: "mgr-combobox__option-hint", children: e.hint }) : null,
          e.value === c ? /* @__PURE__ */ r("svg", { className: "mgr-combobox__option-tick", viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r(
            "path",
            {
              d: "M2.5 6.2 4.9 8.6 9.5 3.6",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.7",
              strokeLinecap: "round"
            }
          ) }) : null
        ]
      },
      e.value
    )) : /* @__PURE__ */ r("li", { className: "mgr-combobox__empty", role: "presentation", children: T }) }) : null,
    /* @__PURE__ */ r("p", { className: "mgr-visually-hidden", role: "status", children: t ? `${l.length} ${W}` : "" })
  ] });
});
export {
  me as MgrCombobox
};
