import { jsxs as m, jsx as n } from "react/jsx-runtime";
import { c as h } from "../chunks/cx-CcykAxZN.js";
import { MgrSelect as N } from "./MgrSelect.js";
function x(a, o) {
  if (a <= 7) return Array.from({ length: a }, (i, s) => s + 1);
  const e = /* @__PURE__ */ new Set([1, a]);
  for (let i = -1; i <= 1; i += 1) {
    const s = o + i;
    s > 1 && s < a && e.add(s);
  }
  o <= 3 && [2, 3, 4].forEach((i) => e.add(i)), o >= a - 2 && [a - 1, a - 2, a - 3].forEach((i) => e.add(i));
  const p = [...e].filter((i) => i >= 1 && i <= a).sort((i, s) => i - s), t = [];
  let d = 0;
  for (const i of p)
    d && i - d > 1 && t.push("gap"), t.push(i), d = i;
  return t;
}
function C({
  page: a,
  pageSize: o,
  total: e,
  pageSizes: p = [25, 50, 100],
  noun: t = "rows",
  label: d = "Pagination",
  onPageChange: i,
  onPageSizeChange: s,
  className: g,
  ...u
}) {
  const c = Math.max(1, Math.ceil(e / o)), _ = Array.from(/* @__PURE__ */ new Set([...p, o])).sort((r, l) => r - l), b = e === 0 ? 0 : (a - 1) * o + 1, k = Math.min(a * o, e), f = (r) => {
    const l = Math.min(Math.max(1, r), c);
    l !== a && i?.(l);
  }, v = (r) => {
    r == null || r === "" || (s?.(Number(r)), i?.(1));
  };
  return /* @__PURE__ */ m("nav", { className: h("mgr-pagination", g), "aria-label": d, ...u, children: [
    /* @__PURE__ */ n("p", { className: "mgr-pagination__count", children: e > 0 ? `${b}–${k} of ${e} ${t}` : `0 ${t}` }),
    /* @__PURE__ */ m("div", { className: "mgr-pagination__pages", children: [
      /* @__PURE__ */ n(
        "button",
        {
          className: "mgr-pagination__step",
          type: "button",
          "aria-label": "Previous page",
          disabled: a <= 1,
          onClick: () => f(a - 1),
          children: /* @__PURE__ */ n("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ n(
            "path",
            {
              d: "M9.5 4 5.5 8l4 4",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.6",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ) })
        }
      ),
      x(c, a).map(
        (r, l) => r === "gap" ? /* @__PURE__ */ n("span", { className: "mgr-pagination__gap", "aria-hidden": "true", children: "…" }, `gap-${l}`) : /* @__PURE__ */ n(
          "button",
          {
            className: h("mgr-pagination__page", r === a && "mgr-pagination__page--current"),
            type: "button",
            "aria-label": `Page ${r}`,
            "aria-current": r === a ? "page" : void 0,
            onClick: () => f(r),
            children: r
          },
          `page-${r}`
        )
      ),
      /* @__PURE__ */ n(
        "button",
        {
          className: "mgr-pagination__step",
          type: "button",
          "aria-label": "Next page",
          disabled: a >= c,
          onClick: () => f(a + 1),
          children: /* @__PURE__ */ n("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ n(
            "path",
            {
              d: "M6.5 4l4 4-4 4",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.6",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ) })
        }
      )
    ] }),
    /* @__PURE__ */ n("div", { className: "mgr-pagination__size", children: /* @__PURE__ */ n(N, { value: o, size: "sm", "aria-label": "Rows per page", onChange: v, children: _.map((r) => /* @__PURE__ */ m("option", { value: r, children: [
      r,
      " per page"
    ] }, r)) }) }),
    /* @__PURE__ */ m("p", { className: "mgr-visually-hidden", role: "status", children: [
      "Page ",
      a,
      " of ",
      c
    ] })
  ] });
}
export {
  C as MgrPagination
};
