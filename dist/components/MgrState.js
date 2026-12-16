import { jsxs as i, jsx as e, Fragment as a } from "react/jsx-runtime";
import { MgrSpinner as W } from "./MgrSpinner.js";
import { MgrButton as v } from "./MgrButton.js";
/* empty css                       */
const w = {
  empty: {
    title: "Nothing here yet",
    description: "There is nothing to show. When there is, it will appear here.",
    action: ""
  },
  loading: {
    title: "Loading",
    description: "",
    action: ""
  },
  error: {
    title: "This did not load",
    description: "The server did not answer as expected. You can try again.",
    action: "Try again"
  },
  forbidden: {
    title: "You do not have access",
    description: "Ask an administrator for the permission this page needs.",
    action: ""
  }
};
function L({
  variant: t,
  title: g = "",
  description: u = "",
  actionLabel: f = "",
  error: r = null,
  permission: c = "",
  dense: k = !1,
  showAction: y = !0,
  onAction: _,
  className: x,
  children: C
}) {
  const n = w[t], l = g || (t === "error" && r?.message ? r.message : n.title), d = u || n.description, h = y ? f || n.action : "", p = (() => {
    if (!r) return "";
    const s = [], o = r.error;
    if (o) {
      const m = o.heading ?? o.class ?? o.severity ?? (o.errno !== void 0 ? `errno ${o.errno}` : "");
      m && s.push(String(m));
    }
    return r.httpStatus && s.push(`HTTP ${r.httpStatus}`), s.join(" · ");
  })(), M = t === "error" ? "alert" : t === "loading" ? "status" : void 0, N = t === "loading" ? "polite" : void 0;
  return /* @__PURE__ */ i("div", { className: ["mgr-state", k ? "mgr-state--dense" : "", x].filter(Boolean).join(" "), role: M, "aria-live": N, children: [
    t === "loading" ? /* @__PURE__ */ e(W, { size: "md", label: l }) : /* @__PURE__ */ i("svg", { className: "mgr-state__mark", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: [
      t === "empty" && /* @__PURE__ */ i(a, { children: [
        /* @__PURE__ */ e("rect", { x: "3.5", y: "5.5", width: "17", height: "13", rx: "2", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ e("path", { d: "M3.5 10.5h17", fill: "none", stroke: "currentColor", strokeWidth: "1.5" })
      ] }),
      t === "error" && /* @__PURE__ */ i(a, { children: [
        /* @__PURE__ */ e("path", { d: "M12 4.5 21 19.5H3z", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round" }),
        /* @__PURE__ */ e("path", { d: "M12 10v4.5", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
        /* @__PURE__ */ e("circle", { cx: "12", cy: "17", r: "0.9", fill: "currentColor" })
      ] }),
      t === "forbidden" && /* @__PURE__ */ i(a, { children: [
        /* @__PURE__ */ e("rect", { x: "5", y: "10.5", width: "14", height: "9.5", rx: "2", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
        /* @__PURE__ */ e("path", { d: "M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
      ] })
    ] }),
    /* @__PURE__ */ e("p", { className: "mgr-state__title", children: l }),
    d && /* @__PURE__ */ e("p", { className: "mgr-state__description", children: d }),
    c && /* @__PURE__ */ i("p", { className: "mgr-state__meta", children: [
      "Required permission: ",
      /* @__PURE__ */ e("code", { children: c })
    ] }),
    p && /* @__PURE__ */ e("p", { className: "mgr-state__meta mgr-state__meta--diagnostic", children: p }),
    h && /* @__PURE__ */ e(v, { variant: "secondary", size: "sm", onClick: _, children: h }),
    C
  ] });
}
export {
  L as MgrState
};
//# sourceMappingURL=MgrState.js.map
