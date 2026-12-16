import { jsxs as m, jsx as o } from "react/jsx-runtime";
import { c as u } from "../chunks/cx-BFx_MIdH.js";
import { MgrSelect as k } from "./MgrSelect.js";
/* empty css                       */
function N(i, n) {
  if (n <= 7) return Array.from({ length: n }, (r, s) => s + 1);
  const e = /* @__PURE__ */ new Set([1, n]);
  for (let r = -1; r <= 1; r += 1) {
    const s = i + r;
    s > 1 && s < n && e.add(s);
  }
  i <= 3 && [2, 3, 4].forEach((r) => e.add(r)), i >= n - 2 && [n - 1, n - 2, n - 3].forEach((r) => e.add(r));
  const f = [...e].filter((r) => r >= 1 && r <= n).sort((r, s) => r - s), t = [];
  let c = 0;
  for (const r of f)
    c && r - c > 1 && t.push("gap"), t.push(r), c = r;
  return t;
}
function j({
  page: i,
  pageSize: n,
  total: e,
  pageSizes: f = [25, 50, 100],
  noun: t = "rows",
  label: c = "Pagination",
  onPageChange: r,
  onPageSizeChange: s,
  className: p
}) {
  const d = Math.max(1, Math.ceil(e / n)), g = Array.from(/* @__PURE__ */ new Set([...f, n])).sort((a, l) => a - l), _ = e === 0 ? 0 : (i - 1) * n + 1, b = Math.min(i * n, e), v = N(i, d);
  function h(a) {
    const l = Math.min(Math.max(1, a), d);
    l !== i && r?.(l);
  }
  return /* @__PURE__ */ m("nav", { className: u("mgr-pagination", p), "aria-label": c, children: [
    /* @__PURE__ */ o("p", { className: "mgr-pagination__count", children: e > 0 ? `${_}–${b} of ${e} ${t}` : `0 ${t}` }),
    /* @__PURE__ */ m("div", { className: "mgr-pagination__pages", children: [
      /* @__PURE__ */ o("button", { className: "mgr-pagination__step", type: "button", "aria-label": "Previous page", disabled: i <= 1, onClick: () => h(i - 1), children: /* @__PURE__ */ o("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ o("path", { d: "M9.5 4 5.5 8l4 4", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) }) }),
      v.map(
        (a, l) => a === "gap" ? /* @__PURE__ */ o("span", { className: "mgr-pagination__gap", "aria-hidden": "true", children: "…" }, `gap-${l}`) : /* @__PURE__ */ o(
          "button",
          {
            className: u("mgr-pagination__page", a === i && "mgr-pagination__page--current"),
            type: "button",
            "aria-label": `Page ${a}`,
            "aria-current": a === i ? "page" : void 0,
            onClick: () => h(a),
            children: a
          },
          `page-${a}`
        )
      ),
      /* @__PURE__ */ o(
        "button",
        {
          className: "mgr-pagination__step",
          type: "button",
          "aria-label": "Next page",
          disabled: i >= d,
          onClick: () => h(i + 1),
          children: /* @__PURE__ */ o("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ o("path", { d: "M6.5 4l4 4-4 4", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) })
        }
      )
    ] }),
    /* @__PURE__ */ o("div", { className: "mgr-pagination__size", children: /* @__PURE__ */ o(
      k,
      {
        size: "sm",
        "aria-label": "Rows per page",
        value: n,
        onChange: (a) => {
          s?.(Number(a)), r?.(1);
        },
        children: g.map((a) => /* @__PURE__ */ m("option", { value: a, children: [
          a,
          " per page"
        ] }, a))
      }
    ) }),
    /* @__PURE__ */ m("p", { className: "mgr-visually-hidden", role: "status", children: [
      "Page ",
      i,
      " of ",
      d
    ] })
  ] });
}
export {
  j as MgrPagination
};
//# sourceMappingURL=MgrPagination.js.map
