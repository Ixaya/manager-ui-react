import { jsxs as k, jsx as n } from "react/jsx-runtime";
import { useState as T, useRef as U } from "react";
import { c as h } from "../chunks/cx-BFx_MIdH.js";
import { MgrPagination as V } from "./MgrPagination.js";
import { MgrState as W } from "./MgrState.js";
/* empty css                       */
function Y({
  columns: m,
  rows: c,
  rowKey: S = "id",
  total: _,
  page: v = 1,
  pageSize: y = 25,
  sort: i = null,
  state: s = "ready",
  density: C = "default",
  stickyHeader: D = !0,
  label: d = "",
  onPageChange: N,
  onPageSizeChange: R,
  onSortChange: H,
  onActivate: j,
  onStateAction: x,
  className: A
}) {
  const [E, g] = T(-1), b = U([]), p = _ === void 0, F = (() => {
    if (!i || !p) return c;
    const { key: e, direction: r } = i, t = r === "asc" ? 1 : -1;
    return [...c].sort((u, a) => {
      const o = u[e], l = a[e];
      return o === l ? 0 : o == null ? 1 : l == null ? -1 : typeof o == "number" && typeof l == "number" ? (o - l) * t : String(o).localeCompare(String(l), void 0, { numeric: !0 }) * t;
    });
  })(), f = (() => {
    if (!p) return c;
    const e = (v - 1) * y;
    return F.slice(e, e + y);
  })(), w = _ ?? c.length, M = s !== "ready" ? s : f.length === 0 ? "empty" : null, K = s !== "error" && s !== "forbidden" && w > 0, O = (e) => {
    if (e.sortable)
      return i?.key !== e.key ? "none" : i.direction === "asc" ? "ascending" : "descending";
  };
  function P(e) {
    if (!e.sortable) return;
    const r = i?.key === e.key && i.direction === "asc" ? "desc" : "asc";
    H?.({ key: e.key, direction: r }), p && N?.(1);
  }
  function z(e, r) {
    const t = e[S];
    return typeof t == "string" || typeof t == "number" ? t : r;
  }
  function B(e, r) {
    if (r.format) return r.format(e);
    const t = e[r.key];
    return t == null ? "" : String(t);
  }
  function I(e, r, t) {
    const u = { ArrowDown: r + 1, ArrowUp: r - 1 };
    if (e.key in u) {
      e.preventDefault();
      const a = Math.min(Math.max(0, u[e.key] ?? r), f.length - 1);
      g(a), b.current[a]?.focus();
      return;
    }
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const a = e.key === "Home" ? 0 : f.length - 1;
      g(a), b.current[a]?.focus();
      return;
    }
    (e.key === "Enter" || e.key === " ") && (e.preventDefault(), j?.(t));
  }
  function L(e, r) {
    return r.render ? r.render(e, r) : B(e, r);
  }
  return /* @__PURE__ */ k("div", { className: h("mgr-table", C === "compact" && "mgr-table--compact", A), children: [
    /* @__PURE__ */ n("div", { className: "mgr-table__scroll", children: /* @__PURE__ */ k("table", { className: "mgr-table__grid", children: [
      d && /* @__PURE__ */ n("caption", { className: "mgr-visually-hidden", children: d }),
      /* @__PURE__ */ n("thead", { className: h(D && "mgr-table__head--sticky"), children: /* @__PURE__ */ n("tr", { children: m.map((e) => /* @__PURE__ */ n(
        "th",
        {
          scope: "col",
          className: h("mgr-table__th", (e.align === "end" || e.numeric) && "mgr-table__cell--end"),
          style: e.width ? { width: e.width } : void 0,
          "aria-sort": O(e),
          children: e.sortable ? /* @__PURE__ */ k("button", { className: "mgr-table__sort", type: "button", onClick: () => P(e), children: [
            e.label,
            /* @__PURE__ */ n("svg", { className: "mgr-table__arrow", viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false", children: i?.key !== e.key ? /* @__PURE__ */ n("path", { d: "M6 2.5 9 7H3z", fill: "none", stroke: "currentColor", strokeWidth: "1.3", strokeLinejoin: "round" }) : i.direction === "asc" ? /* @__PURE__ */ n("path", { d: "M6 2.5 9 7H3z", fill: "currentColor" }) : /* @__PURE__ */ n("path", { d: "M6 9.5 3 5h6z", fill: "currentColor" }) })
          ] }) : e.label
        },
        e.key
      )) }) }),
      M === null ? /* @__PURE__ */ n("tbody", { children: f.map((e, r) => /* @__PURE__ */ n(
        "tr",
        {
          ref: (t) => {
            b.current[r] = t;
          },
          className: "mgr-table__row",
          tabIndex: E === r ? 0 : -1,
          onFocus: () => g(r),
          onKeyDown: (t) => I(t, r, e),
          children: m.map((t) => /* @__PURE__ */ n(
            "td",
            {
              className: h(
                "mgr-table__td",
                (t.align === "end" || t.numeric) && "mgr-table__cell--end",
                t.numeric && "mgr-table__cell--numeric"
              ),
              children: L(e, t)
            },
            t.key
          ))
        },
        z(e, r)
      )) }) : /* @__PURE__ */ n("tbody", { children: /* @__PURE__ */ n("tr", { children: /* @__PURE__ */ n("td", { colSpan: m.length, className: "mgr-table__state", children: /* @__PURE__ */ n(W, { variant: M, dense: !0, onAction: x }) }) }) })
    ] }) }),
    K && /* @__PURE__ */ n(
      V,
      {
        page: v,
        pageSize: y,
        total: w,
        label: d ? `Pagination for ${d}` : "Pagination",
        onPageChange: N,
        onPageSizeChange: R
      }
    )
  ] });
}
export {
  Y as MgrTable
};
//# sourceMappingURL=MgrTable.js.map
