import { jsxs as _, jsx as n } from "react/jsx-runtime";
import { useRef as U, useState as V } from "react";
import { c as m } from "../chunks/cx-CcykAxZN.js";
import { MgrPagination as W } from "./MgrPagination.js";
import { MgrState as $ } from "./MgrState.js";
function X({
  columns: y,
  rows: c,
  rowKey: S = "id",
  total: v,
  page: g = 1,
  pageSize: d = 25,
  sort: i = null,
  state: f = "ready",
  density: D = "default",
  stickyHeader: R = !0,
  label: u = "",
  renderCell: C,
  onPageChange: N,
  onPageSizeChange: H,
  onSortChange: j,
  onActivate: x,
  onStateAction: A,
  className: E
}) {
  const b = U([]), [F, k] = V(0), p = v === void 0, K = (() => {
    if (!i || !p) return c;
    const { key: e, direction: t } = i, r = t === "asc" ? 1 : -1;
    return [...c].sort((a, o) => {
      const l = a[e], s = o[e];
      return l === s ? 0 : l == null ? 1 : s == null ? -1 : typeof l == "number" && typeof s == "number" ? (l - s) * r : String(l).localeCompare(String(s), void 0, { numeric: !0 }) * r;
    });
  })(), h = p ? K.slice((g - 1) * d, (g - 1) * d + d) : c, w = v ?? c.length, M = f !== "ready" ? f : h.length === 0 ? "empty" : null, O = f !== "error" && f !== "forbidden" && w > 0, P = (e) => {
    if (e.sortable)
      return i?.key !== e.key ? "none" : i.direction === "asc" ? "ascending" : "descending";
  }, B = (e) => {
    if (!e.sortable) return;
    const t = i?.key === e.key && i.direction === "asc" ? "desc" : "asc";
    j?.({ key: e.key, direction: t }), p && N?.(1);
  }, I = (e, t) => {
    const r = e[S];
    return typeof r == "string" || typeof r == "number" ? r : t;
  }, L = (e, t) => {
    if (t.format) return t.format(e);
    const r = e[t.key];
    return r == null ? "" : String(r);
  }, T = (e, t, r) => {
    const a = { ArrowDown: t + 1, ArrowUp: t - 1 };
    if (e.key in a) {
      e.preventDefault();
      const o = Math.min(Math.max(0, a[e.key] ?? t), h.length - 1);
      k(o), b.current[o]?.focus();
      return;
    }
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const o = e.key === "Home" ? 0 : h.length - 1;
      k(o), b.current[o]?.focus();
      return;
    }
    (e.key === "Enter" || e.key === " ") && (e.preventDefault(), x?.(r));
  };
  return /* @__PURE__ */ _("div", { className: m("mgr-table", D === "compact" && "mgr-table--compact", E), children: [
    /* @__PURE__ */ n("div", { className: "mgr-table__scroll", children: /* @__PURE__ */ _("table", { className: "mgr-table__grid", children: [
      u ? /* @__PURE__ */ n("caption", { className: "mgr-visually-hidden", children: u }) : null,
      /* @__PURE__ */ n("thead", { className: m(R && "mgr-table__head--sticky"), children: /* @__PURE__ */ n("tr", { children: y.map((e) => /* @__PURE__ */ n(
        "th",
        {
          scope: "col",
          className: m("mgr-table__th", (e.align === "end" || e.numeric) && "mgr-table__cell--end"),
          style: e.width ? { width: e.width } : void 0,
          "aria-sort": P(e),
          children: e.sortable ? /* @__PURE__ */ _("button", { className: "mgr-table__sort", type: "button", onClick: () => B(e), children: [
            e.label,
            /* @__PURE__ */ n("svg", { className: "mgr-table__arrow", viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false", children: i?.key !== e.key ? /* @__PURE__ */ n(
              "path",
              {
                d: "M6 2.5 9 7H3z",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.3",
                strokeLinejoin: "round"
              }
            ) : i.direction === "asc" ? /* @__PURE__ */ n("path", { d: "M6 2.5 9 7H3z", fill: "currentColor" }) : /* @__PURE__ */ n("path", { d: "M6 9.5 3 5h6z", fill: "currentColor" }) })
          ] }) : e.label
        },
        e.key
      )) }) }),
      M === null ? /* @__PURE__ */ n("tbody", { children: h.map((e, t) => /* @__PURE__ */ n(
        "tr",
        {
          ref: (r) => {
            b.current[t] = r;
          },
          className: "mgr-table__row",
          tabIndex: F === t ? 0 : -1,
          onFocus: () => k(t),
          onKeyDown: (r) => T(r, t, e),
          children: y.map((r) => {
            const a = C?.({ row: e, column: r, value: e[r.key] });
            return /* @__PURE__ */ n(
              "td",
              {
                className: m(
                  "mgr-table__td",
                  (r.align === "end" || r.numeric) && "mgr-table__cell--end",
                  r.numeric && "mgr-table__cell--numeric"
                ),
                children: a !== void 0 ? a : L(e, r)
              },
              r.key
            );
          })
        },
        I(e, t)
      )) }) : /* @__PURE__ */ n("tbody", { children: /* @__PURE__ */ n("tr", { children: /* @__PURE__ */ n("td", { colSpan: y.length, className: "mgr-table__state", children: /* @__PURE__ */ n($, { variant: M, dense: !0, onAction: A }) }) }) })
    ] }) }),
    O ? /* @__PURE__ */ n(
      W,
      {
        page: g,
        pageSize: d,
        total: w,
        label: u ? `Pagination for ${u}` : "Pagination",
        onPageChange: N,
        onPageSizeChange: H
      }
    ) : null
  ] });
}
export {
  X as MgrTable
};
