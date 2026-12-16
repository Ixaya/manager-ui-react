import { jsxs as i, jsx as t } from "react/jsx-runtime";
import { c as C } from "../chunks/cx-CcykAxZN.js";
import { a as D } from "../chunks/state-D-mntTxf.js";
import { MgrInput as I } from "./MgrInput.js";
import { MgrTable as k } from "./MgrTable.js";
function G({
  result: a,
  columns: s,
  label: h,
  rowKey: g = "id",
  page: f = 1,
  pageSize: S = 25,
  sort: p = null,
  state: l = "ready",
  searchable: o = !0,
  searchLabel: b = "Search",
  searchPlaceholder: _ = "Search",
  noun: c = "rows",
  density: u = "default",
  search: $,
  defaultSearch: v,
  onSearchChange: y,
  actions: e,
  renderCell: N,
  onPageChange: m,
  onPageSizeChange: w,
  onSortChange: x,
  onActivate: L,
  onStateAction: M,
  className: U
}) {
  const [r, j] = D($, v ?? "", y), d = a.filtered ?? a.data.length, T = a.filtered !== void 0 && d < a.total, n = l !== "ready" ? "" : T ? `Showing ${d.toLocaleString("en-US")} of ${a.total.toLocaleString("en-US")} ${c}${r ? ` matching “${r}”` : ""}` : `${a.total.toLocaleString("en-US")} ${c}`;
  return /* @__PURE__ */ i("div", { className: C("mgr-data-table", U), children: [
    o || e ? /* @__PURE__ */ i("div", { className: "mgr-data-table__head", children: [
      o ? /* @__PURE__ */ t(
        I,
        {
          value: r,
          onChange: (z) => {
            j(z), m?.(1);
          },
          className: "mgr-data-table__search",
          type: "search",
          size: "sm",
          "aria-label": b,
          placeholder: _
        }
      ) : null,
      e ? /* @__PURE__ */ t("div", { className: "mgr-data-table__actions", children: e }) : null
    ] }) : null,
    n ? /* @__PURE__ */ t("p", { className: "mgr-data-table__summary", role: "status", children: n }) : null,
    /* @__PURE__ */ t(
      k,
      {
        columns: s,
        rows: a.data,
        rowKey: g,
        total: a.total,
        page: f,
        pageSize: S,
        sort: p,
        state: l,
        density: u,
        label: h,
        renderCell: N,
        onPageChange: m,
        onPageSizeChange: w,
        onSortChange: x,
        onActivate: L,
        onStateAction: M
      }
    )
  ] });
}
export {
  G as MgrDataTable
};
