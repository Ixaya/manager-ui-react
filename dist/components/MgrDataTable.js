import { jsxs as s, jsx as r } from "react/jsx-runtime";
import { MgrInput as L } from "./MgrInput.js";
import { MgrTable as T } from "./MgrTable.js";
/* empty css                       */
function I({
  result: a,
  columns: f,
  label: g,
  rowKey: h = "id",
  page: p = 1,
  pageSize: _ = 25,
  sort: b = null,
  state: o = "ready",
  search: e = "",
  onSearchChange: S,
  searchable: i = !0,
  searchLabel: $ = "Search",
  searchPlaceholder: u = "Search",
  noun: d = "rows",
  density: v = "default",
  onPageChange: m,
  onPageSizeChange: y,
  onSortChange: N,
  onActivate: w,
  onStateAction: j,
  actions: l,
  className: x
}) {
  const n = a.filtered ?? a.data.length, M = a.filtered !== void 0 && n < a.total, c = (() => {
    if (o !== "ready") return "";
    const t = a.total.toLocaleString("en-US");
    return M ? `Showing ${n.toLocaleString("en-US")} of ${t} ${d}${e ? ` matching “${e}”` : ""}` : `${t} ${d}`;
  })();
  return /* @__PURE__ */ s("div", { className: ["mgr-data-table", x].filter(Boolean).join(" "), children: [
    (i || l) && /* @__PURE__ */ s("div", { className: "mgr-data-table__head", children: [
      i && /* @__PURE__ */ r(
        L,
        {
          className: "mgr-data-table__search",
          type: "search",
          size: "sm",
          "aria-label": $,
          placeholder: u,
          value: e,
          onChange: (t) => {
            S?.(t), m?.(1);
          }
        }
      ),
      l && /* @__PURE__ */ r("div", { className: "mgr-data-table__actions", children: l })
    ] }),
    c && /* @__PURE__ */ r("p", { className: "mgr-data-table__summary", role: "status", children: c }),
    /* @__PURE__ */ r(
      T,
      {
        columns: f,
        rows: a.data,
        rowKey: h,
        total: a.total,
        page: p,
        pageSize: _,
        sort: b,
        state: o,
        density: v,
        label: g,
        onPageChange: m,
        onPageSizeChange: y,
        onSortChange: N,
        onActivate: w,
        onStateAction: j
      }
    )
  ] });
}
export {
  I as MgrDataTable
};
//# sourceMappingURL=MgrDataTable.js.map
